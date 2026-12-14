import Foundation
import UIKit
import Capacitor
import PushKit
import CallKit

/// Incoming calls on the lock screen, with the phone's own call screen.
///
/// PushKit wakes the app for a VoIP push. The push function sends one only for a real ring and for that ring's end,
/// never for ordinary notifications. Every VoIP push is reported to CallKit at once, as iOS 13+ requires:
///  · a ring → a new incoming call (the caller's name, audio or video);
///  · a late ring (more than 45 s old: the phone was offline) → reported and ended in the same moment, so a late push
///    never turns into a ringing phone;
///  · the end of a ring (answered on another device, cancelled, declined, missed) → the ring here stops; with no ring
///    here it is reported and ended at once.
/// Decline on the lock screen ends the ring on the server with the call's own token (sent only to the callee), so it
/// works while the app is not running. Answer opens the call in the app (the page picks it up through `callAction`
/// or, after a cold start, `pending()`).
final class PanduriCallCenter: NSObject, PKPushRegistryDelegate, CXProviderDelegate {
    static let shared = PanduriCallCenter()
    private var registry: PKPushRegistry?
    private let provider: CXProvider
    private let controller = CXCallController()
    private(set) var token: String?
    private var rings: [UUID: [String: Any]] = [:]      // CallKit's call → the push that rang it
    private var answered = Set<UUID>()
    var pending: [String: Any]?                        // an Answer taken before the page was ready
    var onToken: ((String) -> Void)?
    var onAction: (([String: Any]) -> Void)?

    override init() {
        let config = CXProviderConfiguration()
        config.supportsVideo = true
        config.maximumCallGroups = 1
        config.maximumCallsPerCallGroup = 1
        config.supportedHandleTypes = [.generic]
        config.includesCallsInRecents = false
        provider = CXProvider(configuration: config)
        super.init()
        provider.setDelegate(self, queue: .main)
    }

    /// From application(_:didFinishLaunchingWithOptions:): a VoIP push may launch the app before any page exists.
    func start() {
        guard registry == nil else { return }
        let r = PKPushRegistry(queue: .main)
        r.delegate = self
        r.desiredPushTypes = [.voIP]
        registry = r
    }

    /// CallKit wants a UUID; the app's call ids are UUIDs, an older browser's are not: those get a stable one (FNV-1a)
    private func uuid(_ call: String) -> UUID {
        if let u = UUID(uuidString: call) { return u }
        var a: UInt64 = 0xcbf29ce484222325, b: UInt64 = 0x84222325cbf29ce4
        for byte in call.utf8 { a = (a ^ UInt64(byte)) &* 0x100000001b3; b = (b ^ UInt64(byte)) &* 0x100000001b3 &+ 7 }
        var bytes = [UInt8](repeating: 0, count: 16)
        for i in 0..<8 { bytes[i] = UInt8(truncatingIfNeeded: a >> (8 * UInt64(i))); bytes[8 + i] = UInt8(truncatingIfNeeded: b >> (8 * UInt64(i))) }
        bytes[6] = (bytes[6] & 0x0F) | 0x40; bytes[8] = (bytes[8] & 0x3F) | 0x80
        return UUID(uuid: (bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5], bytes[6], bytes[7], bytes[8], bytes[9], bytes[10], bytes[11], bytes[12], bytes[13], bytes[14], bytes[15]))
    }

    // MARK: PushKit
    func pushRegistry(_ registry: PKPushRegistry, didUpdate credentials: PKPushCredentials, for type: PKPushType) {
        let hex = credentials.token.map { String(format: "%02x", $0) }.joined()
        token = hex
        onToken?(hex)
    }

    func pushRegistry(_ registry: PKPushRegistry, didInvalidatePushTokenFor type: PKPushType) { token = nil }

    func pushRegistry(_ registry: PKPushRegistry, didReceiveIncomingPushWith payload: PKPushPayload, for type: PKPushType, completion: @escaping () -> Void) {
        let d = payload.dictionaryPayload as? [String: Any] ?? [:]
        let call = d["call"] as? String ?? UUID().uuidString
        let id = uuid(call)
        let kind = d["type"] as? String ?? "call"
        if kind == "end" {
            if rings[id] != nil && !answered.contains(id) {
                let why = d["why"] as? String
                provider.reportCall(with: id, endedAt: nil, reason: why == "answered" ? .answeredElsewhere : why == "declined" ? .declinedElsewhere : why == "missed" ? .unanswered : .remoteEnded)
                rings[id] = nil
                completion(); return
            }
            if !rings.isEmpty || !answered.isEmpty { completion(); return }   // a call is already on: nothing new to report
            reportAndEnd(id, name: d["title"] as? String ?? "PANDURI", video: false, completion: completion)
            return
        }
        let name = (d["title"] as? String).flatMap { $0.isEmpty ? nil : $0 } ?? "PANDURI"
        let video = (d["video"] as? Int ?? (d["video"] as? Bool == true ? 1 : 0)) == 1
        let at = d["at"] as? Double ?? (d["at"] as? NSNumber)?.doubleValue ?? 0
        if at > 0 && Date().timeIntervalSince1970 - at > 45 { reportAndEnd(id, name: name, video: video, completion: completion); return }
        let update = CXCallUpdate()
        update.remoteHandle = CXHandle(type: .generic, value: name)
        update.localizedCallerName = name
        update.hasVideo = video
        update.supportsHolding = false
        update.supportsGrouping = false
        update.supportsUngrouping = false
        update.supportsDTMF = false
        rings[id] = d   // kept at once: an end that arrives while CallKit is still showing the ring must find it
        provider.reportNewIncomingCall(with: id, update: update) { [weak self] error in
            DispatchQueue.main.async {
                if let error = error as? CXErrorCodeIncomingCallError, error.code != .callUUIDAlreadyExists { self?.rings[id] = nil }
                completion()
            }
        }
    }

    private func reportAndEnd(_ id: UUID, name: String, video: Bool, completion: @escaping () -> Void) {
        let update = CXCallUpdate()
        update.remoteHandle = CXHandle(type: .generic, value: name)
        update.localizedCallerName = name
        update.hasVideo = video
        provider.reportNewIncomingCall(with: id, update: update) { [weak self] _ in
            DispatchQueue.main.async {
                self?.provider.reportCall(with: id, endedAt: nil, reason: .remoteEnded)
                completion()
            }
        }
    }

    /// The page ended the call (hang-up, the other side left, a failure): CallKit's call ends too.
    func end(_ call: String) {
        let id = uuid(call)
        guard rings[id] != nil || answered.contains(id) else { return }
        controller.request(CXTransaction(action: CXEndCallAction(call: id))) { [weak self] error in
            if error != nil { self?.provider.reportCall(with: id, endedAt: nil, reason: .remoteEnded) }
        }
        rings[id] = nil
        answered.remove(id)
    }

    private func emit(_ data: [String: Any]) {
        if let f = onAction { f(data) } else { pending = data }
    }

    // MARK: CallKit
    func providerDidReset(_ provider: CXProvider) { rings.removeAll(); answered.removeAll() }

    func provider(_ provider: CXProvider, perform action: CXAnswerCallAction) {
        guard let d = rings[action.callUUID], let call = d["call"] as? String else { action.fail(); return }
        answered.insert(action.callUUID)
        action.fulfill()
        DispatchQueue.main.async { self.emit(["call": call, "action": "answer"]) }
    }

    func provider(_ provider: CXProvider, perform action: CXEndCallAction) {
        let id = action.callUUID
        let d = rings[id]
        let wasAnswered = answered.contains(id)
        rings[id] = nil
        answered.remove(id)
        action.fulfill()
        guard let d = d, let call = d["call"] as? String else { return }
        if wasAnswered { DispatchQueue.main.async { self.emit(["call": call, "action": "end"]) }; return }
        decline(d)
        if onAction != nil { DispatchQueue.main.async { self.emit(["call": call, "action": "decline"]) } }
    }

    /// Decline without a session: the server checks this call's own token (backend: call_decline)
    private func decline(_ d: [String: Any]) {
        guard let api = d["api"] as? String, let key = d["key"] as? String, let tk = d["tk"] as? String, let call = d["call"] as? String,
              api.hasPrefix("https://"), let url = URL(string: api + "/rest/v1/rpc/call_decline") else { return }
        var req = URLRequest(url: url, timeoutInterval: 15)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.setValue(key, forHTTPHeaderField: "apikey")
        req.setValue("Bearer " + key, forHTTPHeaderField: "Authorization")
        req.httpBody = try? JSONSerialization.data(withJSONObject: ["call_ref": call, "secret": tk])
        var task: UIBackgroundTaskIdentifier = .invalid
        task = UIApplication.shared.beginBackgroundTask { UIApplication.shared.endBackgroundTask(task) }
        URLSession.shared.dataTask(with: req) { _, _, _ in UIApplication.shared.endBackgroundTask(task) }.resume()
    }
}

/// The page's side: the VoIP token (registered with the account like any device), the lock screen's Answer/Decline,
/// and ending CallKit's call when the page's call ends.
@objc(PanduriCallsPlugin)
public class PanduriCallsPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "PanduriCallsPlugin"
    public let jsName = "PanduriCalls"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "register", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pending", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "end", returnType: CAPPluginReturnPromise)
    ]
    private let center = PanduriCallCenter.shared

    override public func load() {
        center.onToken = { [weak self] token in self?.notifyListeners("voipToken", data: ["token": token], retainUntilConsumed: true) }
        center.onAction = { [weak self] data in self?.notifyListeners("callAction", data: data, retainUntilConsumed: true) }
    }

    @objc func register(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.center.start()
            if let token = self.center.token { self.notifyListeners("voipToken", data: ["token": token], retainUntilConsumed: true) }
            call.resolve()
        }
    }

    @objc func pending(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let p = self.center.pending ?? [:]
            self.center.pending = nil
            call.resolve(p)
        }
    }

    @objc func end(_ call: CAPPluginCall) {
        let id = call.getString("call") ?? ""
        DispatchQueue.main.async { self.center.end(id); call.resolve() }
    }
}

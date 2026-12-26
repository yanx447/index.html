import Intents
import UIKit
import UserNotifications

final class NotificationService: UNNotificationServiceExtension, @unchecked Sendable {
    private var handler: ((UNNotificationContent) -> Void)?
    private var best: UNMutableNotificationContent?
    private var work: Task<Void, Never>?
    private let lock = NSLock()

    override func didReceive(_ request: UNNotificationRequest, withContentHandler handler: @escaping (UNNotificationContent) -> Void) {
        guard let content = request.content.mutableCopy() as? UNMutableNotificationContent else { handler(request.content); return }
        lock.lock()
        self.handler = handler
        best = content
        lock.unlock()
        let info = content.userInfo
        let avatar = info["icon"] as? String
        let cover = info["banner"] as? String
        let still = info["image"] as? String
        let avatarSource = info["avatar"] as? String
        work = Task {
            // the photo the system shows by the name is still (its first frame when it is a GIF); the banner is the attachment.
            // Both files go along, so the opened card (NotificationCard) moves at once, without the network.
            async let avatarFile = download(avatar ?? avatarSource, limit: 4_300_000)
            async let mediaFile = attachment("profile-banner", cover, limit: 10_600_000, fallback: still)
            async let faceFile = attachment("profile-avatar", avatarSource, limit: 4_300_000, fallback: avatar)
            if let file = await avatarFile, let data = try? Data(contentsOf: file), !Task.isCancelled {
                let sender = INPerson(personHandle: INPersonHandle(value: info["actor"] as? String ?? content.title, type: .unknown),
                    nameComponents: nil, displayName: content.title, image: INImage(imageData: data),
                    contactIdentifier: nil, customIdentifier: nil)
                let intent = INSendMessageIntent(recipients: nil, outgoingMessageType: .outgoingMessageText,
                    content: content.body, speakableGroupName: nil, conversationIdentifier: info["thread"] as? String,
                    serviceName: nil, sender: sender, attachments: nil)
                let interaction = INInteraction(intent: intent, response: nil)
                interaction.direction = .incoming
                try? await interaction.donate()
                if let updated = try? content.updating(from: intent).mutableCopy() as? UNMutableNotificationContent {
                    lock.withLock { if self.handler != nil { best = updated } }
                }
            }
            let files = await [mediaFile, faceFile].compactMap { $0 }
            finish(files)
        }
    }

    override func serviceExtensionTimeWillExpire() {
        work?.cancel()
        finish([])
    }

    private func finish(_ attachments: [UNNotificationAttachment]) {
        lock.lock()
        let completion = handler
        let content = best
        handler = nil
        if !attachments.isEmpty { content?.attachments = attachments }
        lock.unlock()
        if let content { completion?(content) }
    }

    /// a moving file as it is; its still picture when it is too large, gone, or a kind iOS cannot play (webm)
    private func attachment(_ name: String, _ source: String?, limit: Int, fallback: String?) async -> UNNotificationAttachment? {
        if let file = await download(source, limit: limit),
            let result = try? UNNotificationAttachment(identifier: name, url: file) { return result }
        if fallback != source, let file = await download(fallback, limit: 4_300_000) {
            return try? UNNotificationAttachment(identifier: name, url: file)
        }
        return nil
    }

    private func download(_ source: String?, limit: Int) async -> URL? {
        guard let source, let url = URL(string: source), url.scheme == "https", url.user == nil,
            url.path.hasPrefix("/storage/v1/object/public/avatars/"),
            ["jpg", "jpeg", "png", "webp", "gif", "mp4"].contains(url.pathExtension.lowercased()) else { return nil }
        do {
            let (temporary, response) = try await URLSession.shared.download(for: URLRequest(url: url, timeoutInterval: 6))
            defer { try? FileManager.default.removeItem(at: temporary) }
            guard let http = response as? HTTPURLResponse, http.statusCode == 200, http.url == url,
                !Task.isCancelled, let bytes = try temporary.resourceValues(forKeys: [.fileSizeKey]).fileSize,
                bytes > 0, bytes <= limit else { return nil }
            let destination = FileManager.default.temporaryDirectory
                .appendingPathComponent(UUID().uuidString).appendingPathExtension(url.pathExtension)
            try FileManager.default.moveItem(at: temporary, to: destination)
            return destination
        } catch { return nil }
    }
}

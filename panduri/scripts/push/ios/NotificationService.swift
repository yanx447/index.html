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
            async let avatarFile = download(avatar, limit: 1_500_000)
            async let mediaFile = attachment(cover: cover ?? avatarSource, fallback: still ?? avatar)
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
            let file = await mediaFile
            finish(file)
        }
    }

    override func serviceExtensionTimeWillExpire() {
        work?.cancel()
        finish(nil)
    }

    private func finish(_ attachment: UNNotificationAttachment?) {
        lock.lock()
        let completion = handler
        let content = best
        handler = nil
        if let attachment { content?.attachments = [attachment] }
        lock.unlock()
        if let content { completion?(content) }
    }

    private func attachment(cover: String?, fallback: String?) async -> UNNotificationAttachment? {
        if let file = await download(cover, limit: 8_388_608),
            let result = try? UNNotificationAttachment(identifier: "profile-banner", url: file) { return result }
        if fallback != cover, let file = await download(fallback, limit: 1_500_000) {
            return try? UNNotificationAttachment(identifier: "profile-preview", url: file)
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

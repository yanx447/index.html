import AVFoundation
import ImageIO
import UIKit
import UserNotifications
import UserNotificationsUI

/// A person's notification, opened (a long press or a pull): the banner across, the photo in its gold ring over the edge,
/// the name with its marks, what they did and what they wrote, as on their profile. A GIF or a video moves here;
/// in the short form on the lock screen iOS itself shows stills only.
final class NotificationCard: UIViewController, UNNotificationContentExtension {
    private let banner = MovingView(), face = MovingView(), ring = CAGradientLayer(), faceBox = UIView(), letter = UILabel()
    private let name = UILabel(), marks = UIStackView(), nick = UILabel(), act = UILabel(), said = UILabel(), words = UIStackView()
    private var bannerHeight: NSLayoutConstraint!, faceTop: NSLayoutConstraint!, wordsTop: NSLayoutConstraint!
    private let gold = UIColor(red: 0.925, green: 0.796, blue: 0.584, alpha: 1)

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.043, green: 0.039, blue: 0.035, alpha: 1)
        banner.clipsToBounds = true
        ring.colors = [UIColor(red: 0.965, green: 0.863, blue: 0.671, alpha: 1).cgColor, UIColor(red: 0.702, green: 0.533, blue: 0.310, alpha: 1).cgColor, gold.cgColor]
        ring.startPoint = .zero; ring.endPoint = CGPoint(x: 1, y: 1)
        ring.frame = CGRect(x: 0, y: 0, width: 80, height: 80); ring.cornerRadius = 40
        let dark = UIView(frame: CGRect(x: 2, y: 2, width: 76, height: 76)); dark.backgroundColor = view.backgroundColor; dark.layer.cornerRadius = 38
        faceBox.layer.addSublayer(ring); faceBox.addSubview(dark)
        letter.frame = CGRect(x: 5, y: 5, width: 70, height: 70); letter.textAlignment = .center; letter.font = .systemFont(ofSize: 28, weight: .heavy)
        letter.textColor = gold; letter.backgroundColor = UIColor(white: 0.165, alpha: 1); letter.layer.cornerRadius = 35; letter.clipsToBounds = true
        face.frame = letter.frame; face.layer.cornerRadius = 35; face.clipsToBounds = true
        faceBox.addSubview(letter); faceBox.addSubview(face)
        name.font = .systemFont(ofSize: 18, weight: .bold); name.textColor = .white; name.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        nick.font = .systemFont(ofSize: 13); nick.textColor = UIColor(white: 0.64, alpha: 1)
        act.font = .systemFont(ofSize: 14, weight: .semibold); act.textColor = gold; act.numberOfLines = 2
        said.font = .systemFont(ofSize: 16); said.textColor = .white; said.numberOfLines = 6
        marks.spacing = 6; marks.alignment = .center; marks.addArrangedSubview(name)
        words.axis = .vertical; words.alignment = .leading; words.spacing = 3
        for one in [marks, nick, act, said] { words.addArrangedSubview(one) }
        for one in [banner, faceBox, words] { one.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(one) }
        bannerHeight = banner.heightAnchor.constraint(equalToConstant: 0)
        faceTop = faceBox.topAnchor.constraint(equalTo: banner.bottomAnchor, constant: 14)
        wordsTop = words.topAnchor.constraint(equalTo: banner.bottomAnchor, constant: 14)
        let bottom = words.bottomAnchor.constraint(equalTo: view.bottomAnchor, constant: -16); bottom.priority = .defaultHigh
        NSLayoutConstraint.activate([banner.topAnchor.constraint(equalTo: view.topAnchor), banner.leadingAnchor.constraint(equalTo: view.leadingAnchor), banner.trailingAnchor.constraint(equalTo: view.trailingAnchor), bannerHeight,
            faceBox.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 14), faceBox.widthAnchor.constraint(equalToConstant: 80), faceBox.heightAnchor.constraint(equalToConstant: 80), faceTop,
            words.leadingAnchor.constraint(equalTo: faceBox.trailingAnchor, constant: 12), words.trailingAnchor.constraint(lessThanOrEqualTo: view.trailingAnchor, constant: -14), wordsTop, bottom])
    }

    func didReceive(_ notification: UNNotification) {
        let content = notification.request.content, info = content.userInfo
        let title = info["title"] as? String ?? content.title
        name.text = title
        letter.text = title.replacingOccurrences(of: "@", with: "").first.map { String($0).uppercased(with: Locale(identifier: "en")) }
        for old in marks.arrangedSubviews.dropFirst() { old.removeFromSuperview() }
        if info["admin"] != nil {
            let seal = UIImageView(image: UIImage(systemName: "checkmark.seal.fill")); seal.tintColor = gold; marks.addArrangedSubview(seal)
        }
        if let level = info["level"] as? String { marks.addArrangedSubview(Chip("🪕 " + level, ink: UIColor(red: 0.957, green: 0.788, blue: 0.643, alpha: 1), fill: .clear)) }
        if info["vip"] != nil { marks.addArrangedSubview(Chip("VIP", ink: UIColor(red: 0.106, green: 0.071, blue: 0.024, alpha: 1), fill: UIColor(red: 0.85, green: 0.69, blue: 0.53, alpha: 1))) }
        let handle = info["nick"] as? String
        nick.text = handle.map { "@" + $0 }; nick.isHidden = handle == nil || title == nick.text
        let words = info["said"] as? String
        act.text = words == nil ? nil : info["act"] as? String; act.isHidden = act.text == nil
        said.text = words ?? (info["body"] as? String ?? content.body)

        let files = Dictionary(content.attachments.map { ($0.identifier, $0.url) }, uniquingKeysWith: { a, _ in a })
        let wide = banner.show(files["profile-banner"]), faced = face.show(files["profile-avatar"])
        lay(wide)
        // NotificationService had no time or no network when it arrived: the card fetches what is missing now
        if !wide { fetch([info["banner"], info["image"]]) { [weak self] file in guard let self, self.banner.show(file) else { return }; self.lay(true) } }
        if !faced { fetch([info["avatar"], info["icon"]]) { [weak self] file in _ = self?.face.show(file) } }
    }

    private func lay(_ wide: Bool) {
        bannerHeight.constant = wide ? (view.bounds.width * 0.36).rounded() : 0
        faceTop.constant = wide ? -36 : 14
        wordsTop.constant = 12
        view.layoutIfNeeded()
        let tall = wordsHeight() + bannerHeight.constant
        preferredContentSize = CGSize(width: view.bounds.width, height: tall)
    }
    /// the first of these files that comes, only from the members' public folder
    private func fetch(_ sources: [Any?], done: @escaping (URL) -> Void) {
        let urls = sources.compactMap { ($0 as? String).flatMap(URL.init(string:)) }.filter { $0.scheme == "https" && $0.user == nil && $0.path.hasPrefix("/storage/v1/object/public/avatars/")
            && ["jpg", "jpeg", "png", "webp", "gif", "mp4"].contains($0.pathExtension.lowercased()) }
        guard let url = urls.first else { return }
        URLSession.shared.downloadTask(with: URLRequest(url: url, timeoutInterval: 10)) { [weak self] file, response, _ in
            let kept = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString).appendingPathExtension(url.pathExtension)
            let good = (response as? HTTPURLResponse)?.statusCode == 200 && file != nil && (try? FileManager.default.moveItem(at: file!, to: kept)) != nil
            DispatchQueue.main.async { if good { done(kept) } else { self?.fetch(urls.dropFirst().map { $0.absoluteString }, done: done) } }
        }.resume()
    }
    private func wordsHeight() -> CGFloat {
        let room = view.bounds.width - 14 - 80 - 12 - 14
        let text = words.systemLayoutSizeFitting(CGSize(width: room, height: 0), withHorizontalFittingPriority: .required, verticalFittingPriority: .fittingSizeLevel).height
        return max(text + 28, bannerHeight.constant > 0 ? 58 : 108)
    }
}

private final class Chip: UILabel {
    init(_ words: String, ink: UIColor, fill: UIColor) {
        super.init(frame: .zero)
        text = words; textColor = ink; font = .systemFont(ofSize: 11, weight: .bold); textAlignment = .center
        backgroundColor = fill; clipsToBounds = true; layer.cornerRadius = 10
        if fill == .clear { layer.borderWidth = 1; layer.borderColor = UIColor(white: 1, alpha: 0.3).cgColor }
        setContentCompressionResistancePriority(.required, for: .horizontal)
    }
    required init?(coder: NSCoder) { nil }
    override var intrinsicContentSize: CGSize { let s = super.intrinsicContentSize; return CGSize(width: s.width + 14, height: 20) }
}

/// a picture, a moving GIF, or a silent video that loops; still when the person asked iOS for less motion
private final class MovingView: UIView {
    private let picture = UIImageView()
    private var player: AVQueuePlayer?, loop: AVPlayerLooper?, screen: AVPlayerLayer?
    private var turn = 0

    override init(frame: CGRect) {
        super.init(frame: frame)
        picture.contentMode = .scaleAspectFill; picture.clipsToBounds = true; picture.frame = bounds
        picture.autoresizingMask = [.flexibleWidth, .flexibleHeight]; addSubview(picture)
    }
    required init?(coder: NSCoder) { nil }
    override func layoutSubviews() { super.layoutSubviews(); screen?.frame = bounds }

    func show(_ url: URL?) -> Bool {
        turn += 1; let mine = turn
        player?.pause(); screen?.removeFromSuperlayer(); player = nil; loop = nil; screen = nil; picture.image = nil; isHidden = true
        guard let url else { return false }
        let scoped = url.startAccessingSecurityScopedResource()   // true for an attachment, false for a file of our own
        // the system may take the attachment away while the card is open: the card works on its own copy
        let copy = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString).appendingPathExtension(url.pathExtension)
        let copied = (try? FileManager.default.copyItem(at: url, to: copy)) != nil
        if scoped { url.stopAccessingSecurityScopedResource() }
        guard copied else { return false }
        isHidden = false
        let calm = UIAccessibility.isReduceMotionEnabled
        if url.pathExtension.lowercased() == "mp4" {
            let line = AVQueuePlayer(), item = AVPlayerItem(url: copy); line.isMuted = true; line.preventsDisplaySleepDuringVideoPlayback = false
            loop = AVPlayerLooper(player: line, templateItem: item)
            let layer = AVPlayerLayer(player: line); layer.videoGravity = .resizeAspectFill; layer.frame = bounds; self.layer.addSublayer(layer)
            player = line; screen = layer
            if !calm { line.play() }
            return true
        }
        guard let source = CGImageSourceCreateWithURL(copy as CFURL, nil), CGImageSourceGetCount(source) > 0 else { isHidden = true; return false }
        if calm || CGImageSourceGetCount(source) == 1 { picture.image = CGImageSourceCreateImageAtIndex(source, 0, nil).map { UIImage(cgImage: $0) }; return picture.image != nil }
        // frame by frame, as they come: a long GIF is never unpacked whole (an extension has little memory)
        CGAnimateImageAtURLWithBlock(copy as CFURL, nil) { [weak self] _, frame, stop in
            guard let self, self.turn == mine else { stop.pointee = true; return }
            self.picture.image = UIImage(cgImage: frame)
        }
        return true
    }
}

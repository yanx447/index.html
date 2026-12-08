import UIKit
import Capacitor

/// The app's web view controller: registers the plugins that live in the app itself (not in node_modules).
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(PanduriAppleSignInPlugin())
        bridge?.registerPluginInstance(PanduriCallsPlugin())
    }
}

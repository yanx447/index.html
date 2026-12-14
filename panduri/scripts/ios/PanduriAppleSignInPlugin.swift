import Foundation
import Capacitor
import AuthenticationServices

/// Sign in with Apple through Apple's own sheet. The page passes the SHA-256 of a one-time nonce; Apple signs it
/// into the identity token, and Supabase checks it against the raw nonce (grant_type=id_token, provider apple).
/// Nothing here talks to a server: the page sends the token to Supabase itself.
@objc(PanduriAppleSignInPlugin)
public class PanduriAppleSignInPlugin: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    public let identifier = "PanduriAppleSignInPlugin"
    public let jsName = "PanduriAppleSignIn"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "authorize", returnType: CAPPluginReturnPromise)]
    private var pending: CAPPluginCall?

    @objc func authorize(_ call: CAPPluginCall) {
        guard pending == nil else { call.reject("A sign-in is already open", "busy"); return }
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.requestedScopes = [.fullName, .email]
        request.nonce = call.getString("nonce")
        pending = call
        DispatchQueue.main.async {
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            controller.performRequests()
        }
    }

    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.webView?.window ?? ASPresentationAnchor()
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let call = pending else { return }
        pending = nil
        guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential,
              let data = credential.identityToken, let token = String(data: data, encoding: .utf8) else {
            call.reject("Apple returned no identity token", "no-token"); return
        }
        var result: [String: Any] = ["identityToken": token, "user": credential.user]
        if let code = credential.authorizationCode, let text = String(data: code, encoding: .utf8) { result["authorizationCode"] = text }
        if let name = credential.fullName {
            if let given = name.givenName { result["givenName"] = given }
            if let family = name.familyName { result["familyName"] = family }
        }
        if let email = credential.email { result["email"] = email }
        call.resolve(result)
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        guard let call = pending else { return }
        pending = nil
        let cancelled = (error as? ASAuthorizationError)?.code == .canceled
        call.reject(error.localizedDescription, cancelled ? "cancelled" : "failed")
    }
}

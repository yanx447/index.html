#!/bin/bash
# Puts the four macOS release secrets into GitHub Actions, without any value ever being shown, typed into a web
# form or written outside a private temporary folder:
#   CSC_LINK, CSC_KEY_PASSWORD  — the "Developer ID Application" identity (certificate + private key + Apple's
#                                 intermediate) as a .p12 under a random password
#   APPLE_ID, APPLE_APP_SPECIFIC_PASSWORD — notarization; checked with Apple first, and also stored on this Mac as
#                                 the notarytool profile "panduri-notary"
# Then re-runs the stopped release. Run it yourself in Terminal:  bash mac-signing-secrets.sh
# You are asked for: a GitHub sign-in (browser), your Mac password when Keychain asks to export a key, your Apple ID
# email, and the app-specific password (pasted into a hidden prompt).
set -euo pipefail

REPO=yanx447/index.html
TEAM=63LGA5CZBM
RUN=${PANDURI_RERUN:-}   # a stopped release run to re-run; empty = start a rehearsal (builds and signs, publishes nothing)
PATH="$HOME/.local/bin:$PATH"

work=$(mktemp -d)
umask 077
cleanup() {
  rm -rf "$work"
  [[ -n "${tmp_keychain:-}" ]] && security delete-keychain "$tmp_keychain" 2>/dev/null
  [[ -n "${logout_after:-}" ]] && gh auth logout -h github.com </dev/null >/dev/null 2>&1
  true
}
trap cleanup EXIT
say() { printf '\n\033[1m%s\033[0m\n' "$*"; }

# ---- GitHub CLI, from GitHub's own release, checksum-verified
if ! command -v gh >/dev/null; then
  say "1/5  Installing the GitHub CLI (gh) into ~/.local/bin"
  arch=$([[ $(uname -m) == arm64 ]] && echo arm64 || echo amd64)
  v=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | /usr/bin/python3 -c 'import json,sys; print(json.load(sys.stdin)["tag_name"].lstrip("v"))')
  zip="gh_${v}_macOS_${arch}.zip"
  curl -fsSL -o "$work/$zip" "https://github.com/cli/cli/releases/download/v$v/$zip"
  (cd "$work" && curl -fsSL "https://github.com/cli/cli/releases/download/v$v/gh_${v}_checksums.txt" | grep " $zip\$" | shasum -a 256 -c -)
  unzip -q "$work/$zip" -d "$work/gh"
  mkdir -p "$HOME/.local/bin"
  install -m 755 "$work/gh/gh_${v}_macOS_${arch}/bin/gh" "$HOME/.local/bin/gh"
fi
if ! gh auth status -h github.com >/dev/null 2>&1; then
  say "1/5  Sign in to GitHub (a browser page opens; enter the code shown here)"
  # --insecure-storage: the macOS keychain write can hang; the token stays in ~/.config/gh (0600) and is removed at the end
  gh auth login -h github.com -p https -w --insecure-storage --skip-ssh-key </dev/tty
  logout_after=1
fi
echo "Checking access to $REPO …"
gh api "repos/$REPO" --jq '.permissions.admin' | grep -qx true || { echo "This GitHub account cannot manage $REPO secrets."; exit 1; }

# ---- the Developer ID identity, alone
say "2/5  Exporting the Developer ID Application certificate (Keychain may ask for your Mac password — that is expected)"
sha1=$(security find-identity -v -p codesigning | awk -v t="($TEAM)\"" '/"Developer ID Application: / && index($0, t) { print $2; exit }')
[[ -n "$sha1" ]] || { echo "No valid Developer ID Application identity for team $TEAM in the keychain."; exit 1; }
export ALL_PW P12_PW
ALL_PW=$(openssl rand -hex 24)
P12_PW=$(openssl rand -hex 24)
security export -k "$HOME/Library/Keychains/login.keychain-db" -t identities -f pkcs12 -P "$ALL_PW" -o "$work/all.p12"
openssl pkcs12 -in "$work/all.p12" -passin env:ALL_PW -nokeys -out "$work/certs.pem" 2>/dev/null
openssl pkcs12 -in "$work/all.p12" -passin env:ALL_PW -nocerts -nodes -out "$work/keys.pem" 2>/dev/null
rm -f "$work/all.p12"
LC_ALL=C awk -v d="$work" '/-----BEGIN CERTIFICATE-----/ { n++; f = d "/cert-" n ".pem" } f { print > f } /-----END CERTIFICATE-----/ { f = "" }' "$work/certs.pem"
LC_ALL=C awk -v d="$work" '/-----BEGIN (RSA |EC |ENCRYPTED )?PRIVATE KEY-----/ { n++; f = d "/key-" n ".pem" } f { print > f } /-----END (RSA |EC |ENCRYPTED )?PRIVATE KEY-----/ { f = "" }' "$work/keys.pem"
cert=""
for c in "$work"/cert-*.pem; do
  fp=$(openssl x509 -in "$c" -noout -fingerprint -sha1 | sed 's/.*=//; s/://g')
  [[ "$fp" == "$sha1" ]] && cert="$c"
done
[[ -n "$cert" ]] || { echo "The exported keychain items do not contain the Developer ID certificate."; exit 1; }
want=$(openssl x509 -in "$cert" -noout -pubkey | openssl md5)
key=""
for k in "$work"/key-*.pem; do
  [[ "$(openssl pkey -in "$k" -pubout 2>/dev/null | openssl md5)" == "$want" ]] && key="$k"
done
[[ -n "$key" ]] || { echo "The private key of the Developer ID certificate is not in the keychain: it cannot sign."; exit 1; }
security find-certificate -a -c "Developer ID Certification Authority" -p > "$work/ca.pem"
openssl pkcs12 -export -inkey "$key" -in "$cert" -certfile "$work/ca.pem" -name "Developer ID Application ($TEAM)" \
  -passout env:P12_PW -out "$work/devid.p12"
rm -f "$work"/key-*.pem "$work/keys.pem"

# prove the .p12 holds exactly one usable Developer ID identity before it leaves this Mac
tmp_keychain="$work/check.keychain-db"
security create-keychain -p "$P12_PW" "$tmp_keychain"
security import "$work/devid.p12" -k "$tmp_keychain" -f pkcs12 -P "$P12_PW" >/dev/null
n=$(security find-identity -p codesigning "$tmp_keychain" | grep -c "Developer ID Application: .*($TEAM)" || true)
security delete-keychain "$tmp_keychain"; tmp_keychain=""
[[ "$n" -ge 1 ]] || { echo "The prepared .p12 did not import as a signing identity."; exit 1; }
echo "Developer ID identity ready ($sha1)."

# ---- notarization credentials, checked with Apple
say "3/5  Apple notarization"
open "https://account.apple.com/account/manage" 2>/dev/null || true
apple_id=""
while :; do
  read -r -p "Apple ID email${apple_id:+ [Enter = $apple_id]}: " answer
  apple_id=${answer:-$apple_id}
  echo
  echo "  In the browser: account.apple.com → Sign-In and Security → App-Specific Passwords → +"
  echo "  Name it Panduri → Create → COPY the password (xxxx-xxxx-xxxx-xxxx)."
  read -r -p "  When it is copied, press Enter here … " _
  asp=$(pbpaste | tr -d '[:space:]')
  if [[ ! "$asp" =~ ^[a-z]{4}-[a-z]{4}-[a-z]{4}-[a-z]{4}$ ]]; then
    echo "  The clipboard does not hold an app-specific password (it looks like xxxx-xxxx-xxxx-xxxx). Copy it and try again."
    continue
  fi
  if xcrun notarytool store-credentials panduri-notary --apple-id "$apple_id" --team-id "$TEAM" --password "$asp" >/dev/null 2>&1; then
    pbcopy < /dev/null
    break
  fi
  echo "  Apple refused it. Check the email is the Apple ID of the Apple Developer account (team $TEAM), make a new password, try again."
done
echo "Apple accepted the credentials (also saved on this Mac as notarytool profile \"panduri-notary\")."

# ---- the four secrets
say "4/5  Saving the GitHub Actions secrets"
printf '%s' "$P12_PW" | gh secret set CSC_KEY_PASSWORD -R "$REPO"
base64 -i "$work/devid.p12" | tr -d '\n' | gh secret set CSC_LINK -R "$REPO"
printf '%s' "$apple_id" | gh secret set APPLE_ID -R "$REPO"
printf '%s' "$asp" | gh secret set APPLE_APP_SPECIFIC_PASSWORD -R "$REPO"
unset asp P12_PW ALL_PW
gh secret list -R "$REPO"

if [[ -n "$RUN" ]]; then
  say "5/5  Re-running the stopped release"
  gh run rerun "$RUN" -R "$REPO" && echo "Release re-run started: https://github.com/$REPO/actions/runs/$RUN"
else
  say "5/5  Starting a rehearsal: every installer is built and signed, nothing is published"
  gh workflow run "PANDURI public installers" -R "$REPO" -f rehearse=true && echo "Rehearsal started: https://github.com/$REPO/actions"
fi
say "Done. Tell Claude: „დავამატე“."

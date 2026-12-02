#!/usr/bin/env bash
# Custom SMTP for Supabase Auth (the PANDURI project) through the Supabase Management API.
# Why: the built-in Supabase mail service sends only a few emails an hour for the whole project; on 2026-12-02 it
# refused 16 email sign-ups from 6 people in about an hour („email rate limit exceeded"). See docs/PANDURI_SMTP.md.
#
# Nothing secret lives in this file. The access token and the SMTP password come from the environment, travel to the
# API on stdin, and are never printed.
#
#   see what is set now:
#     SUPABASE_ACCESS_TOKEN=… bash panduri/scripts/supabase-smtp.sh --check
#   turn custom SMTP on:
#     SUPABASE_ACCESS_TOKEN=… SMTP_HOST=smtp.example.com SMTP_PORT=587 SMTP_USER=… SMTP_PASS=… \
#     SMTP_ADMIN_EMAIL=no-reply@auth.example.com [SMTP_SENDER_NAME=PANDURI] [EMAIL_PER_HOUR=60] \
#       bash panduri/scripts/supabase-smtp.sh --apply
#
# --apply changes only the SMTP fields and, when EMAIL_PER_HOUR is given, the hourly email limit. Email confirmation
# ("Confirm email", mailer_autoconfirm) and every other Auth setting stay exactly as they are.
set -euo pipefail

REF="${PROJECT_REF:-tecynfffgjgrcafmfqty}"
API="https://api.supabase.com/v1/projects/$REF/config/auth"
MODE="${1:---check}"
: "${SUPABASE_ACCESS_TOKEN:?set SUPABASE_ACCESS_TOKEN (create one at https://supabase.com/dashboard/account/tokens)}"
AUTH_HEADER="Authorization: Bearer $SUPABASE_ACCESS_TOKEN"

show() {
  curl -fsS "$API" -H "$AUTH_HEADER" | python3 -c '
import json, sys
c = json.load(sys.stdin)
mask = lambda v: (v[:3] + "…" + v[-2:]) if isinstance(v, str) and len(v) > 8 else ("(set)" if v else "(empty)")
rows = [
  ("Confirm email is ON (mailer_autoconfirm false)", c.get("mailer_autoconfirm") is False),
  ("email sign-in enabled", c.get("external_email_enabled")),
  ("smtp_host", c.get("smtp_host") or "(built-in Supabase mail)"),
  ("smtp_port", c.get("smtp_port")),
  ("smtp_user", mask(c.get("smtp_user"))),
  ("smtp_pass", "(set)" if c.get("smtp_pass") else "(empty)"),
  ("smtp_admin_email (From)", c.get("smtp_admin_email")),
  ("smtp_sender_name", c.get("smtp_sender_name")),
  ("rate_limit_email_sent (per hour)", c.get("rate_limit_email_sent")),
  ("captcha", c.get("security_captcha_enabled")),
]
for k, v in rows: print(f"  {k:48} {v}")
'
}

case "$MODE" in
  --check)
    echo "Supabase Auth ($REF):"; show ;;
  --apply)
    : "${SMTP_HOST:?set SMTP_HOST}"; : "${SMTP_USER:?set SMTP_USER}"; : "${SMTP_PASS:?set SMTP_PASS}"; : "${SMTP_ADMIN_EMAIL:?set SMTP_ADMIN_EMAIL (the From address, on your own domain)}"
    case "$SMTP_ADMIN_EMAIL" in *@gmail.com|*@googlemail.com) echo "refused: send from your own domain, not a personal Gmail address (docs/PANDURI_SMTP.md)" >&2; exit 2 ;; esac
    python3 -c '
import json, os
body = {
  "smtp_host": os.environ["SMTP_HOST"],
  "smtp_port": int(os.environ.get("SMTP_PORT") or 587),   # a number, as in the Supabase docs example
  "smtp_user": os.environ["SMTP_USER"],
  "smtp_pass": os.environ["SMTP_PASS"],
  "smtp_admin_email": os.environ["SMTP_ADMIN_EMAIL"],
  "smtp_sender_name": os.environ.get("SMTP_SENDER_NAME") or "PANDURI",
}
if os.environ.get("EMAIL_PER_HOUR"): body["rate_limit_email_sent"] = int(os.environ["EMAIL_PER_HOUR"])
print(json.dumps(body))
' | curl -fsS -o /dev/null -X PATCH "$API" -H "$AUTH_HEADER" -H "Content-Type: application/json" --data-binary @-
    echo "custom SMTP saved. Now:"; show
    echo "Next: sign up with a new address in the app and check the inbox (and spam). Auth logs show event \"mail.send\"." ;;
  *) echo "usage: $0 --check | --apply" >&2; exit 2 ;;
esac

# Backend security configuration

Authenticator-based two-factor sign-in works without an external provider. Recovery-email verification, password recovery, and sign-in alerts require an SMTP server.

Configure these environment variables before starting the Flask server:

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (defaults to `587`) |
| `SMTP_USERNAME` | Optional SMTP login |
| `SMTP_PASSWORD` | Optional SMTP password |
| `SMTP_FROM_EMAIL` | Sender address for security messages |
| `SMTP_USE_SSL` | Set to `true` for implicit TLS; otherwise STARTTLS is used |
| `SECRET_KEY` | Strong, private application secret used to hash short-lived verification codes |
| `JWT_SECRET_KEY` | Strong, private signing key for authentication tokens |

Security tables are created by the application's existing `db.create_all()` startup flow. Existing accounts receive session tracking as they sign in again; signing out other devices also invalidates older untracked tokens.

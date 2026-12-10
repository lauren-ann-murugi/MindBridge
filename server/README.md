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

## Premium payments

Payment checkout is disabled until provider credentials are configured. The backend is test-mode by default; keep provider test credentials in the server's private environment and never commit them.

| Variable | Purpose |
| --- | --- |
| `PAYMENT_MODE` | `test` (default) or `live`; selects PayPal and Safaricom API environments |
| `PAYMENT_CLIENT_URL` | Frontend origin used for checkout return and cancellation links (defaults to `http://localhost:3000`) |
| `STRIPE_SECRET_KEY` | Stripe test/live secret key; Checkout supports cards, including Visa |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the Stripe webhook endpoint |
| `PAYPAL_CLIENT_ID` | PayPal sandbox/live application client ID |
| `PAYPAL_CLIENT_SECRET` | PayPal sandbox/live application secret |
| `PAYPAL_WEBHOOK_ID` | PayPal webhook ID used to verify provider webhook events |
| `PAYPAL_BIWEEKLY_PLAN_ID` | PayPal billing-plan ID configured for the two-week USD price |
| `PAYPAL_MONTHLY_PLAN_ID` | PayPal billing-plan ID configured for the monthly USD price |
| `PAYPAL_YEARLY_PLAN_ID` | PayPal billing-plan ID configured for the yearly USD price |
| `MPESA_CONSUMER_KEY` | Safaricom Daraja sandbox/live consumer key |
| `MPESA_CONSUMER_SECRET` | Safaricom Daraja sandbox/live consumer secret |
| `MPESA_SHORTCODE` | Daraja test/live Paybill or shortcode |
| `MPESA_PASSKEY` | STK Push passkey associated with the shortcode |
| `MPESA_CALLBACK_URL` | Public HTTPS URL for the M-Pesa callback |

Configure provider-side webhook subscriptions to reach these backend endpoints:

* Stripe: `POST /api/payments/webhooks/stripe`. Subscribe to Checkout completion, `invoice.paid`, and subscription deletion events. Set `STRIPE_WEBHOOK_SECRET` to the signing secret for this endpoint.
* PayPal: `POST /api/payments/webhooks/paypal`. Subscribe to subscription activation/cancellation and sale completed/refunded/reversed events, then set `PAYPAL_WEBHOOK_ID` to the resulting webhook ID.
* M-Pesa: set the Daraja STK Push callback URL to the public HTTPS address ending in `/api/payments/webhooks/mpesa`.

The server validates payment amounts against its plan catalog. Current prices are USD $6.15 every two weeks, $11.54/month, and $134.62/year for Stripe/PayPal; M-Pesa uses KES 800, KES 1,500, and KES 17,500 for the same access terms. PayPal recurring products require corresponding billing plans created in the PayPal dashboard. M-Pesa supports one-time STK Push only; each purchase grants a fixed access term and must be renewed manually. Configure provider sandbox credentials and public callback URLs before testing end-to-end; the authenticated catalog reports which payment methods are configured.

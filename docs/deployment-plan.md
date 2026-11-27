# Member-service deployment plan

This plan uses the provisional selections in [provider-decision.md](provider-decision.md). No server has been provisioned. The current service remains loopback-only and production-disabled; do not reverse-proxy it onto the Internet.

## Policy prerequisite — updated 25 October 2026

Follow the [agreed non-explicit conduct/reporting policy](../README.md#conduct-privacy-and-reporting-policy). The former explicit-image scope is superseded. The minimal-data over-18 gate was accepted on 23 October. Validate its effectiveness, accessible fallback and provider privacy/deletion terms and complete the service-specific assessments; a terms-only ban is not an exemption. A particular supplier or method has not been approved. Add restricted report review, prompt removal/suspension, documented decisions and appeals, malicious-report handling and statutory NCA evidence/reporting workflows before real users. Do not routinely read private conversations; access to investigate credible concerns must be necessary and controlled.

## Topology

- **anonymouses.com:** existing fictional GitHub Pages preview. Move the commercial website/member journey to suitable hosting before paid launch; Pages is not the production commercial SaaS host. Plan DNS/TLS cutover and any genuinely non-transactional preview separately.
- **app.anonymouses.com:** proposed member UI plus authenticated API, served by one production app origin. Create DNS only after the backend and TLS are ready.
- **PostgreSQL:** private service/network, outside individual app processes; indexed/paginated accounts, conversations and messages.
- **Private media:** storage abstraction with authenticated delivery and bounded uploads. Select a compatible external object store when its content policy, minimum cost and region are confirmed. The 40GB VPS disk is not a permanent media solution or a capacity promise.
- **Provider-hosted age/payment pages:** server-created sessions/orders with signed, reconciled results. Public clients never get provider secrets, and a successful browser redirect never grants access.

## Commercial entry

One page of details creates a pending companion brief. The second entrance page explains the £25 month, 1,000-message allowance, age-check handoff and payment. Age assurance completes before sensitive content access; payment clears before membership becomes active. The provider handoffs may involve their own screens; do not promise literally two screens end-to-end.

A server-validated £25 purchase grants one calendar month and a transactional 1,000-patron-message allowance. A new/lapsed purchaser may choose a start up to seven days after payment; an early renewal preserves already-paid time and must define whether unused messages expire or remain attached to the earlier month. Month-end dates clip to the target month's last day. A duplicate event grants neither time nor messages twice. Manual renewal only; show the actual price, start, expiry and allowance before each purchase.

## Implementation order

1. Port the tested core to PostgreSQL with versioned migrations, connection pooling, database constraints, bounded cleanup and paginated message/discovery queries. Keep export/restore independent of the host.
2. Introduce a production HTTP server, HTTPS, secure cookies, trusted proxy/host checks and shared rate limits. Keep the same-origin member UI. Do not expose SQLite/wsgiref or a development access override.
3. Integrate the selected age workflow with a single-use account-bound session, authenticated callback, replay protection and an auditable policy version. Store only the required over-18 result/reference; settle upstream retention separately.
4. Integrate single-payment checkout: server-side order amount/currency, signed notifications and provider reconciliation, unique event/order records, account binding, refunds/chargebacks and no hidden recurring mandate.
5. Add image limits/validation, re-encoding/metadata removal, authenticated delivery, report evidence and expiry/keepsake accounting. Require age-cleared, paid entitlement on relevant routes.
6. Implement tested encrypted backups and restoration, expiry after restoration, secret/key custody, operator report access and a named reporting/support route.
7. Invite a limited adult cohort only after provider acceptance and all above behavior is verified on the actual host. Measure spending/verification attempts, latency, errors and restore results; no scalability claim from customer counts alone.

## Existing implementation checkpoint

**25 October:** PostgreSQL pooling/migrations, shared rate limits, bounded queries/expiry and encrypted portable backups/cross-engine restore are implemented and covered by the 48-test SQLite/PostgreSQL CI suite. Steps below describe production acceptance, not a claim that these foundations must be rebuilt. External media, isolated decoding, hosted retention/backup pruning, provider adapters and operational controls remain outstanding.

The legacy local dating core still tracks its older offer-specific calendar months through an internal, idempotent payment ledger. It is not yet the companion checkout and must be replaced with the £25/1,000-message entitlement before reuse. The ledger is not a payment verification adapter; no public API can grant access.

Before live payments the ledger needs durable provider/order reconciliation and refund/chargeback behavior, including retained/tombstoned financial event IDs after account deletion. The current development deletion behavior is not a production accounting policy.

The public preview demonstrates the new price but never collects money. Real provisioning/onboarding requires operator identity, provider accounts and credentials; the selected provider's legal/financial onboarding must be completed by the operator.

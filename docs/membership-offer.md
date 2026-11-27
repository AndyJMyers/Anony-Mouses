# Membership offer — revised 27 November 2026

This decision supersedes the £10 all-inclusive companion month, the earlier £50/£20/invitation structure and the £1 day-pass concept. The live companion service is not open; public pages demonstrate the proposed offer and take no payments.

## Price and purchase

- **Standard: £25 for one calendar month with 1,000 patron messages.** Paid upfront. The allowance is shared across the main companion and two stretches. Existing picture beats are included; there are no top-ups, paid boosts, premium turns or surprise supplements.
- No free trial is promised. Each further month requires an explicit purchase in the current plan; there is no automatic charge.
- Sell access to an artificial companion experience, not a guaranteed emotional, therapeutic or sexual outcome. Necessary access and age-check costs belong in the displayed total.
- One calendar month starts at the agreed start time, not the first of a named month. Month-end dates clip to the next month's last valid day. The chosen start and exact expiry must appear before payment and in the receipt, with a clear timezone. The development ledger uses UTC timestamps; production should display them consistently for the patron.

## Start now, or within seven days

A new or lapsed patron chooses immediate activation or a start up to seven days after purchase. Payment is collected upfront; discovery visibility, sending hellos and new messages begin only at activation. Waiting does not consume the paid calendar month. Store the chosen start and expiry, not a reason, moving itinerary, exact future address or speculative profile of plans. A patron can choose/edit an outward postcode district; it is not a claim about current physical presence. No GPS or moving-status field is required.

An early explicit repeat purchase appends a month to already-purchased access so existing time is not lost. The first/lapsed purchase can use the seven-day delay; it does not let someone postpone an already bought renewal indefinitely. If a lapsed start leaves a gap, access must actually be inactive in that gap. Changing a paid start after purchase is not implemented or promised; cancellation rights remain separate.

Age/access eligibility should be settled before charging. Preserve the selected purchase price/start on a server-created order. Authenticate and reconcile provider events; browser redirects cannot activate membership. Retries must neither move the original dates nor add a second month. A delayed callback must use the order's original purchase context, not silently recalculate from callback time. Real order creation/payment integration remains pending.

The public demo shows an optional 0–7-day selector and illustrative start/expiry dates. The local ledger supports actual scheduled test entitlement through the operator fixture; creating an unpaid test account does not itself book a paid start.

## Included message allowance

Public wording: **£25 for one calendar month. 1,000 messages included. No top-ups or surprise charges.**

Only messages successfully submitted by the patron count. Companion replies, failed provider calls, internal retries, moderation failures and picture beats do not count. The remaining total must be visible and shared across all three companions. Production enforcement must be transactional so concurrent tabs cannot overspend it.

At zero, sending pauses until a later month that the patron explicitly purchases. Do not sell top-ups, introduce a second currency or place a purchase prompt inside an emotionally or erotically charged exchange. Account and cancellation controls remain available after message exhaustion.

Safety and technical limits remain: accepted conversation requests, rate limits, maximum message/file size, permitted image formats, storage safeguards, 14-day ordinary-message expiry and 100 keepsakes. The local prototype currently has a 300-text-send/hour HTTP throttle, 2,000-character text limit, 60-image-attempt/hour throttle and bounded image storage. Production limits and fair-use terms must be shown clearly before purchase; these development settings are not a verified production capacity promise. The non-explicit conduct policy continues to apply.

## Mouse-first profiles

Before entering other details, patrons choose from eighteen ready-made adult mouse avatars and customise their mouse using optional hair, face shape, facial hair, colouring, clothing and accessory choices. All public profile portraits are mice; public real-photo upload is not offered. All portraits are fully clothed and tasteful: open-minded, never lewd or vulgar. The default is ready to use, and styling need not reflect the patron's real appearance. Store configuration choices, not a generated identity photograph. Real permitted non-explicit pictures remain private conversation attachments; recipients can still copy them.

## Tone

A little fizz in your cocktail. Choose your company, check that the ingredients mix, and decide together what happens next. Adult, playful and a little louche. Profiles and identity claims remain unverified: caveat emptor. Consent is ongoing and no conversation creates an obligation. Avoid promises of consequence-free sex, guaranteed anonymity, chemistry or safety.

## Consumer terms before live checkout

Present £25 as the actual monthly price, not a discount from an invented or uncharged reference price. Any future promotion needs genuine eligibility, duration and saving terms. Source: [ASA introductory-price guidance](https://www.asa.org.uk/advice-online/promotional-savings-claims.html).

A seven-day deferred start does not remove statutory cancellation rights or reset the ordinary service-contract cancellation clock from purchase to activation. For a qualifying distance service contract, disclose the applicable cancellation/refund rights and obtain the required express request before starting within the cooling-off period. Merely beginning a month does not automatically extinguish all cancellation rights. Implement appropriate cancellation and any permitted proportionate charge calculation before taking money; neither exists in the development payment ledger. Sources: [Consumer Contracts Regulations, Part 3](https://www.legislation.gov.uk/uksi/2013/3134/part/3), [government guidance](https://assets.publishing.service.gov.uk/media/5a817b92ed915d74e33fe73a/bis-13-1368-consumer-contracts-information-cancellation-and-additional-payments-regulations-guidance.pdf). Confirm final legal classification/terms at launch; do not substitute draft future auto-renewal rules for this manually purchased month.

## Legacy invitation codes — development implementation only

`KEELE_SU_10` remains in the legacy dating ledger as a test fixture, not a live discount or an authorised Keele Students’ Union promotion. It must not be advertised or connected to companion checkout.

The public preview calculates illustrative prices only. The authenticated local `/api/quote` endpoint checks the price, expiry and previous use. The trusted development payment ledger records the normalised code, checks the exact amount, serialises writes and enforces a unique account/code redemption. A duplicate payment event remains idempotent after expiry. Purchase deadline and activation are separate: an eligible purchase may start up to seven days later. Codes never grant access by themselves.

Before real payments: bind the normalised campaign, final price, eligibility, chosen start, quote/order expiry and original purchase context to a server-created order; implement provider verification, refund/reversal handling and reconciliation. The present helper cannot accept delayed callbacks as real orders. No live union offer, checkout, bulk voucher import, single-use gift vouchers, prepaid balances or payout system is claimed. Account deletion removes local fixtures, so this is one use per account, not guaranteed one per person; production financial/legal retention and anti-abuse rules remain to be settled. Store only the campaign reference with necessary purchase records, not inferred student membership, life plans or a reason for delay.

## Simple introductions, not a body questionnaire

Profile copy uses “Tell us a bit about yourself” and “Tell us a bit about what you’re looking for.” No bust/chest, body-size or partner-measurement selectors are offered or stored as avatar choices. Existing development body-size fields are removed on database migration. Patrons describe their intentions openly and honestly in their own words, subject to the existing non-graphic conduct rules. Mouse appearance remains an optional fictional style choice. No new sex, gender, orientation or partner-body questionnaire is introduced.

We facilitate the introduction and do not routinely read private conversations. The current server can decrypt stored messages; technical inability to read them would require a separately designed and reviewed end-to-end encryption implementation. That is a future privacy architecture decision, not an existing feature. Reports, credible concerns and lawful duties remain subject to the documented policy.

<p align="center">
  <img src="assets/anony-mouses-title.png" alt="Anony-Mouses — A little fantasy. A lot of fun." width="100%">
</p>

# Anony-Mouses

**The relationship that admits it is artificial.**

Anony-Mouses is now an adults-only fictional world of virtual girlfriends and boyfriends. The patron writes a little about themselves and who they want; the service creates one main synthetic partner plus two stretch possibilities. Broad real-format postcode districts give the fantasy a local atmosphere without claiming that a body or address exists there. The emotional promise is **a warm hug with a happy after**. The proposed commercial offer is **£25 for one calendar month with 1,000 patron messages shared across the three companions**. Existing picture beats are included, there are no mid-conversation top-ups or paid boosts, and renewal remains an explicit choice.

The strategic simplification is as important as the interface. This is no longer a dating marketplace that needs enough compatible humans in every postcode before it becomes useful. Customer number one can receive the complete experience immediately; customer number 1,000 does not depend on recruiting a matching supply of another 1,000 people. Acquisition still matters, but the cold-start problem is gone: there is one audience, one promise and one conversion journey.

**Campaign territory:** “Never be lonely again.” “Your perfect girl or boyfriend.” “Beauty and the beast, made personal.” These are emotional invitations, not claims that software is human, conscious, physically present or a substitute for every human relationship.

The project is in **local alpha testing**. Funded model access is an explicit alpha assumption, so live creation, dialogue evaluation and cost measurement can proceed when `OPENAI_API_KEY` is configured. The public GitHub Pages build cannot safely hold that credential and remains a transparent interface preview. The included Python development server exposes the real provider-backed companion endpoint; it remains loopback-only and is not a production deployment.

## Current alpha

- Bio-cyber landing page with a generated adult synthetic-mouse art direction.
- Two-field natural-language creation: a little about the patron and a little about the girlfriend or boyfriend they want.
- Editable fictional defaults in both creation fields for fast repeatable alpha runs.
- Explicit local alpha-mock mode: generated test roster plus 50 lightly personalised reply beats, requiring no provider credit.
- A generated main partner and two generated stretch possibilities with distinct names, interests, temperaments and openings.
- Optional tone, boundaries, memory and picture controls stay behind Fine-tune and Settings.
- Chatbot-shaped model conversation without a consumer message meter or paid turns.
- A 100-direction conversation repertoire retained for evaluation and offline development—not used to impersonate live intelligence.
- A provider-neutral `ai-client.js` adapter and real `/api/companion/respond` development gateway using the Responses API.
- No silent scripted fallback: a missing or failed intelligence service is stated plainly and the patron’s message is not charged.
- Session fact extraction and shared-moment callbacks, so later replies refer specifically to earlier answers without inventing history.
- Cinematic, fully clothed picture beats.
- Participant-directed picture language: one-click moods, a free-text cue or an ordinary chat request shapes periodic visual prompts.
- Every prototype image is labelled as a local concept-library scene and exposes its proposed production prompt.
- Proposed memories that the patron must accept before they persist on that device.
- A visible memory drawer with item-by-item and complete erasure.
- A “leave no memory” mode.
- Clear artificial/non-conscious disclosure and crisis limitations.

Open `index.html` directly, or serve the repository root with a static HTTP server. `companion.html` contains the interactive prototype.

For a real local model conversation, set `OPENAI_API_KEY`, run `python -m backend.companion_server`, then open `http://127.0.0.1:8080/companion.html`. The default is the more economical `gpt-6.2-sol`; override it with `ANONY_MOUSE_MODEL` and bound replies with `ANONY_MOUSE_MAX_OUTPUT_TOKENS` (64–500, default 240). This companion-only server needs no dating database or data-encryption key. Never put the provider key in HTML or client-side JavaScript.

The gateway reports token usage for local evaluation. `scripts/companion_costs.py` now defaults to the full 1,000-message monthly allowance using explicit assumptions, and `scripts/run_companion_eval.py` runs the synthetic intimacy fixture in `docs/evaluation-scenarios.json` against configured alpha credentials. These are planning and evaluation tools, not billing guarantees.

`companion.html` currently opts into `alpha-mock.js` with the `anony-alpha-mock` meta flag. This is deliberately labelled finite test material, not a substitute for the production model. Remove the flag only when the production billing/project is ready and the provider-backed evaluation gate has passed.

## Product compact

Intimacy is the product. The companion may become seductive and erotically charged, but it must also know how to arrive gently and remain close afterwards. The product remains candid about its nature and gives the patron control.

1. **Always artificial.** It never claims to be a human, conscious, physically present, in danger or dependent on the patron.
2. **Adult access.** The intended service is 18+. The checkbox in this prototype is not age assurance.
3. **No emotional hostage-taking.** No guilt for leaving, manufactured emergencies, isolation from people, threats, or vulnerable-moment upselling.
4. **Memory with a window.** Retained memories are visible, editable and erasable. Incognito conversation is available.
5. **Boundaries over momentum.** Patrons can configure and change limits. Illegal, exploitative, underage and real-person impersonation scenarios are excluded.
6. **No therapy claims.** The companion is not emergency, medical or mental-health support.
7. **Honest capability claims.** Scripted previews are labelled. A provider's actual permitted adult-content boundary must be disclosed before payment.

## Commercial shape

| Offer | Proposed terms |
| --- | --- |
| One month | £25 paid once |
| Relationships | One main girlfriend/boyfriend plus two stretch possibilities |
| Included | 1,000 patron messages shared across the three relationships, plus existing picture beats |
| Extra charges | None—no message packs, mid-conversation top-ups, boosts or premium turns |
| Renewal | Explicit monthly purchase; no automatic charge in the current plan |
| Trial | No separate free or metered trial is promised |

The remaining message count must always be visible. Failed provider requests and internal retries do not consume it. When the allowance is used, conversation pauses without an erotic or emotional sales prompt; no surprise payment is taken. Live pricing must include clear cancellation/refund information and must not use an invented higher reference price.

## Growth shape

The first 1,000 customers are now a direct-to-consumer launch problem, not a liquidity problem. Every patron can be served from day one with no public profile, reciprocal match, local gender balance, reply-rate problem or empty postcode. A practical sequence is founder-led demonstrations and invited trials, then short-form creative built around the two-note reveal, followed by referral and repeat-purchase experiments once the dialogue is genuinely worth returning for.

The launch should sell the transformation—an ordinary evening becoming personal—not generic “AI chat.” Show the two notes, the resulting companion and a small piece of distinctive conversation. Measure activation, first-night completion, voluntary repurchase and recommendation before buying scale. See [docs/go-to-market.md](docs/go-to-market.md) for the focused first-1,000 plan.

The dated [£25/1,000-message unit-economics sketch](docs/unit-economics-2026-11-27.md) models the full allowance plus a working case of 1,000 subscribers exchanging 200 messages each way. It includes VAT, Sol/Astra API exposure, conservative operating placeholders, break-even and acquisition payback. It is a planning checkpoint, not a provider quote or profit forecast.

The alpha can also run without an AI provider. Its first substantial authored companion is [Leslie](docs/leslie-offline-pack.md), a 250-beat offline character pack selected by conversational intent, evening phase, consent state, intimacy and an 80-beat recency window. This is candidly authored retrieval rather than model intelligence.

## Production architecture

The existing Python service remains a useful but **legacy human-dating foundation**. Its password hashing, opaque sessions, CSRF protection, encryption, migrations, PostgreSQL adapter, payment-event idempotency, expiry workers and encrypted backups are reusable. Human discovery, districts, peer conversations, blocks and peer reports are not part of the pivoted product.

The production companion requires a new service layer:

- age-assurance session and replay-safe result;
- one-day order, verified payment callback, quota and expiry;
- two-field patron/partner brief and a versioned generated roster containing one main relationship plus two stretch profiles;
- companion configuration and versioned consent/boundaries;
- provider-neutral model gateway with explicit contractual adult-content eligibility;
- a stable `anony-companion-v1` response contract so the underlying model can be replaced without changing the intimate interface;
- a separate image gateway that receives only a minimal structured visual cue, never the raw private transcript;
- prompt and output moderation, companion-appearance continuity and an immediate picture opt-out;
- prompt/policy versioning and evaluation fixtures;
- bounded context, summarisation and cost controls;
- encrypted conversation storage with patron-selected retention;
- transparent structured memory proposals;
- complaint, safety-event and model-incident handling;
- account export/deletion, backup expiry and deletion reapplication;
- monitoring, abuse limits, secrets, TLS and tested restoration.

Do not connect a general model first and negotiate eligibility later. Model-provider permission, payment classification and the intended dialogue boundary are architecture gates.

## Content boundary in this repository

The product is described as erotic and the interface may use charged innuendo, anticipation, consensual power dynamics and seductive imagery. The included demonstration copy and artwork remain non-graphic. A future contracted adult-dialogue provider, legal review and written product policy determine any live explicit boundary; the prototype must not imply that functionality exists before it does.

No generated or user-supplied depictions of minors, non-consensual exploitation, incest, bestiality, real-person sexual impersonation or otherwise illegal content are permitted. “Mouse” refers to a fictional adult synthetic anthropomorphic character, never an animal or child-coded character.

## Privacy

Intimate conversations can reveal sex life, orientation, health, relationships and other highly sensitive information. Production work therefore requires a DPIA, an Article 6 basis, an applicable Article 9 condition where special-category data is processed, processor terms, international-transfer analysis, strict access control and tested deletion. Do not train models on patron chats by default.

The public prototype keeps the active transcript in page memory. If memory is enabled, only memories the patron explicitly approves plus meeting metadata persist in browser local storage; they are visible and erasable but not encrypted. This is suitable for fictional prototype use, not real intimate data, shared devices or a production privacy guarantee.

## Repository map

- `index.html`, `style.css` — pivoted public proposition.
- `companion.html`, `companion.css`, `companion.js` — interactive model-backed companion chamber with no scripted dialogue fallback.
- `conversation-engine.js` — 100 conversation directions retained as an evaluation/offline-development repertoire.
- `ai-client.js`, `backend/companion.py`, `backend/companion_server.py` — stable browser contract, bounded Responses API adapter and standalone loopback evaluation server.
- `docs/dialogue-policy.md`, `docs/evaluation-scenarios.json`, `docs/intimacy-evaluation.md` — versioned dialogue boundary and repeatable intimacy evaluation pack.
- `scripts/companion_costs.py`, `scripts/run_companion_eval.py` — cost scenario and local live-evaluation runners.
- `mouse-avatar.js` — reusable SVG mouse renderer.
- `assets/bio-cyber-mouse-hero.webp` — landing hero generated for the pivot.
- `assets/companion-*-signal.webp` — non-explicit chat picture beats.
- `assets/scene-*.webp` — arrival, spark and afterglow concept-library scenes for participant-directed beats.
- `backend/`, `tests/` — legacy dating foundation pending extraction of reusable infrastructure.
- `docs/history/` and the dated dating documents — historical research, not the current product decision.

## Status

This is an invited local alpha, not a paid public adult service, and it is not commercially cleared. See [TODO.md](TODO.md) for the release sequence. No open-source licence has been granted.

Project by Andy J Myers.

# Leslie offline character pack — first draft

Leslie is the first authored offline companion. She is 44, divorced, a fit and full-figured blonde with a fine 1960s bob, and a successful solicitor who is a partner in her firm. She is composed, dryly funny, candid about desire and fond of elegant lingerie. The checked-in pack is suggestive rather than graphically explicit.

## What is implemented

- Leslie is the main girlfriend in alpha-mock mode; Rae and Lena remain stretch interpretations.
- `leslie-pack.js` contains exactly 250 individually authored beats: 25 in each of ten reviewed registers.
- Registers cover arrival, solicitor life, champagne, wardrobe, flirtation, attention, instructions, shared history, boundaries and afterglow.
- Each beat has a stable ID, intents, eligible phases, intimacy range, consent level and picture direction.
- The local selector detects the latest message's likely intents, scores eligible beats, applies intimacy and phase, and excludes the last 80 beat IDs.
- Suggestive wardrobe and instruction material becomes eligible only after the patron introduces relevant flirtation or explicitly asks for it.
- Stop, slow-down and boundary language immediately disables suggestive selection and routes to the boundary register.
- Approved memories can appear through deliberately placed `{memory}` slots. The patron name and current topic use constrained slots rather than unrestricted text generation.

## Honest limitation

This is authored retrieval, not general intelligence. It should feel coherent inside Leslie's intended romantic world, but it cannot reason reliably about arbitrary subjects. The interface must continue to identify alpha-mock mode honestly. Repair and neutral-attention beats are the fallback when no strong intent matches.

## Adding adult material

Additional reviewed adult-only beats can use the same schema and selector. Keep consent requirements, phase eligibility, stable IDs and cooldown behaviour intact. Content review remains separate from engine correctness; a large catalogue does not by itself make unsafe or incoherent material acceptable.

## Acceptance checks

`tests/test_leslie_pack.py` verifies the 250 unique beats, ten balanced registers, Leslie's roster position, context routing, immediate boundary handling and the 80-beat non-repetition window.

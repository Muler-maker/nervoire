# Nervoire — Website brand-compliance audit / initial source review
2026-12-17 | Main branch snapshot 50c3efc0ee350cffbd90511b85846f9b237516c4 | Read-only source assessment
Reference: owner-approved [Brandbook v1.0](../brandbook/README.md), [tokens](../brandbook/design-tokens.json), [QA](../brandbook/06D-QUALITY-ASSURANCE.md).
Reviewed current repository tree and source excerpts. No website code, copy, deployment or social channels changed. No live browser rendering or deployed site verification; findings below describe repository evidence, not confirmed production effects.

## Preserve
- Original SVG masters, core five colors and existing slogan; CSS root already implements the approved five colors.
- Existing hero concept and approved editorial narrative, original synthetic business data and four transformation sections: operational efficiency, connected systems, digital customer experience and business intelligence.
- Existing hero control logic: finite playback, pause/resume/replay, on-screen advancement and reduced-motion detection; verify actual behavior rather than rebuild.
- Semantic text and meaningful data; keep existing responsive patterns and legitimate circular avatar/signal/slider shapes. No blanket radius replacement.

## Prioritized findings
| Priority | Finding | Evidence | Proposed next action / acceptance |
|---|---|---|---|
| P0 – conversion | Main CTA defaults to #contact, but current page mounts Hero and WhatsPossible only, and reviewed sections contain no corresponding contact target. | src/components/hero/Hero.tsx:33,73; src/main.tsx; WhatsPossible.tsx tail | Define approved lead path and add a contact section or valid approved destination. Verify keyboard activation and actual contact flow; do not invent recipient, public profile or submit test lead without authorization. |
| P1 – typography | @font-face references four .woff2 files; repository public/fonts contains README only; main imports Familjen Grotesk and Figtree fallback CSS. | src/styles/tokens.css:2–5; public/fonts/README.md; src/main.tsx | Verify usage rights, add licensed font files or approved loading method, test actual computed fonts and every weight, compare layout at desktop/mobile. No font files currently in Git. |
| P1 – functional palette | Old green #2F6249 and legacy positive tint remain in product demos. | portal/portal.css:16; possible/BusinessIntelligence.css:9; possible/WhatsPossible.css:313 | Introduce shared #3B6257 and #E1EBE5 reference tokens, migrate only semantic success usages, preserve recognized spreadsheet green and actual business status. |
| P1 – contrast | Several small Slate text labels and white-on-Slate components require contextual contrast checks. Slate/Porcelain 4.13:1; Slate/white about 4.48:1. | portal/portal.css:6,71,89,136,176,189; possible/WhatsPossible.css:237 | Verify all text/foreground and background pairs in browser; use more accessible Ink/derived Slate where required. Do not globally recolor Slate graphics. |
| P2 – geometry | Legacy radii: hero CTA 6; portal shell 14, table/order list 10, next panel 12; BI shell 14; T2 workspace .7em. | Hero.css:117; portal.css:22,136,173,188; BusinessIntelligence.css:11; WhatsPossible.css:350 | Controls 4; structural 0; panels 0–2; overlays 4–6. Scope classes by purpose. Preserve circular indicators, avatar and slider controls; check responsive/demo composition and shadow. |
| P2 – artifact identity | Hero stock sheet header uses existing Slate; notes and other artifacts follow earlier treatment; source types not mapped to six approved artifact families. Same review needed for T01 source documents. | hero/film/scenes/shared.js, film.css; possible/WhatsPossible.css:193–239 | Introduce scoped artifact identifiers/tints with Ink readable text. Preserve all source data and approved storyboard, transform timing, hierarchy and final state. Review new render against approved hero before changing frozen scene. |
| P2 – motion | Hero features finite playback and explicit controls; existing hook supports reduced motion, off-screen/tab visibility, user pause. Some existing cues/transitions use local timing. | ScatteredToStructured.tsx:59,145,168–211; useLoopWhileVisible.ts; BusinessIntelligence.tsx:43–47 | Test rather than redesign. Review automatic repeated motion, timing, pause and manual interaction, reduced-motion at load and during preference change, keyboard, actual visual clarity and stable final states. Changes only where verified necessary. |
| P1 – QA | Actual browser/mobile/accessibility behavior remains unverified, including precise logo size and font wrapping. | Brandbook 06D QA; source responsive CSS | Test at 360/390/430px, tablet and desktop, 200% zoom, keyboard/focus, actual contrast, reduced motion, play/pause/replay, all demo interactions and data integrity. Do not claim accessibility conformance from CSS alone. |

## Suggested implementation order
1. Agree contact route and font sourcing/rights; establish repeatable visual baseline and browser verification. No publication or outreach.
2. Centralize brand/functional tokens and remediate verified contrast failures.
3. Refine geometry in scoped component groups with regression review.
4. Update artifact treatment in editorial demonstrations; preserve approved story/data. Review against existing version before acceptance.
5. Validate behavior, responsiveness, keyboard, reduced motion and actual lead path. Keep a change log and seek approval before any production deployment.

The current design standards in Git are complete. PDF, full ZIP and standalone HTML review specimens remain in the owner's private deliverables; they are not website production code. This audit contains no real employer data.

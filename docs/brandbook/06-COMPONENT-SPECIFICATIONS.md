# Nervoire — Component specifications and usage reference
Version 1.0 review | Stage 06 consolidation | Not deployed. Approved Stages 01–05 and reviewed Stage 06 creative direction govern; technical token names, derived slate, elevation and timing are reference defaults. See Stage 06D for implementation verification.

## Architecture
Use `design-tokens.json`: primitive → semantic → component. Never use the former success green #2F6249. #37596A is the accessible derived slate reference for small text; use Ink if a combination does not pass contrast. Tints #E1EBE5 and #F3E4DF are supporting functional surfaces. No arbitrary palette additions. Token references use {path.to.token}; resolve to platform values at implementation, not as raw CSS. Range values are responsive recommendations, not fixed values. Keep brand and application-specific layers separate.

## Required states and acceptance
| Component | Specification | Required behavior |
|---|---|---|
| Primary buttons | Ink/Porcelain; radius 4; Satoshi 500–700, 14–16; padding 8–16 | Rest, hover, pressed, visible keyboard focus, disabled, loading. Clear verb; one dominant action per task. Confirm or support undo for consequential actions. |
| Secondary buttons | Porcelain/Ink, Slate border | Same interaction states; no fake affordance. |
| Emphasis buttons | Terracotta/Ink, Ink essential border | Use only for a meaningful focal action, not as status. |
| Destructive buttons | Risk/white | Explain consequence, confirm or offer undo as appropriate. |
| Input/select/text area | Satoshi, durable label, accessible boundary and 4px radius | Empty, filled, focused, invalid with explanation, disabled, read-only; error associated with field. |
| Status | Success/risk foreground with supporting tint or neutral Ink/Glacier; icon and text | Never color alone. Precise labels: completed vs in progress vs provisional vs needs review. |
| Table | Scope headers; left-align labels, right-align comparable numbers, tabular figures where supported | Visible units, currency, scope and status; preserve critical fields on responsive layout; avoid fake controls. |
| Panel/card | 0–2px radius, 16–24px padding | Group related data, not decorative nested boxes. Main surfaces square (0px); depth only if meaningful. |
| Navigation | Clear current state, predictable placement | Keyboard and touch; active state not color alone. |
| Dialog/drawer | Hierarchy, concise decision and recoverable action | Accessible name, focus management, keyboard escape where appropriate, return focus. |
| Alert/notification | Specific issue, implication and next action | Severity label, accessible announcement for relevant live updates, no invented status. |
| Tabs/disclosure | Meaningful label and state | Keyboard navigation, expanded/current state announced, reveal real detail rather than duplicate copy. |
| Chart/metric | Actual data, meaningful units and scope, comparable axes | Distinguish actual, estimate and scenario; never rely solely on hue or interpolate factual values. |
| Loading/empty/error | Clear status and next step | Avoid fake data. Retry, recover or contact support when appropriate. |

## Functional behavior
Intelligence with transparency: present evidence, explain meaningful reasons, distinguish certainty, retain required human decisions and trace actions. Synthetic demos stay separate from production; no real transactions or employer assets. Animate presentation not facts. No auto-approving contract exceptions; canonical demo state remains intact. Prefer reduced motion and meaningful non-disruptive transitions.

## Acceptance tests before implementation sign-off
- Resolve references and validate actual pairs against WCAG AA; ordinary text 4.5:1, large/essential nontext 3:1 as applicable. Color is not sole cue. Prefer 44×44 CSS px touch targets; WCAG AA 24×24 with exceptions.
- Test keyboard, focus, accessible names, reduced motion, responsive readability at 360/390/430px and desktop/tablet, zoom, loading/error/empty states.
- Verify the loaded font faces, weights, line wrapping and table figures in actual browser.
- Verify data state, units, chronology, qualifications and authorization. Separate demo and real actions.
- Existing site is NOT modified by these specifications. Portal and BI old success values and local semantic styles remain migration tasks. Reconcile with latest source and protect frozen content before authorized changes.

## Existing logo assets and usage
Use original master assets, not reconstructed graphics. See repository [full lockup](../../src/assets/nervoire-full.svg), [compact lockup](../../src/assets/nervoire-header.svg), [favicon](../../public/favicon.svg), and existing favicon PNGs, Apple icon and OG image under public/. Raster export package includes unmodified vector masters plus derived transparent PNGs for convenience. No font binaries redistributed. Obtain fonts from Fontshare and verify use/licensing before embedding or self-hosting.


## Approved geometry
**Approved geometry (2026-12-17): Sharp in structure. Softened in interaction.** Structural surfaces, navigation and product shells: 0 px; information panels: 0–2 px; buttons and inputs: 4 px; dropdowns, dialogs and popovers: 4–6 px. Use 2 px for compact rectangular status labels; circles only for functional signals, status dots and avatars. Prefer spacing, alignment and dividers to nested cards. Do not use pill controls by default. Accessibility and task needs take precedence.


See [Stage 06B artifacts](06B-BUSINESS-ARTIFACTS.md), [Stage 06C motion](06C-MOTION-REVIEW.md) and [Stage 06D QA](06D-QUALITY-ASSURANCE.md).

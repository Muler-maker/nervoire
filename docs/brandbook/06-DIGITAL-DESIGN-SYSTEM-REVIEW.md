# Nervoire Digital Design System
Version 1.0 — Owner-approved official reference, 2026-12-17
Companion to the approved brand foundations and visual identity (Stages 01–05). Existing website, logo and public social channels are not modified. This document extends the Stage 06 component specifications; reference values and choices reflect the reviewed direction; validate application-specific details before separately authorized implementation.

## 1. Design languages
**Modern Architectural Editorial:** marketing, website storytelling, capability presentations. Expressive typography, generous space, restrained motion and tangible business evidence.
**Functional Architectural:** operational products. Task-centered typography, accurate data, predictable controls, accessible semantics and minimal motion.
One identity, two modes. Client software may adopt client branding while retaining Nervoire's logic and usability principles.

## 2. Foundations
| Role | Value | Usage |
|---|---|---|
| Ink | #172C3A | Main text, primary controls, key headings |
| Porcelain | #F7F6F2 | Editorial ground, functional surfaces |
| Slate | #527D91 | Lines, relationships, secondary graphics; not ordinary text on Porcelain |
| Glacier | #DCE8EC | Grouping, neutral surfaces; not a sole essential boundary |
| Terracotta | #DE8067 | Intentional focus, action and emphasis; dark text and visible boundary |
| Risk | #A2412A | Actual exceptions and destructive actions; use words/icon too |
| Success | #3B6257 | Verified positive states; replaces old #2F6249 |
| Derived slate text | #37596A | Proposed ordinary secondary text with accessible contrast |
| Risk tint | #F3E4DF | Supporting semantic surface |
| Success tint | #E1EBE5 | Supporting semantic surface |
| White | #FFFFFF | Optional product canvas, printable documents |

Use existing design-tokens.json, primitive → semantic → component. Do not confuse graphic emphasis with warning/error. A status needs text, not hue alone. Validate every actual foreground/background, focus indicator and boundary. Ink/Porcelain 13.32:1, Ink/Terracotta 5.07:1, Risk/Porcelain 5.84:1, Success/Porcelain 6.32:1. Slate/Porcelain 4.13:1 fails ordinary text; Terracotta/Porcelain 2.63:1 fails text and essential standalone non-text cue.

### Typography
Existing approved typefaces: Clash Display Medium 500; Satoshi 400, 500, 700. Keep official Fontshare files and verify license and production loading. Font fallback is a controlled fallback, not visual approval.
| Role | Desktop | Mobile | Line height | Weight |
|---|---|---|---|---|
| Editorial hero | 56–76 px | 40–48 px | 1.10–1.15 | Clash 500 |
| Section title | 40–56 px | 32–40 px | 1.10–1.15 | Clash 500 |
| Editorial subsection | 24–40 px | 24–32 px | 1.15–1.25 | Clash 500 |
| Editorial body | 18 px | 16–18 px | 1.55 | Satoshi 400 |
| Product page title | 28–32 px | 24–28 px | 1.2–1.3 | Satoshi 700 |
| Product heading | 18–22 px | 18–20 px | 1.3 | Satoshi 700 |
| Product body | 14–16 px | 16 px | 1.45–1.6 | Satoshi 400 |
| Control | 14–16 px | 16 px | 1.25–1.45 | Satoshi 500/700 |
| Table / metadata | 13–14 / 12–14 px | 14–16 px | 1.45 | Satoshi 400/500 |
Tracking for display about -0.025em; do not tighten UI text globally. Align comparable numbers right and use tabular figures where available. Wrap actual text rather than hiding critical information.

### Spacing, radius and elevation
4 px foundation: 4, 8, 12, 16, 24, 32, 40, 48, 64. Suggested editorial section spacing 64–112 desktop and 48–64 mobile; adapt to actual content. Product panel 16–24, related fields 16, groups 24–32. **Approved geometry (2026-12-17): Sharp in structure. Softened in interaction.** Structural surfaces, navigation and product shells: 0 px; information panels: 0–2 px; buttons and inputs: 4 px; dropdowns, dialogs and popovers: 4–6 px. Use 2 px for compact rectangular status labels; circles only for functional signals, status dots and avatars. Prefer spacing, alignment and dividers to nested cards. Do not use pill controls by default. Accessibility and task needs take precedence. Default flat; optional subtle control shadow 0 1px 2px rgba(23,44,58,.12); overlay 0 8px 20px rgba(23,44,58,.14); avoid dramatic floating cards. Do not apply elevation to decoration.

### Layout
Editorial: content-driven responsive grid, generous gutters, one clear focal point. Product: group by task, compact but readable information, avoid unnecessary containers. Suggested breakpoints are 600 px (stack layout) and 900 px (two columns when content permits), not mandatory device labels. Check 360/390/430 px through tablet and desktop, 200% zoom, long labels and large data values. Tables may scroll in their own clearly labeled region, never silently remove critical columns.

## 3. Component system
All controls use native semantic elements where feasible; labels, accessible names and keyboard focus are required. Standard button 44 px min height as preferred touch target, 12–16 px inline padding, radius 4, Satoshi medium/bold 14–16. Compact 32–36 px only where context/spacing supports WCAG 2.2 AA minimum target size. Keep primary action count low.
| Type | Rest | Hover / press | Focus / disabled |
|---|---|---|---|
| Primary | Ink background, Porcelain text | slight luminance change; pressed subtle inset | 2 px Ink outline + 2 px offset; disabled native |
| Secondary | Porcelain, Slate border, Ink text | Glacier fill, Ink border | same focus; disabled native |
| Emphasis | Terracotta, Ink text and essential boundary | modest darkening while retaining contrast | same focus; not a status |
| Destructive | Risk, white text | slight darkening; confirm or undo | same focus; never default primary |
| Text/link | Derived Slate; underline on hover/focus | no layout shift | accessible name and focus; distinguish navigation from action |
Loading: retain button width and label context, indicate busy, prevent duplicate action and provide eventual confirmation or recovery. Avoid hover animations on noninteractive content.
Fields: 44 px preferred height, 4 px radius, durable label, 12 px internal padding, Slate boundary; help text and error message associated by ID. Invalid state shows Risk text plus message, not just red border. Disabled native; readonly explicit; no placeholder-as-label. Never fake write success.
Cards: 0–2 px radius, 16–24 padding; group real information. Navigation: current item text/icon and visible active state; keyboard/tab order. Tabs: only for peer views; ARIA tab pattern with arrow/Home/End keys when tabs are used. Disclosures: native details/summary or aria-expanded with associated region.
Tables: semantic header scope, numeric right alignment and explicit units, readable row height (~44 px standard), no meaningless rows. Sorting only where implemented; preserve keyboard access and status semantics. Filters/search need clear reset and result count where appropriate.
Dialog: accessible title/description, modal focus containment, return focus, Escape and explicit cancel; destructive specific action. Notifications: inline status for local feedback; polite live announcement for ordinary updates; assertive only for urgent blocking issues. Avoid vanishing critical error. Toast is not sole record of consequential changes.
Status: positive, neutral, provisional, in progress, risk; precise words + icon. Success does not mean confirmed delivery if only provisional.
Icons: a consistent outline family (e.g. Lucide), 16 px compact, 20 px standard, 24 px prominent, consistent ~1.75–2 px stroke; icon-only controls must have accessible label and adequate target. No custom decorative icons for routine tasks. Distinguish status icons from brand signature mark. Check chosen library license.

## 4. Motion system
Motion personality: calm, precise, directional, meaningful. It must explain a relationship, communicate a state or provide feedback. Never move content merely to look futuristic. Respect reduced motion and keyboard interactions.
| Recipe | Reference duration | Reference easing | Purpose |
|---|---:|---|---|
| Hover/focus color | 120 ms | ease-out | feedback without movement |
| Press/release | 100–150 ms | ease-out | tactile response; no bounce |
| Toggle/state | 180 ms | cubic-bezier(.2,.7,.2,1) | perceptible but immediate change |
| Disclosure | 220 ms | cubic-bezier(.2,.7,.2,1) | reveal supporting detail, preserve position |
| Dialog/drawer | 240 ms entry / 180 ms exit | cubic-bezier(.2,.7,.2,1) | orientation and focus management |
| Website reveal | 350–450 ms | cubic-bezier(.2,.7,.2,1) | purposeful entrance, max 8–12 px travel |
| Website signal flow | 800–1200 ms per meaningful beat | ease-in-out | show information moving between real sources |
| Editorial transformation | ~0.8–1.2 s | contextual | show two coherent states, not fake intermediate facts |
Default product transitions 150 ms; limit animation to opacity/transform where practical; no animated width/height causing content jumps unless needed for a carefully designed disclosure. No scroll-jacking, gratuitous parallax, spring/bounce, blinking or perpetual attention cues. Editorial motion plays once or is user-initiated; long moving demonstrations require applicable pause/control. Reduced motion: show the meaningful final state immediately, omit nonessential transitions, keep interaction feedback and completion clear. Never map progress to invented factual quantities or hide unresolved exceptions. Existing approved hero and demonstrations are protected; apply these guidelines to future work or authorized refinements only.

## 5. Product patterns and quality
- Information hierarchy: immediate understanding → supporting context → detailed evidence. Do not hide blocking decisions.
- Use canonical synthetic business records and coherent states; distinguish historical/estimate/hypothetical and provisional/confirmed. Do not send real transactions from demos.
- Human decisions: surface reason, source and next step; uncertainty remains explicit. Do not auto-approve agreement exceptions.
- Empty, loading, error, no-results, success and partial completion all need distinct, useful states.
- Accessible normal text 4.5:1; qualifying large text and required nontext boundary 3:1. WCAG AA target 24×24 CSS px subject to exceptions; design preference 44×44. Test keyboard, focus visibility, reduced motion, zoom, screen-reader semantics and actual color pairs.
- Production verification: exact fonts/weights; 360/390/430 mobile, tablet/desktop; deterministic records; old green migration only if separately authorized. Do not imply compliance until tested.

## 6. Governance and approval
Keep approved brandbook authoritative; this is a consolidated detailed companion, not a code deployment. Examples use only illustrative synthetic data and cannot change actual orders. Technical default decisions newly proposed here: explicit typography breakpoints, button sizing, interaction recipes, icon size family, spacing/dimensions and motion recipes. Validate with actual browser and user tasks before implementation. Tokens now include approved geometry, artifact palette and reference motion ranges; see Stage 06D for remaining verification. Do not rewrite the approved website or public social presence.


## Artifact and motion extensions
The [approved business artifact design language](06B-BUSINESS-ARTIFACTS.md) adds a scoped third palette for source recognition, not brand or status. [Stage 06C motion review](06C-MOTION-REVIEW.md) develops the motion chapter and is approved in direction; Stage 06D verification pending. The approved website remains unchanged.


[Stage 06D QA record](06D-QUALITY-ASSURANCE.md) documents the final consolidation and unresolved verification gates.

Final owner approval recorded 2026-12-17. Implementation validation and production authorization remain separate.

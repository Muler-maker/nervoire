# Nervoire — Visual clarity and visitor engagement (UX refinement, round 2)

Status: approved direction for Claude to implement, 2026-12-17.
Scope: targeted refinement of the existing hero film and Transformations 01–04. This is not a redesign.
Read alongside `docs/implementation/WEBSITE_UX_REFINEMENT.md` and `docs/implementation/TRANSFORMATION_04.md`. This brief supersedes prior instructions only in the specific presentation changes listed here.

## 1. Why this round is necessary

Review of the first UX refinement confirmed improved chapter separation, shorter editorial copy, responsive layout and functional demonstrations. Subsequent visitor feedback:
- The visuals still contain too much text to understand immediately.
- The hero film's chapter text and progression bar should precede the film, not follow it.
- A distracting edge fade/blur obscures part of the hero film's product interface (visible at the right edge in the supplied screenshot; inspect both edges).

The outstanding portal engagement cue and mobile profitability experience also need correction.

The objective is not simply fewer words. It is immediate comprehension of a meaningful business outcome, with authentic product depth available when the visitor chooses to explore.

Permanent strategic compass:
- Value proposition: From business challenges to working digital solutions.
- Differentiation: Business understanding, product thinking, solution architecture and hands-on implementation.
- Audience: Established B2B businesses whose operational complexity has outgrown their digital capabilities.
- Creative principle: Rich in business logic. Simple in visual presentation. Consistent in narrative.

## 2. Scope and regression protection

Pull the latest main and inspect the actual implementation before editing. Read the prior refinement brief and current canonical files in `docs/business-universe/` (BUSINESS_PROFILE.md, MASTER_DATA.json, BUSINESS_RULES.md, STORY_TIMELINE.md, DEMO_GUIDELINES.md where present). Inspect both desktop and mobile baseline.

Keep the established Porcelain background, Ink Navy, Slate Blue, Terracotta accents, brand identity, typography, logo, architectural chapter dividers and current editorial hierarchy. Do not add alternating chapter backgrounds, arbitrary color highlights, marketing paragraphs, feature lists or decorative badges.

Preserve the approved hero headline, supporting copy, CTAs, five-scene story and four transformation headlines/copy as currently implemented. The hero's presentation is explicitly reopened for this round (including its scene art, chapter caption placement and film crop); its narrative and architecture remain protected. Keep existing application stack and dependencies. No new demo, backend, external portal, real transactions, real customer information or invented business results.

Use existing synthetic Meridian Medical data, terms, status and chronology. Never present Meridian Medical as a real Nervoire client. All estimated, historical, hypothetical and synthetic-data qualifications must remain legible and adjacent to the relevant evidence. Do not rewrite master data merely to simplify presentation. Flag genuine discrepancies.

## 3. Shared design rules: comprehension before detail

For each visual define the ONE thing a nontechnical visitor needs to understand immediately. Establish three levels:
1. First glance: a focal visual and its business outcome, understandable without reading miniature documents or table rows.
2. Interaction: one obvious meaningful action where applicable, with an immediate visible response.
3. Exploration: full business detail in context, a secondary screen or a purposeful disclosure when it adds value.

Use grouping, stronger typography, negative space, meaningful status icons, short labels, comparative numbers and simple visual movement to communicate relationships. Eliminate repeated headings, unimportant timestamps, unrelated metrics, repetitive captions and data labels that do not contribute to the primary message. Reduce initially displayed information rather than shrinking text, relying on hover, making it faint, or cutting off panels. Do not replace authentic products with generic illustrations, oversized marketing slogans or decorative diagrams. Preserve genuine functioning controls and accessible touch/keyboard behavior. Use one dominant accent or motion cue at a time.

A five-second read is a design target, not a performance claim. As a review heuristic, show the initial state without explanation and ask what business problem the product solves and what can be done next. Record any feedback actually obtained; do not claim user validation without testing.

## 4. Hero film — priority

Likely implementation locations: `src/components/hero/ScatteredToStructured.tsx`, `Hero.css`, and `film/` scene modules, CSS and runtime. Inspect the latest files; the film is a rendered animation, not a video asset.

### 4.1 Move the narrative and controls above the film

Place the existing chapter identifier, current narrative sentence and five-segment progression bar with play/pause and replay controls immediately ABOVE the animated view, within the hero visual column. Keep the current stage label and narrative wording. Arrange as a compact coherent reading unit:
- Chapter label (e.g., 05 — CLARITY).
- One narrative sentence.
- Progress segments plus existing playback controls.
- Animation itself.

Maintain a stable reserved caption height at each breakpoint, even as chapter names and sentences change. Avoid hero height jumps and avoid excessive space. Adjust the figure/figcaption structure semantically (first child caption is valid). Review index padding, margin and background pseudo-element for its new placement; it must not overlay the film. Preserve progress timing, current segment accent, usable chapter seek buttons, play/pause, replay, focus states, accessible labels, reduced-motion poster, viewport pause and stop-on-settled-Clarity behavior. Maintain the hero headline and CTA layout on desktop; stack appropriately on mobile. Keep film-grid alignment derived from actual view geometry.

### 4.2 Eliminate edge fade on product content

The reviewed `.sts-view` in Hero.css has horizontal and vertical CSS gradient masks (including -webkit-mask-image). Remove masking from the animation content layer so it renders with sharp, fully opaque panel edges. Inspect related masks, shadows, overlays, crop and mobile camera framing rather than merely swapping one gradient for another. Background grid transitions may remain subtle on an independent background-only layer, but must not occlude content. Preserve deliberate clipping of off-stage animated objects only where narratively necessary; no settled panels, text, badges or controls partially cut off. Check left/right/top/bottom at all five stages and transition endpoints, especially the final exception panel. Do not leave a hard rectangular background seam; maintain the existing coherent hero background.

### 4.3 Reduce text and competing focal points in all five scenes

Retain the established five-stage sequence, identities, facts, transitions and causal relationships. Recompose the film's actual visual content, not just its captions.

- Complexity: unmistakable fragmented email, inventory, delivery plan, chat and agreement. Keep the essential Westbrook request (MD-2048, 40 infusion pumps, requested Friday, new wing); reduce lengthy source text and irrelevant rows. The impression of complexity should come from fragmentation, not illegibility.
- Understanding: focus on the request becoming a structured order/change. Visually emphasize only the fields needed to understand the change. Avoid a second full reading task.
- Integration: emphasize connections and information converging into one meaningful record, with compact source names and the essential information contribution. Reduce repetitive labels and nonessential records.
- Intelligence: make completed routine actions recognizable (stock reserved, delivery rescheduled provisionally, logistics notified) and isolate the site approval exception. Keep accurate status; never imply site approval, dispatch or delivery occurred.
- Clarity: the final view must immediately communicate routine work handled and one human decision outstanding. Keep a recognizable operations product, not a generic illustration. Subordinate or remove from this film view the four unrelated dashboard KPIs, unrelated orders, priority-task/activity lists, timestamps and secondary labels when competing with the exception. Lead with compact completed-work signals and a clearly dominant Westbrook / MD-2048 exception: new wing is not an approved delivery site. Keep the film's fictional nature clear. If a depicted review affordance remains in the film art, it must be understood as illustrative, not a real or playable approval button; prefer a plain 'Approval needed' status over fake clickable UI.

Preserve believable context but do not require reading small text to follow the story. Re-evaluate mobile camera keyframes and scene-specific composition after simplifying artwork; do not just scale a large dashboard down. Avoid introducing new facts or claims of quantified savings.

## 5. Four transformations — specific refinements

### 01 — Operational efficiency

One message: routine coordination handled; human judgment reserved for the exception.
Retain the functional Manual work / Intelligent workflow comparison and existing narrative. In manual state, make the email and its essential request the anchor. Visually communicate the scattered source types through distinct compact cards, preserving only facts needed to understand the task; secondary contract clauses, unrelated rows, and chat/timestamp repetitions can be omitted from the initial view or disclosed if useful. Raw sources must not show system-generated insights from the intelligent state. In intelligent state, show the three completed tasks and one meaningful decision as dominant; maintain inventory and delivery status accuracy, approval exception and visible switch. No fake approval action. The manual and intelligent views must remain clearly different at a glance.

### 02 — Connected business systems

One message: separate systems combine into a product tailored to the business.
Retain ERP, CRM, Agreements → Operations Workspace convergence and the compact Northgate MD-1187 example. Let the flow and resulting record tell the story. Show each source's contribution once, use short labels rather than explanatory prose. The additional desktop open-order list currently competes with the Northgate summary; move it into the existing secondary detail disclosure (as on mobile) or make it clearly subordinate to the single focused order. Preserve functional details expansion and all relevant order/price/discount/preference records. Keep €3,888 net excl. VAT and accurate status. No duplicate business records.

### 03 — Digital customer experience

One message: the customer can obtain information and take action independently.
Keep the initial Overview, upcoming delivery status and planned day, preferred morning window explicitly a preference, View order action and three concise quick actions. Reduce repeated commercial terms and descriptive text wherever legitimate; preserve needed agreement context and the five working screens, order submission simulations, documents, requests, reset and privacy. Keep the existing concise invitation rather than adding an external 'Explore' CTA.

Outstanding engagement fix: the approved Terracotta pulse belongs on the active Overview navigation item, not View order or an external decorative dot. Trigger only when the portal/nav becomes meaningfully visible; three subtle finite pulses, then settle. Stop immediately on meaningful visitor interaction. Do not restart when switching tabs, scrolling back, resizing, or resetting the demo within the current page visit. For reduced motion use a stable accent without animation. Preserve standard active/focus styling, touch target and navigation legibility. Overview starts selected; the pulse communicates where navigation is, not a requirement to click the already-active tab or an artificial extra start step. Other tabs and actions remain visibly interactive. Ensure external invitation dot is static; no competing indefinite pulse.

### 04 — Business intelligence

One message: higher order value can coexist with lower estimated gross profit; changing one cost assumption reveals a possible response.
Replace the inner headline 'More sales. Less profit.' with 'Higher order value. Lower estimated profit.' (use gross profit in metric labels). Preserve the existing section marketing headline and narrative. Keep +33% order line value, −20% estimated gross profit with comparison evidence; distinguish completed prior order from open current MD-1187 estimate. IS-120 line only, excl. VAT. Do not imply realized loss.

Mobile priority: the initial insight and actual interactive slider should be near each other, without an extended block of supporting information between them. Suggested semantic order at narrow widths: short comparison headline and essential qualification → compact order-value / gross-profit comparison → one short cause (higher direct procurement cost, agreed selling price unchanged) → slider invitation and actual slider plus immediately adjacent projected gross profit and benchmark feedback → any genuinely useful secondary evidence/source detail. On desktop preserve the side-by-side evidence and decision composition where it works. Remove duplicated descriptive/status text and simplify cards. Consider accessible optional disclosure for nonessential explanatory detail. Do not hide necessary qualifications or decrease type size. Aim to make the first view of the demo establish the problem and surface the invitation/control with substantially less scrolling than the previous mobile layout, rather than demand all content fit a fixed viewport.

Preserve the full approved simulator: hypothetical next order of 80 packs at €40.50; adjustable estimated direct unit cost €25.50–€31.50 in €0.25 increments; default €31.50 gives €720 projected gross profit; previous €900 benchmark reached at €29.25; projected profit/margin update immediately; retain distinction between scenario and recorded historical/current estimated evidence. Keep instruction next to real slider, finite Terracotta thumb cue, keyboard and touch operation, reset and accurate feedback. Do not reveal €29.25 upfront or add a redundant test-scenario button. Follow TRANSFORMATION_04.md for exact computation and canonical facts.

## 6. Verification and completion

First capture current baseline, then implement in small coherent steps. Run production build (TypeScript + Vite) and check console/runtime errors. Render review at desktop (1440, 1024), tablet (768), mobile (430, 390, 360 CSS px); test normal/reduced motion. Inspect complete page rhythm and individual demo states. Verify:
- Film narrative/controls above animation, no layout shift as captions change; all five chapters readable, play/pause/seek/replay functional; no blur, clipped settled product panel or grid discontinuity.
- First-glance visual takeaway obvious in each experience, without relying on tiny text; actual amount of initially visible text reduced rather than merely relocated or made visually faint. No new competing motion, filler headings, false metrics or redundant controls.
- T01 comparison both states; T02 open/close details; T03 navigation, document previews, simulated orders/requests, reset, finite Overview pulse and reduced motion; T04 default, keyboard/touch range, benchmark and reset; no unexpected scroll jumps or page-level horizontal overflow.
- Check exact brand fonts availability; if fallback fonts are used, state that clearly. No dependency additions just to address this.
- Compare before/after screenshots at matching viewports, including film final state, portal Overview and T04 mobile prior to interaction. Provide a short recording or sequence of representative hero frames if available. Report changes in initial information density and T04 mobile proximity of insight to slider, based on actual rendering.
- Preserve canonical data and unrelated sections; verify no regression to values, narrative, approved marketing copy or chapter separation.

Deliver: changed file list, concise design rationale, desktop/mobile screenshots or preview, tests actually executed and results, any deviations/limitations and unresolved items. Commit implementation separately. Do not claim deployment, measured improvements or real-user testing unless performed. Stop after this refinement; do not introduce new website sections or reopen the brand.

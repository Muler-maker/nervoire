# Nervoire — Final visual refinement plan
**Date:** 17 December 2026  
**Status:** Implementation brief for final refinement; visual sign-off pending  
**Scope:** Existing hero and Transformations 01–04  
**Baseline:** Visual review package of commit `e9b166b` (real Clash Display and Satoshi fonts). Pull latest main and inspect for subsequent changes before editing.

## 1. Purpose

Complete one tightly scoped refinement cycle, then prepare the existing sections for design freeze. Improve immediate comprehension, interaction discoverability, visual polish and mobile usability. Do not redesign the website.

Our permanent strategic questions remain:
- What is our value proposition? From business challenges to working digital solutions.
- Why Nervoire? Business understanding, product thinking, solution architecture and hands-on implementation.
- Who is our audience? Established B2B businesses whose operational complexity has outgrown their digital capabilities.

The intended encounter is:
- **1 second:** recognize the business benefit.
- **5 seconds:** recognize the concept and the primary interaction.
- **30 seconds:** discover meaningful business logic through exploration.

These are design goals, not measured usability results. Depth remains available on demand rather than dominating the first impression.

## 2. Read before implementation

Review the current repository's approved brandbook and digital design system, team charter, business-universe files, existing code and font guide. Preserve canonical records and current approved functionality. Where this brief specifies a refinement, it takes precedence over an older implementation detail; do not revise foundational brand standards without approval.

### Protected elements

- Approved website copy, wordmark, logo, brand identity, layouts and narrative structure.
- Five hero stages: Complexity, Understanding, Integration, Intelligence, Clarity.
- Four transformations and their distinct visitor experiences.
- Real Clash Display Medium and Satoshi Regular, Medium, Bold. Preserve the existing compliant font-loading setup; do not commit font binaries to the public repo.
- Palette: Ink #172C3A, Porcelain #F7F6F2, Slate #527D91, Glacier #DCE8EC, Terracotta #DE8067. Respect approved secondary text, success and risk tokens and their semantic roles. Do not introduce a new hue.
- Porcelain page background and existing chapter separators (thin rules with terracotta endpoints).
- All synthetic data, financial calculations, fictional company/customer relationships, disclosure and order states.
- No new sections, contact form, dependencies, decorative illustrations or claims of measured business impact. No employer information.

## 3. Shared visual refinements

### Typography

Use the real brand fonts for every review and responsive test. Slightly reduce the tightness of small Clash Display display headings (especially those below approximately 32px, such as "A bigger order. Less estimated profit."). Begin with an optical adjustment from existing tracking toward -0.01em, then choose the smallest suitable change. Do not apply blanket tracking changes to all headlines or interface text.

At phone widths of approximately 390px and above, test a 40px hero headline. At 360px and similarly narrow widths, retain approximately 36px if needed to avoid a fifth line. Verify 360, 375, 390 and 430px with real fonts and appropriate wrapping; a continuous responsive rule is preferable to arbitrary abrupt jumps. Do not shrink other text to accommodate the heading.

### Hierarchy, spacing and depth

- Emphasize one focal business outcome and one primary action in each interactive demonstration.
- Secondary details should remain readable when deliberately explored, not become illegible through opacity or undersizing.
- Retain intentional editorial whitespace and asymmetric layout. Reduce gratuitous vertical gaps on mobile only, especially within product surfaces; never reduce hit targets or truncate necessary content.
- Maintain the brandbook's structural geometry and functional corner-radius rules. Preserve subtle layering for actual document stacks, interactive controls and overlays; avoid ubiquitous floating card shadows.
- Terracotta identifies attention or actual interaction, not all clickable elements. Risk/success indicators retain approved semantic colors.
- No new marketing paragraphs, duplicate captions, ornamental labels, filler panels, gradients across surfaces or persistent decorative pulses.

## 4. Hero — travelling-signal progression (required prototype)

The current segmented indicator is a functional baseline. Prototype a continuous, narrow progress line with a small moving terracotta endpoint, conceptually related to the outgoing signal in the Nervoire logo.

This is an approved design direction for preview, **not an automatically approved replacement**. Keep the change reversible and retain the current indicator until the comparison is signed off.

### Visual treatment

- Use a quiet Glacier track and a restrained Slate completed portion, approximately 2px high at desktop scale.
- Use a small, clearly defined Terracotta dot (approximately 6–8px diameter, optically adjusted for the component).
- Optionally use a very short terracotta trail fading into the completed portion to suggest movement. No literal flame, particle effects, halo, glow, bouncing or looping pulse. If the trail looks decorative or impairs clarity, omit it.
- Keep the active stage label visible, including its number and chapter name. Stages must remain distinct even though progress is continuous.
- Preserve the caption and playback controls above the animation. Keep spacing and text alignment stable as captions change; do not reintroduce edge fades or clipping.
- Improve playback control discoverability and readable focus/hover states while keeping it compact. Preserve any existing playback, restart and stage-navigation behavior; if the old segments are interactive, do not remove that capability merely to change the aesthetic. Consider subtle stage markers or equally accessible controls if needed.

### Motion and interaction contract

- Derive progress from the same playback timeline that drives the five animation stages. Respect actual stage duration, including transitions; do not invent equal durations or run a separate decorative timer.
- Start at 0, progress continuously, and stop at 100% in Clarity. Pause precisely when playback pauses, resume without jumping, and reset to the beginning when restarting.
- If existing navigation permits seeking, update the film, caption, active stage and line consistently; the redesign must not imply seeking if it is not supported.
- Preserve existing viewport/playback policy and reduced-motion behavior. Under reduced motion, do not add continuous ornamental motion; display the appropriate stable state and usable controls.
- No layout shift, new dependencies, extra playback loops or recurring cue animations.
- Preserve keyboard operation and meaningful accessible names; announce discrete stage changes appropriately rather than every progress frame.

### Review deliverable

Provide the original segmented design and the proposed signal design in equivalent screenshots and a short motion capture, including start, middle, pause/resume, completion and restart. Include mobile view. Recommend the better treatment based on clarity, identity and restraint. No permanent replacement until Dan approves the motion preview.

## 5. Transformation 01 — Operational efficiency

**Primary action:** switch between Manual work and Intelligent workflow.  
**First impression:** one customer request creates multiple manual tasks; intelligent orchestration leaves one human decision.

- Retain the existing two states, synthetic record details and functional switch.
- Give the existing captions "One request. Multiple manual tasks." and "One request. One decision to make." slightly stronger visual hierarchy.
- Make the source email and decision requiring review the respective primary visual focal points. Subordinate secondary document detail through spacing, ordering and hierarchy rather than hiding essential information.
- Preserve the finite, restrained interaction cue and stop it on first interaction.
- On mobile, maintain legible individual documents and a clear before/after experience. Do not convert the demonstration into a static graphic.
- Preserve Westbrook MD-2048, stock, route, approval and exception logic exactly. Do not present provisional delivery as confirmed or the exception as automatically approved.

### Document-edge precision (additional visual review finding)

The supplied T01 manual-work screenshot shows visible stair-stepping along the thin, dark source-identifying rules at the top of Stock/Excel, Route Planning and SA-17.PDF. This undermines the intended precise architectural finish. The cause is not established from the screenshot alone.

- Inspect settled document transforms, rotation/skew, fractional scaling and positioning, border rendering and device-pixel alignment. Fix the actual cause rather than applying blur, a fade or a thicker decorative border to conceal it.
- In the settled T01 manual-work composition, render these document top rules straight, horizontal, continuous and consistently sharp; prefer axis-aligned resting documents and stable CSS borders or equivalent pixel-conscious rendering. Preserve the appealing document arrangement, slight depth, semantic source colors and content. Preserve intentional temporary movement or tilted artifacts in the hero film where it serves the complexity narrative.
- Check the other source-document rules for the same defect. Inspect native-size captures at representative device pixel ratios (including 1x and 2x), desktop and mobile, at normal zoom and 200% zoom, including transition endpoints. No visible staircase artifacts, broken rules or unintended clipping at the settled state. Include a close-up before/after capture of the three affected T01 headers.

## 6. Transformation 02 — Connected business systems

**Primary action:** expand Order details.  
**First impression:** three existing systems feed a single tailored operations workspace.

- Preserve the left/right composition, recognizable source-system blocks, converging connectors, and three-source narrative.
- Improve the existing Order details control's discoverability by adjusting hierarchy, contrast, spacing or chevron treatment. Use approved secondary-control styling; avoid adding a competing orange CTA or an extra explanatory sentence.
- Keep initial state compact; full commercial detail becomes available on expansion.
- Keep the Northgate order, contract and item values unchanged, including the preferred morning delivery window (not a confirmed appointment).
- Verify expanded and collapsed states at all widths. Keep source-to-result relationship clear on mobile.

## 7. Transformation 03 — Digital customer experience

**Primary action:** View order from the initial Overview.  
**First impression:** customers can independently access relevant order information, documents and services.

- Preserve the invitation "Step into your customer's shoes." and existing Overview as entry state.
- Keep View order as the primary terracotta action; preserve actual navigation and finite focus cue.
- Improve mobile vertical efficiency through modest spacing/grouping adjustments. Do not remove meaningful quick actions, compress navigation to unreadable labels or turn the portal into a horizontally scaled desktop image.
- Keep other actions secondary. Do not add a non-functional orange button or duplicate portal CTA.
- Retain all existing portal functionality: order details, orders list, new order, document previews, requests, demonstration reset and local simulated feedback.
- Preserve Elena Fischer, Northgate Clinic, MD-1187, SA-24, €3,888 net existing order and canonical commercial rules. No personal information collection or actual transaction; no other customers' records in the portal.

## 8. Transformation 04 — Business intelligence

**Primary action:** adjust procurement cost using the existing slider.  
**First impression:** a larger order can produce less estimated profit; a decision can improve the outcome.

- Keep the simplified composition; do not reintroduce dashboard boxes, numerous metrics or additional explanatory text.
- Improve the optical spacing of smaller display headlines, with the profit comparison remaining the focal point.
- Keep the existing invitation "Can you close the €180 profit gap?" immediately connected to the interactive area. Improve the affordance of the slider through a clearly recognizable terracotta handle, a very subtle tactile shadow or edge and visible focus treatment. No exaggerated 3D/gloss effect or perpetual attention cue.
- Keep semantic risk and success colors for the profit indicator, with text/marker feedback so meaning is not conveyed by color alone.
- Preserve the current default at €31.50 procurement cost and €720 projected gross profit, €29.25 threshold and €900 benchmark, and €25.50 maximum scenario yielding €1,200 on 80 packs. €40.50 agreed selling price remains unchanged. Use actual computed results, not decorative interpolation.
- Preserve the +33% quantity and -20% estimated gross-profit comparison, distinguishing previous historical profit, current open-order estimates and hypothetical next-order projections. Do not equate recovered gross profit with recovered margin; retain disclosure and available details.
- Verify touch, keyboard slider movement, endpoint values and reset; do not introduce more controls.

## 9. QA and acceptance

Before requesting final sign-off:

- Test desktop 1440/1024px, tablet approximately 768/820px, phones 430/390/375/360px and 200% zoom.
- Verify the actual brand fonts load (not fallback), all headings wrap safely, body/interface text remains readable, no unintended overflow, clipping or console errors.
- Test meaningful keyboard focus, control accessibility, touch targets, reduced motion, semantic feedback and text/background contrast.
- Rerun the complete hero and transformation interaction suite, including both T01 states, T02 expansion, all T03 navigation and simulated submissions, T04 range/threshold/reset, and finite cues.
- Verify Safari and Firefox and a physical phone where available. If unavailable, state explicitly what remains untested; do not claim comprehensive device certification.
- Confirm no approved marketing copy, canonical business facts, font assets policy or out-of-scope sections changed.
- Ensure main CTA/contact functionality remains a separate launch-readiness task; do not imply the website is ready to publish merely because this visual review passes.

### Evidence to submit

1. Before/after full-page captures at 1440px and 390px with actual fonts, plus a 360px mobile check.
2. Section-level views of each modified visual and meaningful interaction state.
3. Side-by-side hero indicator comparison and short playback recording as specified above.
4. Concise changed-files summary, decisions, deviations, test results and remaining issues.
5. Commit reference if changes are pushed under the user's normal repository workflow. No deployment or publication.

## 10. Sign-off

Dan reviews the proposed signal motion and the targeted section refinements, then decides whether to adopt them. The simulated Nervoire review team checks consistency against this brief and the approved brandbook. A small first-impression test with unfamiliar visitors is recommended; it is not assumed completed.

After acceptance, freeze the hero and transformations except for actual defects or validated usability issues. Continue the broader website/commercial roadmap in separate workstreams. Avoid repeated aesthetic redesign cycles without a clear business or usability rationale.

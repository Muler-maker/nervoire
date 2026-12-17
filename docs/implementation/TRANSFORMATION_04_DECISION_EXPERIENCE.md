# Transformation 04 — Simplified commercial intelligence decision experience

Status: approved visual/interaction direction, 2026-12-17. Implement as a targeted refinement of Transformation 04 only. References: docs/implementation/TRANSFORMATION_04.md, WEBSITE_UX_REFINEMENT.md, WEBSITE_VISUAL_CLARITY_ROUND_2.md. This brief supersedes their T04 presentation requirements where they conflict; it does not change business rules or canonical data.

## Objective and narrative
The existing dashboard-like visual overloads the visitor. One insight, one decision, one interaction. The visitor should understand the contradiction at a glance, recognize its cause and voluntarily test a response. The product is a tailored decision-support experience, not a generic calculator or an elaborate financial dashboard.
- Value proposition: From business challenges to working digital solutions.
- Differentiation: Business understanding, product thinking, solution architecture and hands-on implementation.
- Audience: Established B2B businesses whose operational complexity has outgrown their digital capabilities.
T02 showed Northgate's MD-1187 in a connected operations workspace. T03 showed the same relationship from the customer's perspective. T04 reveals the underlying commercial risk from management's perspective. The order is operationally on track, but its estimated gross profit is falling; no realized current loss is claimed.

## Approved composition
One unified rectangular product surface with existing restrained radius/shadow. No grid of nested cards, KPI containers, duplicated graphs, multiple badges, long recommendation boxes, or separate decorative calls to action. Dark Ink Navy product header, Porcelain insight area, subtly Glacier-tinted decision area separated by a fine vertical rule on desktop and horizontal rule on mobile. Use actual brand fonts/shared tokens. Preserve the existing external section title, supporting copy, chapter divider and surrounding website composition. Do not redesign any other transformation.

Header: small Terracotta "COMMERCIAL INTELLIGENCE", clear "Northgate Clinic", right-aligned compact "MD-1187 · IS-120 Infusion sets". Wrap naturally on narrow screens.

Desktop: two open complementary columns, approximately equal width. Mobile: insight then decision, compact vertical layout with no unnecessary scrolling or nested panel padding. Keep the slider immediately following the insight.

### Left area — insight
Heading (two lines if appropriate): "A bigger order. Less estimated profit."
Two large, unboxed, aligned numbers:
- Slate Blue +33% / Order quantity / 60 → 80 packs.
- Deep Terracotta −20% / Estimated gross profit / €900 → €720.
The previous order is historical; the current open order is estimated, not realized. Quantity is the primary metric (the line value also increases by 33% because selling price is unchanged). Show full product and commercial details only via a discreet accessible "View order details" disclosure. Maintain historical vs estimate labels in content and necessary qualification.
One short cause, optionally a fine Terracotta left rule without background/card:
"Supplier costs increased.
Northgate’s agreed price remained unchanged."
Under this, "View order details" shows canonical SA-24 terms relevant to IS-120, 60 vs 80 packs, €40.50 agreed price, €25.50 historical vs €31.50 current estimated unit procurement cost, €2,430 vs €3,240 order line value excl. VAT, historical €900 vs estimated €720 gross profit, and source records. Do not duplicate the full order or imply overall order profitability. Include margin comparison as detail where useful. Keep contextual controls real.

### Right area — decision
Heading/CTA: "Can you close the €180 profit gap?"
Show a large dynamically updated "Projected gross profit" amount (default €720), followed by a single compact benchmark gauge. Use a thin Glacier/neutral remainder track, proportional fill on a €0–€1,200 scale and a persistent Ink Navy marker at 75% labeled "€900 target". Default filled proportion 60%. Marker never moves when slider moves. Below gauge, one clear status: "€180 below target". At exactly target: check indicator + "Profit benchmark restored"; above target: check + "€[difference] above target". This is a hypothetical absolute-profit benchmark, not a realized outcome.
Below, one prominent functional slider labeled "Reduce procurement cost per pack", with chosen value (default €31.50), range €25.50–€31.50 and €0.25 steps. Display endpoint labels. Immediately update amount, gauge and feedback after input. Retain unobtrusive text reset control, visible when value differs from default; reset returns to default, not a new cue. Bottom context: "Hypothetical next order · 80 packs × €40.50". Footer: "Illustrative scenario · Synthetic data · Excl. VAT · Current order gross profit is estimated, not realized." Essential qualifications must remain legible on mobile. Preserve distinction between recorded historical, current estimated, and hypothetical next-order values. Do not mutate comparison numbers as slider moves or reveal target unit cost before discovery. Any target/margin comparison or suggested action can appear in the optional details (or concise post-success disclosure), not a large permanent box. Frame suggested review of supplier pricing/alternative sourcing as a possible next action, not an assured cost reduction.

## Color and engagement (approved)
Use current tokens exactly: Ink Navy #172C3A, Slate Blue #527D91, Glacier #DCE8EC, Terracotta #DE8067, Porcelain #F7F6F2, existing T04 deep Terracotta risk #A2412A and muted Forest Green success #2F6249. No bright red/green, gradients, gamification, or unrelated new colors.
- Orange invites action: only the primary draggable thumb is solid Terracotta, remains orange at all outcomes. Its surrounding track stays neutral Glacier/slate tint. Maintain obvious touch/keyboard interactivity.
- Deep Terracotta communicates risk: fixed −20% metric and below-target dynamic gauge/status. Green confirms target reached/exceeded (gauge and feedback, optionally result; fixed current estimate never turns green).
- Slightly elevated circular slider thumb ~28–30px, soft contact + ambient shadow via existing filled-control elevation tokens (--elev-fill / hover / press). No glossy bevel, top rim, artificial texture or heavy shadows. Thumb should feel graspable, subtle elevated hover and pressed/dragged feel; support focus-visible and accessible native range control with comfortable touch hit area.
- Start a restrained expanding Terracotta outline pulse on the thumb when the slider enters the viewport meaningfully, three finite cycles maximum. Stop on first meaningful engagement (pointer, focus or value change). Never restart on scroll reentry/reset; no pulse under reduced-motion preference. Do not pulse gauges, headings or other controls. No fake external CTA.
- Use numerical and text feedback in addition to color, sufficient contrast, non-color accessible state, accessible labels, keyboard range operation, screen-reader announcements without excessive repetition. Avoid confetti or celebration animations. Gauge moves smoothly but respects reduced motion.

## Canonical simulator and acceptance
Read actual master data and existing T04 implementation. Preserve formula projected gross profit = 80 × (€40.50 − selected unit cost); default €31.50 → €720; €29.25 → €900; €25.50 → €1,200; all intermediate values update accurately. Maintain range/step and reset; do not reveal €29.25 before the visitor tests. Gross margin is separate: restoring absolute profit at €29.25 yields ~27.8% vs historical 37.0%; retain this qualification in optional details or contextual feedback, not the primary initial screen. Hypothetical scenario amounts remain separate from recorded data. All data synthetic.

Check actual rendered desktop/tablet/mobile at 1440, 1024, 768, 430, 390, 360 CSS px. No clipped text, horizontal overflow, excess blank space, nested box grids, or misleading state. Check keyboard/touch, viewport-triggered finite cue, stop on interaction, reduced motion, current/historical values unchanged, reset, default/benchmark/above benchmark, details disclosure, and readability/contrast. Compare actual before/after at same viewport, including initial and success states. Run production build, report changed files, screenshots and tests actually performed, and identify deviations or limitations. No changes to hero, Transformations 01–03, brand, approved external marketing copy, or canonical data. Commit implementation separately and stop.

Approved preview: single coherent surface with dark header, left insight (two unboxed typographic metrics and one cause), right slightly tinted decision area (one benchmark gauge, one elevated orange slider, dynamic red-to-green feedback), footer and optional details. The in-chat preview used approximation fonts; use official configured brand tokens in production.

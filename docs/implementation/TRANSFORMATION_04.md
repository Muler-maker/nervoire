# Transformation 04 — Business Intelligence

Status: implementation brief for Claude. Implement this transformation only; retain the current approved website and canonical story. This brief supersedes earlier T04 concepts (generic dashboard, multi-strategy simulator, and “Test this scenario” button).

## 1. Objective and strategic compass

Demonstrate how everyday business information becomes commercially meaningful intelligence and informed human decisions. The visitor should understand the problem at a glance, discover why it is happening, and experience the value of evaluating a possible response.

Evaluate every decision against:
- Value proposition: From business challenges to working digital solutions.
- Differentiation: Business understanding combined with product thinking, solution architecture and hands-on implementation.
- Audience: Established B2B businesses whose operational complexity has outgrown their digital capabilities.

Creative principle: Rich in detail. Simple to experience. Consistent in business logic.

Desired visitor reaction: “I wonder what our own business data could reveal.”

This is a decision-support experience, not a KPI dashboard, another portal, a chatbot, a scripted tour, or a demonstration of AI for its own sake.

## 2. Approved website copy (preserve exactly)

**04 — BUSINESS INTELLIGENCE**

**See what needs your attention before it becomes a problem.**

Turn everyday business information into actionable insights that help you anticipate risks, recognize opportunities and make better decisions.

Integrate as the fourth article in the existing What's possible section. Match its established editorial rhythm and typography; do not introduce extra marketing paragraphs, feature lists or duplicate headings.

## 3. Narrative and synthetic data

Read the latest versions of:
- docs/business-universe/BUSINESS_PROFILE.md
- docs/business-universe/MASTER_DATA.json
- docs/business-universe/BUSINESS_RULES.md
- docs/business-universe/STORY_TIMELINE.md
- docs/business-universe/DEMO_GUIDELINES.md
- src/data/meridian.ts and the existing transformation components.

Use the same Northgate Clinic relationship the visitor encountered in T02 and T03. This time show management's commercial perspective.

Existing canonical facts (unchanged):
- Northgate Clinic, contact Elena Fischer, Procurement Coordinator, agreement SA-24.
- MD-1187: On track, delivery planned Monday, 4 PS-12 pump stands and 80 packs of IS-120 infusion sets (20-pack).
- IS-120 list price €45 per pack, agreed price €40.50, 10% contractual discount. IS-120 line value €3,240 excl. VAT.
- Full order net value €3,888 excl. VAT. T04 analyses **the IS-120 line only**, not the whole order.
- MD-1187 is open and stock is reserved. It has not been dispatched or delivered. Do not present its profit as realized.

Approved concept uses the following proposed synthetic narrative extensions; introduce only what the brief needs, marked as extensions, and report the additions. Do not overwrite current facts. A prior completed Northgate order of the same product under the same agreement is the comparison. A historical comparison record may be added without assigning an unnecessary new order ID. Use a prior period consistent with the established timeline; do not invent a specific calendar date merely for display.

| IS-120 line comparison (EUR, excl. VAT) | Previous completed order | MD-1187 (open) |
|---|---:|---:|
| Quantity in packs | 60 | 80 |
| Agreed selling price per pack | 40.50 | 40.50 |
| Direct unit procurement cost / assigned unit cost | 25.50 | 31.50 |
| Net line value | 2,430 | 3,240 |
| Line gross profit | 900 (historical) | 720 (estimated) |
| Gross margin | 37.037% | 22.222% |

The procurement cost is the simplified direct product cost attributed to the line. For the current order this is a synthetic estimate of assigned product cost for the already reserved stock, not a hypothetical supplier quote retroactively changing stock cost. Assume no other direct costs for this illustrative gross-profit calculation; do not call this net profit, total order profit, cash flow, or company-wide performance. Historical and estimated values must be distinguished throughout. No real employer data, actual customers, or actual achieved results.

Derive line value, direct cost and profit from unit inputs:
lineValue = quantity * agreedPrice
lineGrossProfit = quantity * (agreedPrice - unitCost)
grossMargin = lineGrossProfit / lineValue
relativeChange = (current - previous) / previous

Current line value increases 33.33% (display +33% rounded); estimated line gross profit decreases 20% (display −20%). Previous margin 37.0%, current estimated margin 22.2%. Use accurate cent-based arithmetic or equivalent stable rounding. Do not apply the contractual discount twice.

Update the appropriate canonical narrative and typed data files consistently, marking these synthetic extensions and distinguishing prior completed order, current open order, and future scenarios. Do not change T01–T03 visible facts, other customers, inventory, established dispatch state or Westbrook's open site review. Simulator inputs never modify canonical data.

## 4. Experience and visual hierarchy

A compact, purpose-built management intelligence visual, not a new dashboard or multi-screen app. Use one coherent framed product surface, with three clear blocks:
1. Surprise: more order value, less gross profit.
2. Understanding: the underlying cost increase.
3. Action: one interactive future-order scenario.

Suggested interface composition (preserve the business meaning; adapt visual proportions to actual website):
- Ink Navy header: COMMERCIAL INTELLIGENCE; Northgate Clinic; MD-1187 · Agreement SA-24; IS-120 · Infusion sets (20-pack).
- Main message: **More sales. Less profit.** Clarify immediately that comparison concerns order line value and estimated current gross profit, rather than realized revenue/profit.
- Two side-by-side, clearly comparable chart modules. Left: order line value +33%, €2,430 previous vs €3,240 current. Right: gross profit −20%, €900 previous vs €720 current (est.). Draw proportional bars in each module with zero baseline and both actual values. Each module has its own scale; avoid implying the bars compare absolute revenue against profit. Color: prior bars Glacier, current value Slate Blue, current estimated profit Terracotta. The negative percentage must not depend on color alone.
- Show the cause using a compact comparison: agreed selling price €40.50 unchanged; procurement cost €25.50 → €31.50. A single concise insight: “Northgate is ordering more infusion sets, but rising procurement costs are eroding profitability under the existing supply agreement.”
- Discreet source labels: Sales records · Procurement costs · SA-24. These are synthetic records, not a claim of live integration.
- Then place the interactive decision section below, visually connected to the insight. Do not hide the core insight behind a click. Do not add more scenarios, dashboards, tabs, pricing strategies, additional metrics or generic analytics.

Preserve Nervoire's premium editorial visual identity: Ink Navy #172C3A, Slate Blue #527D91, Glacier #DCE8EC, Terracotta #DE8067, Porcelain #F7F6F2. Reuse existing typography and design tokens (approved Clash Display for editorial headlines and Satoshi for interfaces; verify actual installed fonts). Rich meaningful detail, clean composition, limited decoration and a clear reading order.

## 5. Engagement / internal call to action (critical)

Use a prominent in-product invitation directly above the simulator:

**Can you recover the lost profit?**

**Drag the slider to restore €900 in gross profit on Northgate’s next order.**

Make the second line concise, visually noticeable and unmistakably actionable, not a marketing paragraph. A small directional icon or gesture cue adjacent to the slider is acceptable only if it improves comprehension. The first meaningful action is actually moving the control, not clicking another button.

The slider thumb and its emphasis should be Terracotta. Make it obvious that this is a real interactive control, including on touchscreens; ensure its track, thumb and current value have sufficient contrast and clear hit area. Add a restrained expanding Terracotta ring around the thumb (no flashing, no entire-panel movement or layout shift). Start when the simulator control is meaningfully inside the viewport, not when the section header enters. Approximately three cycles of two seconds each; stop immediately on the first meaningful pointer/touch/keyboard interaction. Do not repeat on every scroll or state update. Respect prefers-reduced-motion: show an ordinary static, clearly visible control and keep all functionality. The cue should never obscure numbers, the input, or keyboard focus. Retain the direct instruction after the pulse ends.

Explicitly **do not** add an external Explore button or the earlier “Test this scenario” button. Do not automatically set the optimal value for the visitor. Do not reveal the exact target cost before exploration through a pre-marked answer, a tooltip, or a recommended-action panel. Allow the visitor to discover it. A discreet functional Reset action is the single secondary control, not a competing primary CTA.

## 6. Interactive future scenario

Scope: a hypothetical next Northgate order of the same 80 packs with existing €40.50 agreed selling price. Vary **only** procurement cost. Assume all other relevant conditions unchanged; no assertion that the next order will occur or the lower cost is achievable.

- Initial slider value: €31.50 (current assigned cost).
- Range: €25.50 to €31.50; step €0.25. Label the extremes, not the answer.
- Display current cost per pack and numeric outcome immediately as value changes.
- Future line value remains €3,240.
- Projected gross profit = 80 × (€40.50 − selectedCost).
- Show the projected profit as the dominant changing figure.
- Use a single horizontal profit bar, zero-based, with a stable maximum €1,200, and a clearly labeled fixed €900 historical benchmark. Target marker must remain distinct and readable even when reached or surpassed. Actual/current profit values in the earlier comparison never change.
- Show projected gross margin and change relative to the €720 estimated current profit as secondary information, visible without distracting from the main challenge.
- At €31.50: €720 profit, 22.2% margin, €180 below benchmark, €0 improvement.
- At €30.00: €840 profit, 25.9% margin, €60 below benchmark.
- At €29.50: €880 profit, 27.2% margin, €20 below benchmark.
- At €29.25: €900 profit, 27.8% margin, €180 improvement; benchmark reached.
- At €25.50: €1,200 profit, 37.0% margin; benchmark exceeded.
- Feedback below target: show how much gross profit remains to reach the €900 benchmark. On reaching/exceeding it, provide clear, restrained positive confirmation (not confetti). Distinguish exactly reached from exceeded as needed.
- Once the visitor reaches or passes the benchmark, reveal the conclusion: “A cost of €29.25 per pack would restore the previous order’s gross profit without changing Northgate’s agreed price.” At lower values, indicate the additional improvement. Clarify restoring absolute gross profit is not the same as restoring gross margin: at the benchmark the projected margin is 27.8%, still below the previous 37.0%.
- Frame a suggested management decision as reviewing supplier pricing / alternative sourcing and confirming feasibility, not as an automatically executed negotiation or approved result.
- Reset restores €31.50 and original feedback, without changing actual records or restarting a repetitive cue. All calculations are local client-side. No backend, live connections, AI API, authentication, actual pricing changes, tracking of visitor input or transaction.

Footer: “Illustrative scenario · Synthetic data”. Label the simulator as hypothetical; current gross profit is estimated, historical gross profit was from the fictional completed order. Nothing represents actual business results or a Nervoire customer.

## 7. Motion and responsive behavior

- On entry, a restrained one-time reveal/emphasis may guide the eye through the fixed comparison and then the cause. Do not hold information invisible for several seconds. Business numbers must not count up or interpolate to false intermediate facts.
- The visitor controls the scenario; no auto-playing slider, automatic navigation, full-screen mode or onboarding overlay. Dynamic graph values and numbers must stay in sync.
- Desktop: honor the section's editorial layout, with enough width for both chart modules and the simulator. The whole product should feel coherent and compact.
- Mobile: keep comparable values beside one another if readable; stack only when necessary without losing prior/current labels, value units, estimate qualifications, and chart associations. Make the slider easy to operate one-handed. No nested scrolling or horizontal overflow.
- Review at 360px, 390px and 430px plus tablet and desktop. Do not shrink the desktop mockup to illegibility. Minimize unnecessary vertical length; keep actionable invitation in view with the control.
- Keyboard-accessible native range input or equivalent with label, value and visible focus; Arrow keys should work. Provide accessible textual outputs and benchmark status, avoid excessively chatty live announcements during dragging; ensure color contrast, reduced-motion and no layout shifts. Feedback must not depend on color alone.

## 8. Scope, acceptance and review

Inspect current code and reuse existing React/TypeScript/Vite stack, styles and shared data. Keep implementation modular and avoid unrelated refactoring. Do not alter the hero, transformations 01–03, approved marketing copy or existing brand assets. Do not start additional website sections. Any outstanding T03 pulse change is a separate task, not part of this brief.

Acceptance:
- A visitor can understand the insight in ~5 seconds at a glance.
- Same fictional Northgate record, accurate line values, clear product and unit, correct historical vs open-order estimate distinction.
- One prominent direct invitation with meaningful interactive affordance, viewport-triggered finite cue, no redundant external/action button; slider is functional immediately.
- Scenario calculations match all cases in section 6; fixed historical benchmark and measured response; no answer displayed before discovery.
- No implied realized or guaranteed financial result, no change to business records, no real customer claim.
- Mobile/desktop accessible, readable, and functional; no broken controls, avoidable layout shift or unrelated regressions.
- The three strategic questions are answered explicitly in the implementation report.

Run the available build/type check and any existing tests. Test slider endpoints, benchmark threshold, intermediate steps, reset, keyboard interaction, viewport cue, reduced-motion behavior and responsive layouts. Report tests actually run vs outstanding; provide desktop/mobile screenshots or recording for review if possible.

Delivery report: files created/modified; canonical synthetic additions; calculation verification; visual/interaction choices; actual build and testing results; limitations/deviations. Confirm the hero and T01–T03 remain intact. Stop after T04 implementation for design and functional review.

Do not treat this demo as market validation. Its role is to support Nervoire's commercial credibility and qualified lead generation, not to build an elaborate analytics application.


# Nervoire — Holistic website UX and creative refinement

Status: implementation plan for Claude, following the four-transformation review. Scope: presentation and usability refinement, not a new website concept. This brief takes precedence over earlier presentation instructions only where explicitly stated. Preserve all canonical fictional facts and functional behavior.

## 1. Objective

The current website demonstrations have strong authentic business logic, but the complete experience risks cognitive overload: too much copy, too many initially visible details, and insufficient perceptual separation between chapters.

Improve the whole visitor journey, not just isolated demos. A busy decision-maker should understand the commercial benefit at a glance and be able to explore further depth voluntarily.

Permanent strategic compass:
- Value proposition: From business challenges to working digital solutions.
- Differentiation: Business understanding combined with product thinking, solution architecture and hands-on implementation.
- Audience: Established B2B businesses whose operational complexity has outgrown their digital capabilities.

Creative principle: Rich in detail. Simple to experience. Consistent in business logic. Sophistication through restraint. Business relevance before technical demonstrations.

## 2. Read and baseline before modifying

Inspect the latest repository, including the hero, WhatsPossible.tsx and companion CSS, the four demo components, shared typography and color tokens, docs/business-universe/*, and docs/implementation/TRANSFORMATION_04.md. Read current changes rather than relying on older screenshots. Record the actual initial desktop and mobile appearance of the complete sequence.

Do not change the hero's approved copy, film narrative, animation architecture, logo, brand palette or primary/secondary CTA behavior. Do not remove any of T01–T04, introduce a new section or redesign the site from scratch. Keep the existing React/TypeScript/Vite stack. No backend, new dependencies or unnecessary refactoring.

Preserve the approved section heading, the four main transformation headlines, canonical data, and required synthetic and estimated status disclosures. Supporting copy and initial visual presentation may be shortened as specified below.

## 3. Information hierarchy: three levels

- At a glance (~5 seconds as a design target, not a measured promise): one clear commercial takeaway and a recognizable meaningful focal visual.
- Interaction: the visitor can immediately identify a purposeful affordance and experience the benefit.
- Exploration: supporting business information rewards curiosity; preserve it in the appropriate screen or optional accessible disclosure rather than presenting it all initially.

Every piece of visible text should serve comprehension, navigation, action or essential status. Remove redundant headings, adjacent restatements, filler badges and duplicate labels. No artificial engagement steps, decorative controls, required tours or extra calls to action.

Do not achieve simplification by shrinking fonts, clipping details, lowering contrast, hiding material qualifications or removing genuine product functionality. Avoid placing critical context behind hover interactions that do not work on mobile.

## 4. Phase A — Editorial chapter separation (priority)

Preferred direction is a combination of architectural dividers, consistent chapter introductions and alternating desktop composition; do NOT alternate full-width background colors by default.

- Maintain a single continuous Porcelain (#F7F6F2) background across What's possible.
- Design a recognizable, restrained chapter boundary: a fine Slate Blue/neutral architectural line with purposeful surrounding whitespace, optionally a tiny Terracotta endpoint if it fits the existing Nervoire motif. Existing thin rules alone are insufficient; strengthen distinction through placement and spacing, not heavy lines or decoration.
- Repeat the existing chapter label in a consistent typographic hierarchy: 01 — Operational efficiency; 02 — Connected business systems; 03 — Digital customer experience; 04 — Business intelligence. Preserve the numbered labels; don't add a second decorative numbering system or unrelated badges/icons.
- Make the start of each chapter visually unambiguous. Provide a breathing interval after the preceding visual/disclosure and a clear gap before the next headline. Avoid excessive empty screen space on mobile.
- Use deliberate desktop variation where useful: T01 copy/visual split, T02 alternating alignment if it improves the reading order, T03 full-width product with its introductory copy, T04 an editorial composition suited to its comparison and simulator. Do not force alternating sides if it compromises legibility; record any choice made. The chapter title and copy precede its visual in semantic reading order.
- Mobile: stack each chapter intro above its own demo in consistent order; use the separator and spacing to produce a perceptible reset. No sticky text or navigation from the previous chapter may visually contaminate the next chapter. Check sticky portal behavior and section boundaries.
- Keep color meaningful: Ink Navy for primary information, Slate Blue for structure, Glacier for quiet grouping, Terracotta for genuine interaction, exceptions or important discovery. No random highlighted headline words, bright multicolor panels, gradients, enclosing every chapter as a generic card or decorative numbering.
- Only consider slight background tinting if the above is demonstrably insufficient in the rendered review; do not implement alternate full-width backgrounds without further approval.

## 5. Phase B — Shorten supporting copy

Retain existing approved headlines exactly. The following proposed concise supporting copy is the starting point for the refinement; preserve the substance of the existing positioning and avoid new promises:

What's possible
Heading: One business. A better way to work.
Supporting copy: See how tailored digital products can transform the way your business works.

01 — Operational efficiency
Heading: Growth shouldn’t make your business harder to run.
Supporting copy: Reduce manual work and give your teams more capacity.

02 — Connected business systems
Heading: Your people shouldn’t be the link between your systems.
Supporting copy: Connect your existing systems so information moves freely between teams.

03 — Digital customer experience
Heading: Make doing business with you easier.
Supporting copy: Give customers direct access to the information and services they need.

04 — Business intelligence
Heading: See what needs your attention before it becomes a problem.
Supporting copy: Anticipate risks, uncover opportunities and make better decisions.

Do not introduce additional marketing paragraphs. Remove or compress inner demo captions/headings if they unnecessarily repeat the editorial headline, keeping genuine instructions, interface labels, context, and explicit feedback. If any shortened wording would misrepresent the demo, retain a concise accurate alternative and report the deviation.

## 6. Phase C — Transformation-by-transformation simplification

### 01 — Operational efficiency

Commercial takeaway: one request, less manual work, one decision requiring human review.

Retain the meaningful Manual work / Intelligent workflow two-state interaction and the existing transition. Keep enough raw evidence in the manual view to convey fragmentation across email, inventory, delivery planning, logistics and agreement; reduce competing detail (secondary spreadsheet rows, dense clauses, timestamps) or move supporting material behind a useful optional detail disclosure. The raw sources must never show interpretation or warning that only exists in the intelligent state. Maintain accurate 40-unit reservation, 12 available and 52 physical stock, Friday provisional, logistics notification and unapproved site. No false approved/dispatched state.

The intelligent state should lead with three clearly completed routine tasks and one visually dominant human decision. Keep key status qualification adjacent to the action. Avoid a decorative fake button implying the visitor can approve the site. The switch must be easy to discover and work on touch/keyboard. Keep a concise synthetic-data disclosure.

### 02 — Connected business systems (highest visual simplification priority)

Commercial takeaway: existing systems work together to create a tailored digital product.

Retain ERP / CRM / Agreements → one Operations Workspace, downward convergence, meaningful source labels and consistent narrative. Make convergence the main visual story; pare back repetitive explanatory captions and detailed text inside source cards. Keep the source systems recognizable.

Initially prioritize Northgate Clinic / MD-1187 and a compact, high-signal overview: inventory reserved, agreement SA-24, net order value €3,888 excl. VAT, and an appropriate status/delivery detail. Keep the fully detailed order information, agreed unit prices, pack units, discount, notes, context and other open orders as secondary information if meaningful, e.g. a single accessible Details disclosure. Do not fabricate additional products/prices or introduce complex navigation. If details are disclosed, control performs a real function and does not kick the visitor away from the section. Preserve the distinction between connected business information and an already-existing system. Preserve the animation's business meaning; no gratuitous looping/competing motion; respect reduced motion and provide control for continuous motion if retained.

### 03 — Digital customer experience

Commercial takeaway: customers can independently access information and services.

Preserve all five functional screens, personalized commercial terms, document previews, accurate discount arithmetic, session-local simulated orders/requests, contextual requests, reset, privacy and synthetic disclosures. No change to business rules or canonical MD-1187.

Simplify default Overview around one upcoming delivery, its status, planned day (preference is not an appointment), a prominent functioning View order action, concise quick actions, and navigation. Put details in their appropriate screens rather than repeating them in the Overview and other screens. Remove redundant invitation labels/instructions if the interaction remains discoverable. Retain one concise invitation to step into the customer's shoes. No external Explore button.

The previously approved initial Terracotta cue should focus on the Overview navigation item, rather than an unrelated redundant CTA; use a finite subtle outline, starts on meaningful viewport entry, stops on first meaningful interaction, never restarts during navigation, respects reduced motion. Ensure all five nav labels and touch targets remain readable on 360px mobile; preserve access to details and context. Improve transition/scroll behavior if needed; no unexpected page jumps or trapped scrolling.

### 04 — Business intelligence

Commercial takeaway: larger orders can conceal lower estimated gross profit; management can understand why and test a possible response.

Retain the approved Northgate / MD-1187 / IS-120 storyline and the full working slider. Clearly communicate +33% order line value and −20% estimated gross profit, with comparison evidence and accurate labels. Keep previous completed order and current open-order estimate distinguished; don't imply current sales or profits are realized. This is the infusion-set line only, not entire MD-1187 or total company performance.

Move supporting comparisons, cost explanation and source detail into compact, readable hierarchy: the agreed price is unchanged (€40.50), estimated direct cost rose from €25.50 to €31.50. One concise cause is sufficient; avoid restating it in multiple blocks. Keep a direct CTA adjacent to the actual slider: “Can you recover the lost profit?” / “Drag the slider to restore €900 in gross profit on Northgate’s next order.” Make the invitation and control visible early in the composition; no external button or preset test-scenario button. Use the previously approved finite Terracotta thumb pulse and meaningful feedback. Preserve the single hypothetical future-order variable, €25.50–€31.50 range, €0.25 step, €900 benchmark, computed gross profit and margin, and conclusion upon reaching the benchmark. No revealing exact answer €29.25 before discovery. Preserve hypothesis, estimate and absolute-profit-vs-margin qualifications. Follow TRANSFORMATION_04.md for all financial and interaction acceptance criteria.

## 7. Phase D — Complete page rhythm, motion and accessibility

Review the complete site in sequence, not just component screenshots. At a glance a visitor must distinguish employee, organization, customer and management perspectives. Maintain meaningful spatial rhythm, sufficient typography size/line-height, contrast and focus, concise labels, and no excessive page length. Avoid several competing animated elements simultaneously; animations guide attention to understanding or interaction, never decorate or falsify business facts. Honor reduced-motion preferences. Verify normal touch scrolling, keyboard navigation, no clipped content/horizontal overflow, clear status and accessible control labels.

Test desktop and tablet plus 360, 390, 430px mobile widths. At least one desktop and mobile full-page screenshot/recording showing the chapter transitions and initial demo states; inspect details after interacting, too. Compare before/after using consistent viewport and data. Do not use screenshots of unrelated designs as substitutes for actual implementation.

## 8. Acceptance and implementation priority

1. Implement chapter separation and composition as the first visual improvement, with one continuous Porcelain background.
2. Reduce supporting copy and remove redundancies.
3. Simplify initial visuals, T02 first, then T01/T03/T04, retaining depth and genuine interactions.
4. Test entire experience and regressions before handoff.

Each chapter has a clear, distinct beginning and end. A quick visitor can identify the problem and benefit without reading dense documents; an interested visitor can still inspect accurate rich details. Every prominent interaction has a purpose. No important qualification is lost. All four demonstrations remain meaningful, coherent and distinguishable, and existing approved hero remains unchanged.

Use the five-second comprehension check as a qualitative review prompt, not a fabricated test result: show each section briefly to a reviewer and ask “What business problem does this solve?” and “What do you think Nervoire can do for your business?” Actual external audience testing is pending unless conducted with genuine reviewers. Do not invent performance, market validation or ROI figures.

## 9. Delivery report

Report files changed, before/after copy, any initially visible information removed or moved and where it remains accessible, layout/chapter boundary decisions, actual build/typecheck/tests executed and outstanding work. Include actual rendered screenshots/recordings if available for desktop and mobile. Explicitly verify all four business narratives and functional interactions, and no modifications to hero or unrelated sections. Assess against all three strategic questions and describe any remaining trade-offs or deviations.

Stop after this refinement for Dan's visual and product review. Do not proceed with evidence, methodology, About, or Contact sections yet. The commercial goal is qualified leads and credibility, not endless demo polishing.

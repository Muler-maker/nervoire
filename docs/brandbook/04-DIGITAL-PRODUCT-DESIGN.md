# Nervoire — Brandbook / 04 Digital product design
Status: APPROVED by Dan Amit, 2026-12-17. Defines default product design philosophy, not mandatory client branding or authorization to modify website/source.

## Product philosophy
Complexity behind the interface. Clarity in front of it.
Functional Architectural is the product design language; Modern Architectural Editorial governs communication. A client product may adopt the customer's own identity while retaining Nervoire's standards of usability, logic and craftsmanship.
Principles: purpose before appearance; clarity before density; consistency before novelty; intelligence with transparency; human control. Functionality, correctness, accessibility and user needs take precedence over brand decoration.

## Semantic color roles
Ink Navy #172C3A: primary actions/navigation/text. Porcelain #F7F6F2: workspace/primary surfaces. Slate Blue #527D91: information, connections, graphics (accessible darker treatment for ordinary text). Glacier #DCE8EC: grouping, quiet surfaces, neutral states. Terracotta #DE8067: restrained active selection/emphasis. Risk #A2412A: exception/error/attention required. Success #3B6257: verified positive or successful status, superseding #2F6249. Never rely on color alone; use label/icon and distinguish completion from provisional/in progress. Proposed supporting functional tints from Stage 04: success surface #E1EBE5, risk surface #F3E4DF, Glacier neutral. These are semantic supporting tints, not additional primary colors. Check foreground/background, required boundaries and focus states in actual applications.

## Product type
Satoshi primary. Clash Display selectively for high-level insight or embedded editorial demonstration, not the default operational UI. Proposed defaults (CSS px, adjust for task/device and actual fonts): page titles 24–32/700; section headings 18–22/700; body 14–16/400; controls 14–16/500–700; table content 13–14/400; field labels 13–14/500; metadata 12–14/400 where accessible; key values 28–48/500–700. Use tabular figures for comparable numerical data where supported. Avoid shrinking text to fit. Actual loaded fonts must be verified before final sign-off.

## Layout and geometry
4px base spacing unit, with 8px increments for most large relationships. Scale 4, 8, 12, 16, 24, 32, 40, 48, 64. Default gaps/padding: icon/label 8; control internal 8–16; related fields 16; panel 16–24; groups 24–32; major desktop sections 32–48. 

**Approved geometry (2026-12-17): Sharp in structure. Softened in interaction.** Structural surfaces, navigation and product shells: 0 px; information panels: 0–2 px; buttons and inputs: 4 px; dropdowns, dialogs and popovers: 4–6 px. Use 2 px for compact rectangular status labels; circles only for functional signals, status dots and avatars. Prefer spacing, alignment and dividers to nested cards. Do not use pill controls by default. Accessibility and task needs take precedence.

 Restrained depth only for interaction, layering or hierarchy. Task and accessibility needs override geometry.

## Components and behavior
Primary Ink actions, secondary outlined actions, Terracotta emphasis with accessible Ink text and sufficient boundary contrast, destructive Risk, disabled neutral with appropriate semantics. One clear primary action per task area; explicit labels; hover/focus/pressed/disabled/loading states; confirmation or undo for consequential actions. Tables preserve units, alignment, numeric precision, and status meaning across breakpoints. Show overview, supporting context and detailed evidence through purposeful disclosure. Preserve critical information on mobile. No decorative filler, nonfunctional controls or gratuitous motion.

## Intelligent systems
Completed automation: resulting state and traceability. Uncertain AI interpretation: communicate uncertainty and request verification when needed. Exception: specific issue and next step. Human decision: clearly explain what and why, retain necessary control. Calculations: distinguish actual, estimated and hypothetical values. Failures: explain and support recovery. Animate presentation, not business facts; never interpolate fictional intermediate quantities or statuses. Independently created synthetic demo data and business rules remain canonical under docs/business-universe; display synthetic qualification. Illustrative actions never perform real transactions. Visitor-created demo records are transient and never change established narrative. No employer data, code, IP or unauthorized screenshots.

## Accessibility and responsiveness
Target WCAG 2.2 AA; actual compliance requires per-product testing. Keyboard and focus, semantic labels, sufficient text/nontext contrast, no sole dependence on color or hover, reduced motion, responsive layout without critical information loss. Preferred 44×44 CSS px touch targets, beyond general WCAG AA 24×24 minimum subject to exceptions. Verify real desktop/tablet/mobile layouts and user tasks.

## Token architecture
Primitive values → semantic roles → component roles. Example color.green.600 = #3B6257; color.status.success; status.success.foreground. Final token names and machine-readable files, state matrices and component specifications Stage 06. No full component library built prematurely. Reference Siemens Healthineers distinct marketing/product frameworks, IBM Carbon spacing, Atlassian semantic tokens and WCAG 2.2, without copying proprietary identities.

## Implementation review and approval
2026-12-17: Dan approved Stage 04. Current portal and BI CSS still use old success #2F6249; some local colors, spacing and states are not centralized; production typefaces not verified. These are tracked consistency tasks, no website or code changes authorized or made. Stage 05 may begin. Preserve Stages 01–03 and the approved business universe.

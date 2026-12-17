# Nervoire — repository working instructions

Keep changes focused, efficient and verifiable. The current task and owner-approved decisions determine scope.

## Project

React 18, TypeScript, Vite. Use the existing architecture, shared components and CSS tokens. `npm run dev` starts the development server; `npm run build` type-checks and builds production. Do not add dependencies when existing tools suffice.

The hero and four existing transformations are approved design foundations. Preserve their copy, behavior, business facts and visual identity unless a task explicitly authorizes a change. Never deploy or publish the website without explicit authorization.

## Read only the references relevant to the task

| Task | Reference |
|---|---|
| Brand, visual style or new components | `docs/brandbook/README.md`, relevant chapter and `src/styles/tokens.css` |
| Customer-centered content or methodology | `docs/brandbook/Nervoire_Customer_First_Brand_Amendment_v1.0.md` |
| Fictional scenarios, orders, contracts or calculations | Relevant records in `docs/business-universe/` (MASTER_DATA.json, BUSINESS_RULES.md, STORY_TIMELINE.md, DEMO_GUIDELINES.md, BUSINESS_PROFILE.md) |
| Font changes or deployment font configuration | `docs/FONTS.md` |
| Final visual refinement and acceptance | `docs/implementation/NERVOIRE_FINAL_VISUAL_REFINEMENT_PLAN.md` |
| Review responsibilities | `docs/TEAM_CHARTER.md` |

Do not reread the entire documentation set for routine changes. Read the files necessary to understand the requested change and its dependencies. If approved decisions conflict or requirements are missing, ask before changing scope.

## Non-negotiables

- Business value and customer needs first; technology is an enabler.
- Use synthetic, internally consistent demonstration data only. Never imply fictional customers are actual clients or simulated results are measured outcomes.
- Brand fonts: Clash Display and Satoshi. Preserve the licensed loading configuration; never commit font binaries.
- Preserve the approved palette, semantic status colors, master logo, accessible typography, sharp structural geometry and restrained motion. Use actual working controls; respect keyboard access and reduced motion.
- Keep the benefit and primary interaction clear; disclose secondary detail progressively. Avoid redundant text and decorative elements.
- Do not put confidential information, font files, review artifacts or secrets in the public repository.

## Efficient implementation workflow

1. Inspect the current branch and relevant files; do not overwrite unrelated work. Use the explicit task as the acceptance criteria.
2. Group approved changes into a focused patch. Reuse existing styles and utilities. Avoid speculative refactors, redesigns and unrequested documentation.
3. Run targeted checks for affected behavior. For a CSS-only adjustment, inspect the affected layouts and representative narrow/desktop widths; run the build before handing off code changes. For shared-component, data or interaction changes, also test affected dependents, keyboard and relevant states.
4. Run full responsive, accessibility and regression QA at milestone sign-off or when the impact warrants it. Never skip required safety, data integrity or acceptance checks to save effort.
5. Provide focused visual evidence only for modified elements when requested or useful. Default to one before/after comparison and representative mobile view for visual changes. Record motion only when motion behavior changes, and generate comprehensive screenshot archives only when explicitly requested. Keep review files outside Git.
6. Summarize changes, tests actually performed, unresolved issues and commit reference concisely. Do not repeat long specifications or report tests that were not run.
7. Commit and push only within the authorized workflow. Do not publish, initiate new workstreams or broaden scope without approval.

Use the simplest adequate reasoning/testing approach. Ask targeted questions where needed, but continue independently on clear requirements. Do not rerun expensive work solely to reproduce a previous successful result unless inputs or affected code have changed.

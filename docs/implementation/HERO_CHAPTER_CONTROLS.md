# Nervoire — Hero chapter indicator and playback controls

Status: approved design direction for implementation.
Scope: targeted hero control refinement following WEBSITE_VISUAL_CLARITY_ROUND_2.md. Preserve the implemented visual clarity improvements and the rest of the site.

## Objective

Make the hero feel like an editorial business story, not a conventional video player. The animation is the focal point; controls are available without demanding attention.

Strategic compass: From business challenges to working digital solutions; differentiation through business understanding, product thinking, solution architecture and hands-on implementation; audience of established B2B businesses whose operational complexity has outgrown their digital capabilities.

## 1. Agreed visual design: compact chapter indicator (Option B)

Replace the wide, time-filling progress bar with five short chapter segments, integrated into the chapter metadata row above the existing narrative sentence and film.

- Retain chapter label, e.g. "03 — INTEGRATION", in its existing understated Slate Blue uppercase typography and existing Terracotta dot if it remains balanced.
- Position the compact five-segment indicator beside the label, with sufficient spacing from the playback control. It should be visibly subordinate to the narrative, not stretch across the visual column.
- Indicative desktop dimensions: each segment approximately 20px wide, 3px high, 5px gaps. Adjust modestly for responsive fit; keep the five segments equal in size.
- Previous chapters: Slate Blue. Selected chapter: solid Terracotta. Upcoming chapters: Glacier/quiet neutral, sufficiently distinguishable from the background. Use existing brand tokens, not new colors.
- The solid active segment updates ONLY when the chapter changes, including direct chapter navigation. Remove elapsed-time filling, fractional segment completion and continuous bar animation. A completed film settles on the final chapter with its fifth segment fully Terracotta.
- The indicator is a chapter navigator, not a timeline or percentage meter. Preserve each segment as a real button that seeks to its corresponding scene. No fake affordances, mouse-only access or new instructions.
- Retain accessible names (chapter number and name), aria-current="step", keyboard activation, clear focus and discreet desktop tooltip on hover/focus if useful. Touch targets must be practical without enlarging the visible strokes; use a wider/taller transparent hit area and adequate separation, with a responsive arrangement on narrow widths. Do not overlap hit areas.
- Completed/prior styling represents position in the sequence, not proof a visitor watched a chapter; avoid claiming watched/completed status for direct seeking or reduced-motion poster. Provide a non-color selected-state cue accessible to assistive technology and keyboard users.

## 2. Single contextual playback control

Replace the two circular elevated white icon buttons with one understated icon + short functional label, using existing Ink Navy/Slate Blue. No white circular background, elevation/shadow or visual treatment that competes with primary marketing CTAs. Ensure an obvious interactive hover/focus treatment and comfortable keyboard/touch target.

Four states:
- Autoplay off / not started: play icon + "Play".
- Playing: pause icon + "Pause".
- User paused mid-story: play icon + "Resume".
- Actual natural completion: replay icon + "Replay".

Each state must perform exactly the advertised action. Resume preserves time; Replay restarts from Complexity and plays. A reduced-motion visitor initially sees the existing static Clarity poster with a "Play" control, not a misleading "Replay" label. If they choose Play from the poster, explicitly start the story from the beginning. If they seek to a chapter before playback, preserve the selected position when starting playback. Keep reduced-motion behavior otherwise unchanged. Seeking during playback continues playing from the chosen chapter; seeking while paused does not start motion. Seeking out of the finished state clears it. An explicit seek should update caption, selected segment, and rendered film immediately. Maintain existing visibility-aware playback and natural end behavior.

Remove separate Replay button and its redundant restart action at completion. Remove only now-unused timing/fill references/styles; preserve the existing scene player and timing. No new dependency or animation system.

## 3. Layout and visual hierarchy

Desktop: editorial header containing chapter label, compact segment group and a single contextual playback action, followed by existing narrative sentence and film. Label and segments form one spatial group; playback action is separate and aligned to the right where space permits. The sentence and film remain dominant. Keep the stable reserved narrative height to prevent layout jumps between scenes.

Mobile: prioritize a readable label, compact segments, correctly sized interactive hit targets and the playback action. Allow a deliberate compact wrap or second row if necessary rather than cramped tiny targets, ambiguous controls or horizontal scrolling. Preserve narrative-above-film reading order and the existing responsive film composition. No additional section copy, decorative labels, background changes or increased hero height without functional need.

## 4. Implementation and protection

Inspect latest `src/components/hero/ScatteredToStructured.tsx`, `Hero.css` and hero scene definitions. The current implementation has time-based fillRefs, five chapter seek buttons, play/pause and replay buttons, and stops before the film's original closing fade. Replace the progress presentation with chapter-level state and model the playback states explicitly as needed. Retain the five canonical chapters (Complexity, Understanding, Integration, Intelligence, Clarity), captions and scene duration/narrative. Keep prior mask removal/crop corrections.

Do not modify the hero headline, lede, primary/secondary CTA, brand/logo, chapter copy, business data, film artwork, story, Transformations 01–04, background grid or overall site architecture. This is a controls-only scope.

## 5. Acceptance criteria

- Five compact equal segments are integrated with the chapter label; no full-width progress strip or elapsed-time fill animation.
- Current chapter is solid Terracotta, prior chapters Slate Blue, remaining chapters quiet neutral. Chapter changes update indicator and narrative together. Final fifth segment fully selected.
- All five segments seek to correct scenes, with keyboard/touch access and appropriate focus/accessible names.
- One contextual control only; correct Play/Pause/Resume/Replay states and functions, including actual completion, direct seeking, pausing, resuming and reduced-motion initial poster.
- No layout jumps, overlap, inaccessible touch targets or horizontal overflow at 1440, 1024, 768, 430, 390 and 360px widths. No regression in film clipping/fade, narrative placement, CTA or other sections.
- Verify interaction at normal and reduced-motion settings, viewport pause/resume and final settled state. Run production build. Provide rendered desktop/mobile before/after screenshots and results of tests actually performed. Report limitations if full rendering is unavailable; do not claim untested behavior.
- Commit this targeted implementation separately. No additional redesign or unrelated refinements.

Design principle: the story should attract attention; the controls should be available without demanding it.

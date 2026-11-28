---
name: apex-animations
description: Direct and render original animations entirely in code. Use for illustrated cartoons, character acting, mechanical or graphic explainers, motion graphics and code-only animated films, including storyboards, motion tests, sound and revisions.
---

# Apex Animations

Turn a brief into a directed performance. Build the artwork, movement, effects and requested sound locally in code. Keep editable film sources with the output. Choose the visual language from the brief. When style is undecided and the choice affects the work, show a concrete choice or ask. Cozy Storytelling (A4) and softly painted, cel-shaded landscapes (A8) are available directions.

For shaded 2D anime work, apply the [cel painting and lighting guide](references/cel-painting.md) to the look frame and moving scene.

## Direct the film

1. Establish the audience, message or emotional change, duration, framing and sound. Honor decisions already made. For a new film develop an outline, an audio plan and a timed storyboard. If the user requests approval, stop at their specified point. For a small loop, a short beat sheet is enough.
2. Give each shot an observable change. Record its duration, framing, entering pose or state, action, reaction, exit state and sound cue. Check total duration, screen direction, recurring design details and prop ownership across cuts. Choose cuts for a reveal, reaction, comparison or change of scale. Allow an important action to finish in frame.
3. Build the look at delivery size. Design hero silhouettes, expressions, materials, palette, near/middle/far staging and light direction. Inspect representative frames at their actual viewing size. For portrait delivery recompose the shot and labels. See [craft and review](references/craft.md) for character, mechanism and graphics decisions.
4. Animate the highest-risk interaction early. Define shared event times and world-space contact points. Derive picture, sound, attachments and camera from them. Render the approach, contact and release with handles on either side. Fix what reads incorrectly before extending the technique to the full sequence.
5. Render with the [portable runtime](references/runtime.md). Keep each film in its own project directory. Use the bundled examples for implementation patterns and author the visual designs and timing for the new brief. Preserve reproducibility when seeking directly to any frame.
6. Review the encoded result. Inspect contact and cut frames, review normal-speed timing, check sound and full decode, then repair and recheck the same moments. State which checks were actually performed. Deliver the playable film and its editable sources; for planning-only requests deliver the requested plan.

For Stickman Director style IDs A1–A8 or B1–B8, read [code art directions](references/stickman-directions.md). Apply the chosen design and motion principles to the original cast.

## Audio

Use the [audio workflow](references/audio.md) for original stereo scores with the bundled Animation Studio synthesizer, timed effects, and mixing narration. The portable renderer also supports simple mono cues.

## Narration

For narrated films, follow the user's voice direction and use local Chatterbox by default when it is available. Chatterbox can synthesize directly from the script with its built-in voice. If the user supplies a reference recording, use it as an audio prompt and keep the same voice across takes. Check an opening passage for pacing and pronunciation, then time the storyboard, cuts, and sound cues against the generated takes. Keep the editable voice takes with the film. If Chatterbox is unavailable, tell the user before substituting a different voice engine.

## Example routes

- [Dusk Bell](examples/dusk-bell.cjs) demonstrates an illustrated actor, a two-link reach, timed contact and release, layered procedural scenery, camera easing and a synthesized chime.
- [Press](examples/press.cjs) demonstrates constrained movement between a rotating crank and a sliding piston.
- [Queue](examples/queue.cjs) demonstrates stable identities, an ordered transition, count and labels for a graphic explanation.

## Credits

The bundled deterministic math helpers come from Afaq Rashid’s MIT-licensed Claude Animation Studio. Its shared score and frame-addressable workflow informed this design. The Stickman Video Director workflow informed the brief, storyboard, continuity and delivery review. [Source details](references/credits.md)

# Apex Animations

Apex Animations is a Codex skill for making original animated shorts, character scenes, and explainers entirely in code. JavaScript draws the artwork and drives movement, camera, and effects. It can also synthesize sound against the same timeline.

## How two skills shaped Apex

- **Stickman Video Director** shaped how Apex plans and reviews a film. It starts with a story outline, audio plan, and timed storyboard. Each shot has a purpose, a visible action, and a continuity check. Apex also adapts its A1–A8 and B1–B8 style directions for original characters and code-drawn scenes. [Stickman Video Director](https://github.com/kaomei/stickman-video-director) · [Adapted style directions](references/stickman-directions.md)
- **Claude Animation Studio**, by Afaq Rashid, shaped how Apex builds a film in code. A shared clock drives picture and sound, and a frame can be drawn directly from its timestamp. Apex bundles the studio’s MIT-licensed deterministic math helpers. The *Arlo & Biscuit* production was a case study in layered scenery, character staging, and reviewing specific moments. [Claude Animation Studio](https://github.com/i-afaqrashid/claude-animation-studio) · [Arlo & Biscuit](https://github.com/apexartistx/Arlo-Biscuit) · [Credits and license](references/credits.md)

Apex brings those ideas together in an original renderer and editable scenes. In [Dusk Bell](examples/dusk-bell.cjs), a fox’s paw reaches for a ring, the pull moves the bell cord, and the chime lands on the same cue as the strike. You can render just that moment to check the grip before exporting the whole animation. The other examples cover a [mechanical press](examples/press.cjs) and a [queue explainer](examples/queue.cjs).

## Watch the examples

- [The Long Way Home](https://github.com/apexartistx/apex-animations/releases/download/video-examples/The-Long-Way-Home.mp4) follows a boy and a lamb from a meadow into a village.
- Dusk Bell shows a fox pulling a bell cord. [Original](https://github.com/apexartistx/apex-animations/releases/download/video-examples/Dusk-Bell.mp4) · [Shaded edition](https://github.com/apexartistx/apex-animations/releases/download/video-examples/Dusk-Bell-Shaded.mp4)
- The Valley Answers tells one story in six art styles. [Side-by-side comparison](https://github.com/apexartistx/apex-animations/releases/download/video-examples/The-Valley-Answers-Six-styles.mp4) · [All six individual editions](https://github.com/apexartistx/apex-animations/releases/tag/video-examples)
- Two shorter demonstrations show constrained movement and graphic explanation. [Mechanical press](https://github.com/apexartistx/apex-animations/releases/download/video-examples/press.mp4) · [Queue explainer](https://github.com/apexartistx/apex-animations/releases/download/video-examples/queue.mp4)

## Try it locally

Place this repository in your project at `.agents/skills/apex-animations`. In Codex, ask to use **Apex Animations** for your scene. The skill entry point is [SKILL.md](SKILL.md).

To render the example, run these commands from the skill folder with Node.js 20 or later and FFmpeg installed:

```sh
npm install
node runtime/render.cjs examples/dusk-bell.cjs bell.mp4
```

Use a fresh output filename for each render. See the [renderer guide](references/runtime.md) for FFmpeg setup, still frames, and short previews.

## The Long Way Home

A 30-second example follows a boy and a lamb through a meadow and into a village. The scene draws the cast and scenery in code and synthesizes music and footsteps on the same timeline. [Browse the example source](examples/the-long-way-home.cjs)

```sh
node runtime/render.cjs examples/the-long-way-home.cjs long-way-home.mp4
```

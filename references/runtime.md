# Portable local renderer

Requires Node.js 20+, the pinned Canvas dependency in package.json and FFmpeg with H.264 and AAC. In the unpacked skill folder run `npm install` once (Windows PowerShell may need `npm.cmd install`). FFmpeg may be on PATH, or set FFMPEG to its executable path. Rendering itself runs offline. Copy an example scene into a film project, give it a new name and replace its cast, scoring and staging.

Run from the skill directory. Output names must be new. Source and output paths may point outside the skill.

```text
node runtime/render.cjs examples/dusk-bell.cjs bell.mp4
node runtime/render.cjs examples/dusk-bell.cjs contact.png 2.45
node runtime/render.cjs examples/dusk-bell.cjs pull-test.mp4 1.5 3.5
```

A CommonJS scene exports width, height, fps, duration (seconds), and draw(ctx, t, api, state). Use positive even output dimensions and an integer frame rate. Optional prepare(api) returns cached scenery or other deterministic state. Optional sample(t) supplies mono audio amplitude at time t, sampled at 48 kHz. A scene without sample produces a silent video stream. Calculate events once as named constants in the scene or import a shared score file. For long films author each shot in its own module and dispatch from the scene by timestamp. The adapter currently buffers the soundtrack in memory. For stereo music or a mix with narration, see the [audio guide](audio.md).

api includes createCanvas, Path2D, seeded mulberry32, keys(t, [[time,value], ...]), camera(ctx,width,height,x,y,zoom,draw) and limb(root,goal,upper,lower,bend). Camera x/y are the world point placed at frame center. limb returns joint and tip and clamps unreachable goals. Compile frequently drawn paths or bake static scenery in prepare when the composition becomes expensive.

Frame n is evaluated at n/fps. Clip ranges include the first frame at or after the start and end before the end time. A PNG is evaluated at the exact requested time. Use a frame-aligned time when checking the exact pose in an MP4. Keep clocks, seeded textures and movement independent of prior draws.

To export the skill, zip the apex-animations folder including SKILL.md, examples, runtime, vendor, references and package.json. Exclude node_modules and rendered films. Install the dependency after unpacking on a different machine. To archive a film separately keep its scene, all local imports, the skill version or bundled runtime, and final media together.

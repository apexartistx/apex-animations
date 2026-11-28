# Music, effects and narration

Use one timeline module for picture cuts, musical entrances and sound effects. For a quick cue, the portable renderer accepts a mono 48 kHz sample function. For stereo music, use the bundled [Animation Studio synthesizer](../vendor/animation-studio/) and make a separate WAV. The example makes its score without an external music service, sample library or Canvas dependency.

```sh
node examples/stereo-score.cjs score.wav
```

Keep composition separate from synthesis. Write the melody, chord progression, tempo changes and impact times for the current film. Add notes to a stereo `Bus` with instrument functions such as `pluck`, `marimba`, `musicBox`, `epiano` and `padNote`. Use another bus for ambience or a reverb send. Keep all buses the same length as the picture. Preserve the editable score and re-render when cues change.

For narration, generate short dry takes and keep the script and source takes alongside the film. Use one consistent narrator, following the voice direction in [SKILL.md](../SKILL.md). Inspect a sample before committing to the timing. Convert the takes to a common sample rate, trim excess head and tail silence, and check where each line actually ends. Leave breathing space around a reveal or contact. Place takes on a centered voice bus and lower music and ambience during each spoken line. The bundled mix module also provides `duck` for level-based sidechain control. Keep captions editable and derive their timings from the same take placements.

Export the finished stereo mix as a 48 kHz WAV. Mux it against the encoded picture without re-encoding the artwork:

```sh
ffmpeg -i picture.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -movflags +faststart film.mp4
```

Use matching picture and audio durations. Decode the exported movie, check the audio has headroom and measure loudness, then listen for pronunciation, balance and timing when playback is available. Peak and decode checks cannot establish how the voice sounds.

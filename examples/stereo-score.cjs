const fs = require('node:fs');
const path = require('node:path');
const { SR, Bus, reverb } = require('../vendor/animation-studio/audio/dsp.js');
const I = require('../vendor/animation-studio/audio/instruments.js');
const mix = require('../vendor/animation-studio/audio/mix.js');

// An eight-second phrase with a wood accent at the intended picture cue.
const duration = 8;
const contact = 4.5;
const score = [
  { at: .18, chord: [50, 57, 64, 66], melody: [69, 66, 64] },
  { at: 2.22, chord: [47, 54, 57, 62], melody: [66, 69, 71] },
  { at: 4.26, chord: [43, 50, 57, 59], melody: [74, 71, 69] },
  { at: 6.30, chord: [50, 57, 64, 66], melody: [66, 64, 62] }
];
const output = process.argv[2];
if (!output || path.extname(output).toLowerCase() !== '.wav' || fs.existsSync(output)) {
  throw new Error('Supply a new .wav output path.');
}
const dry = new Bus(duration * SR);
const send = new Bus(duration * SR);
for (const { at, chord, melody } of score) {
  for (const pitch of chord) {
    const { L, R } = I.padNote(pitch, 2.15, { attack: .38, cutoff: 1250 });
    dry.addStereo(L, R, at, .13);
  }
  melody.forEach((pitch, index) => {
    const pluck = I.pluck(pitch, { decay: .42, cutoff: 2900 });
    const time = at + .14 + index * .52;
    const pan = [-.22, .16, -.05][index];
    dry.addMono(pluck, time, .26, pan);
    send.addMono(pluck, time, .15, pan);
  });
}
dry.addMono(I.marimba(74, { decay: .55 }), contact, .22);
const wet = reverb(send, { room: .68, damp: .55 });
const stereo = mix.mixdown({ dry, wet }, { dry: 1, wet: .65 });
mix.highpass(stereo, 36);
mix.fadeOut(stereo, 7.1, duration);
const result = mix.master(stereo, .8, .76, { lufs: -19 });
mix.writeWav(output, stereo);
console.log('Rendered ' + duration + ' seconds at ' + result.lufs.toFixed(1) + ' LUFS.');

// node runtime/render.cjs scene.cjs output.mp4 [fromSeconds toSeconds]
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawn, spawnSync} = require('node:child_process');
const {once} = require('node:events');
const {createCanvas, Path2D} = require('@napi-rs/canvas');
const api = {...require('./stage.cjs'), createCanvas, Path2D};
const encoder = process.env.FFMPEG || 'ffmpeg';

function sound(scene, from, duration, file) {
  const rate = 48000, count = Math.round(duration * rate);
  const wav = Buffer.alloc(44 + count * 2);
  wav.write('RIFF'); wav.writeUInt32LE(wav.length - 8, 4); wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(rate, 24); wav.writeUInt32LE(2 * rate, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36);
  wav.writeUInt32LE(count * 2, 40);
  for (let i = 0; i < count; i++) {
    const value = scene.sample(from + i / rate);
    if (!Number.isFinite(value)) throw Error('Invalid sound sample at ' + i);
    wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, value)) * 32767), 44 + 2 * i);
  }
  fs.writeFileSync(file, wav);
}
async function run() {
  const [source, dest, start, end] = process.argv.slice(2);
  if (!source || !dest) throw Error('Supply a scene file and a new .png or .mp4 output path.');
  const target = path.resolve(dest), ext = path.extname(target).toLowerCase();
  if (!['.mp4','.png'].includes(ext) || fs.existsSync(target)) throw Error('Use a new .png or .mp4 output filename.');
  const scene = require(path.resolve(source));
  const {width, height, fps, duration} = scene;
  const from = Number(start ?? 0), to = Number(end ?? duration);
  if (![width,height,fps].every(n => Number.isInteger(n) && n > 0) || width % 2 || height % 2 ||
    ![from,to,duration].every(Number.isFinite) || from < 0 || from >= to || to > duration) throw Error('Invalid dimensions, rate or time range.');
  const canvas = createCanvas(width,height), ctx = canvas.getContext('2d');
  const state = scene.prepare?.(api);
  function draw(t) {
    ctx.save();
    try {ctx.clearRect(0,0,width,height); scene.draw(ctx,t,api,state);} finally {ctx.restore();}
  }
  fs.mkdirSync(path.dirname(target), {recursive:true});
  if (ext === '.png') {draw(from); fs.writeFileSync(target, canvas.toBuffer('image/png'), {flag:'wx'}); return;}
  const info = spawnSync(encoder,['-version'],{encoding:'utf8'});
  if (info.status !== 0) throw Error('FFmpeg unavailable. Set FFMPEG to its executable. ' + (info.error?.message || ''));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'apex-film-'));
  try {
    const first = Math.ceil(from * fps - 1e-9), last = Math.ceil(to * fps - 1e-9);
    if (last <= first) throw Error('Range contains no frame.');
    const args = ['-hide_banner','-loglevel','error','-f','rawvideo','-pixel_format','rgba','-video_size',width+'x'+height,'-framerate',String(fps),'-i','pipe:0'];
    if (scene.sample) {
      const wav = path.join(tmp,'sound.wav');
      sound(scene,first / fps,(last-first) / fps,wav);
      args.push('-i',wav,'-c:a','aac','-b:a','160k');
    }
    const movie = path.join(tmp,'movie.mp4');
    args.push('-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',movie);
    const child = spawn(encoder,args,{stdio:['pipe','ignore','inherit']});
    const finished = once(child,'close');
    child.stdin.on('error', () => {});
    try {
      for (let frame=first;frame<last;frame++) {
        draw(frame/fps);
        const rgba = Buffer.from(ctx.getImageData(0,0,width,height).data.buffer);
        await new Promise((resolve,reject)=>child.stdin.write(rgba,e=>e?reject(e):resolve()));
      }
      child.stdin.end();
      const [status] = await finished;
      if (status !== 0) throw Error('FFmpeg exited with status '+status);
      fs.copyFileSync(movie,target,fs.constants.COPYFILE_EXCL);
    } finally {if (child.exitCode === null && child.signalCode === null) {child.kill(); await finished;}}
  } finally {fs.rmSync(tmp,{recursive:true,force:true});}
}
run().catch(e=>{console.error(e.message);process.exitCode=1;});

// Usage: node render.js <page.html> <out.mp4> [--fps 30] [--stills 1,5,9 --dir out/]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'); const fs = require('fs');
const args = process.argv.slice(2);
const page_ = path.resolve(args[0]), out = args[1];
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const fps = +opt('--fps', 30), stills = opt('--stills'), dir = opt('--dir', '.');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
  await p.goto('file://' + page_); await p.evaluate(() => window.ready);
  const total = await p.evaluate(() => window.TOTAL);
  console.log('timeline', JSON.stringify(await p.evaluate(() => window.timeline())), 'total', total.toFixed(1) + 's');
  const grab = async T => Buffer.from((await p.evaluate(T => { renderFrame(T); return document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1]; }, T)), 'base64');
  if (stills) {
    fs.mkdirSync(dir, { recursive: true });
    for (const T of stills.split(',').map(Number)) fs.writeFileSync(path.join(dir, `still_${String(T).padStart(6, '0')}.jpg`), await grab(T));
  } else {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart',
      '-c:a', 'aac', '-b:a', '128k', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const N = Math.ceil(total * fps);
    for (let f = 0; f < N; f++) {
      const buf = await grab(f / fps);
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log(`frame ${f}/${N}`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close();
})();

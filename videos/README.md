# Unicol Glue Line — video series

- `EP01_*_Script.md/.docx` — Episode 1 (membrane pressing, Nunipur 7029): narration script, storyboard and TDS fact check.
- `EP02_*_Script.md` — Episode 2 (edge banding, Unibord 607M EVA hot melt): script only; animation not built yet.
- `engine/ep01.html` — the animation, drawn frame by frame in code (no stock footage).
- `engine/render.js` — renders it to MP4 with Playwright + ffmpeg.
- `assets/` — Unicol logo and open-licence fonts (Barlow Condensed, Source Sans 3; SIL OFL).

Render: `cd engine && node render.js ep01.html ../out/EP01.mp4`
Preview stills: `node render.js ep01.html x --stills 5,30,60 --dir ../out/stills`

Scene timing is estimated from the narration word count until the recorded voice files arrive;
then each scene's duration is set to its recording and the audio is mixed in.

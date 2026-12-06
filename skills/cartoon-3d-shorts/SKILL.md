---
name: cartoon-3d-shorts
description: Makes a 3D cartoon escalation short (9:16, 45-64s) in the style of high-retention 2.5D cutaway shorts, entirely in code with three.js. Features 2.5D dollhouse room and underground Voronoi dirt cutaways, modern cartoon characters, 1-word color-highlighted center captions, projected 2D SVG emojis and leader-line callouts, Kokoro 3.6+ WPS narration, and synthesized foley SFX + BGM mastered to -14 LUFS.
---

# /cartoon-3d-shorts

Production-house 3D cartoon short engine built on `three.js` + headless Chrome + Kokoro TTS + Parakeet word timings + `ffmpeg`.

## Style Spec (Measured from Reference Shorts)
- **Format**: 9:16 vertical (`720x1280` render -> `1080x1920` Lanczos upscale), `30 fps`, `-14 LUFS` master.
- **Pacing**: **3.45–3.85 words/sec** with `<1%` dead air (`GAP = 0.12s`, Kokoro `speed = 1.24`).
- **Script Formula**: `"If you [action]..., you have a [concept]."` → 6–8 alternating `"But [flaw]... / So, you [DIY fix]..."` cycles → `"Then..."` false victory → ironic backfire twist.
- **Captions**: **1 word at a time**, centered (`top: 735px`), uppercase bold Montserrat with heavy black stroke (`9px`), color-coded (`#FFFFFF` default, `#FFD400` action/prop, `#FF4B4B` danger, `#4ADE80` success).
- **2D Overlays (`src/overlay.js`)**: Inline vector SVG emojis (no system emoji font dependency), leader-line callouts, `✓`/`✗` stamps, sound-wave arcs, and comic badges (`WOOF!`, `BEEP!`, `SNAP!`) projected from 3D world coordinates via `projectTo2D()`.
- **Camera**: Subtle continuous micro-drift (`microDrift()`) or tracking on every shot—no frozen frames.

## Pipeline
1. Write `script.json` (array of sentences, ~200–235 words for ~60 s).
2. Generate VO + timings:
   ```bash
   "$PY" "$SKILL_DIR/../stick-figure/engine/tools/tts_kokoro.py" am_michael 1.24
   cp audio/vo_kokoro.wav audio/vo.wav
   "$PY" "$KIT/words.py" audio/vo.wav script.json
   python3 captions.py audio/vo.words.json > src/captions.js
   ```
3. Write `audio/sfx.json` and mix audio:
   ```bash
   "$PY" build_audio.py <duration>
   ```
4. Build shots in `src/shots.js` using `src/world.js` (`makeCutawayBedroom`, `makeConcreteRoomBox`, `makeDesk`, `makeTestPaper`, `makeMop`, `makeDog`, `makeBackyard`) and `src/human.js` (`'kid'`, `'hoodie'`, `'mom'`, etc.).
5. Inspect stills (`node render.mjs stills 2.0,19.5,55.5 stills`), then render & mux:
   ```bash
   node render.mjs video silent.mp4 30
   ffmpeg -y -i silent.mp4 -i audio/master.wav -map 0:v -map 1:a -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest out.mp4
   ```

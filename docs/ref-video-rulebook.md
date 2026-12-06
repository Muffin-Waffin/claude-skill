# Reference Video Style Rulebook & Recreation Blueprint

Measured across all 10 videos in [`ref videos/`](file:///home/xon/claude-animation-skills/ref%20videos) using `ffprobe`, `ffmpeg` (`signalstats`, `ebur128`, `silencedetect`, scene-cut & 30fps frame-diff analysis), full audio transcription, and visual frame inspection.

---

## 1. Master Metrics Table (All 10 Videos)

All 10 videos are **720×1280 (9:16)**, **30.00 fps**, H.264, AAC 44.1 kHz stereo, normalized to **-14.1 to -14.2 LUFS**.

| Video | Topic | Duration | Words | WPS (WPM) | Scene Cuts / Shots | Avg Shot | YAVG | SATAVG | Silence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Video-10388.mp4` | Secret room under bed (failed test) | 59.19s | 204 | **3.45** (207) | 34 / 35 | 1.69s | 155.6 | 25.6 | 0.67s |
| `Video-15885.mp4` | Piggy bank backyard vault | 62.72s | 236 | **3.76** (226) | 27 / 28 | 2.24s | 97.5 | 32.1 | 0.00s |
| `Video-40003.mp4` | Tunnel to girlfriend next door | 62.27s | 232 | **3.73** (224) | 33 / 34 | 1.83s | 93.3 | 30.2 | 0.68s |
| `Video-62089.mp4` | Secret closet room behind mirror | 62.30s | 242 | **3.88** (233) | 28 / 29 | 2.15s | 78.9 | 24.6 | 0.20s |
| `Video-6300.mp4` | Lil bro-proof PS5 room | 64.02s | 231 | **3.61** (217) | 33 / 34 | 1.88s | 99.9 | 25.0 | 0.32s |
| `Video-73674.mp4` | Sneak GF in window / teddy bear | 51.22s | 193 | **3.77** (226) | 33 / 34 | 1.51s | 119.8 | 28.0 | 0.00s |
| `Video-86857.mp4` | Skip school for GTA 6 | 48.39s | 153 | **3.16** (190) | 26 / 27 | 1.79s | 117.0 | 20.0 | 0.33s |
| `Video-93122.mp4` | Ex hidden in chimney / fireplace | 62.09s | 236 | **3.80** (228) | 28 / 29 | 2.14s | 123.9 | 28.4 | 0.00s |
| `Video-93972.mp4` | WWII Wooden Horse POW escape | 61.48s | 205 | **3.33** (200) | 14 / 15 | 4.10s | 81.5 | **8.9** | 0.00s |
| `Video-98450.mp4` | Secret pizza pulley drive-thru | 64.13s | 240 | **3.74** (224) | 33 / 34 | 1.89s | 89.7 | 27.9 | 0.00s |

### Two Sub-Formats Identified
1. **Sub-Format A (9/10 videos — Fictional "Secret Room / Escalation Comedy")**:
   - **Runtime**: 48–64 s (sweet spot **59–64 s**).
   - **Pacing**: **3.45–3.88 WPS** (avg **3.70 WPS**, ~230 words/min), **0.00–0.68 s** total dead air (<1%).
   - **Cuts**: **27–35 shots** (hard cut every **1.5–2.2 s**).
   - **Saturation**: High (`SATAVG` **20.0–32.1**), bright cartoon interiors.
   - **Captions**: Center-screen, **1 word at a time**, ALL-CAPS bold sans-serif with thick black outline + color-coded emphasis.
2. **Sub-Format B (`Video-93972.mp4` — Historical Explainer + Humor)**:
   - **Runtime**: 61.48 s, **3.33 WPS** (205 words).
   - **Cuts**: Only **14 hard cuts**; uses continuous lateral camera tracking & day-to-night time-lapse (**64.3%** of frames in active camera motion vs. **15–19%** in Sub-Format A).
   - **Saturation**: Desaturated gritty palette (`SATAVG` **8.9**).
   - **Captions**: Lower-third/bottom-center, **1 word at a time**, sentence-case, paired with documentary HUD frames, title banners, and animated day counters.

---

## 2. 30fps Frame-to-Frame Motion Measurements

Measured on 90×160 grayscale luma diffs across every consecutive frame:
- `Video-10388.mp4` (1,772 frames): **11.0%** still (`MAD < 0.8`), **67.5%** micro-motion/slow push (`0.8–3.5`), **19.3%** active motion (`3.5–25`).
- `Video-6300.mp4` (1,917 frames): **25.2%** still, **58.1%** micro-motion, **14.7%** active motion.
- `Video-93972.mp4` (1,841 frames): **2.0%** still, **30.2%** micro-motion, **64.3%** active tracking/panning.

**Key takeaway**: Even in "static" shots, the camera or characters almost always have subtle micro-drift or idle motion—never let a shot sit completely frozen.

---

## 3. Script Formula (2nd-Person Escalation Engine)

1. **Hook (0–4 s)**:
   - `"If you [absurd/relatable DIY action] so [antagonist] can't [catch/stop you], you have a [labeled concept]."`
2. **"But / So" Loop (6–8 cycles, ~7 s each)**:
   - **`But` [physical/sensory flaw]** (water leak, hollow sound, light under door, smell, noise, weight collapse, sightline)
   - **`So, you` [over-engineered DIY fix]** (concrete lining, sand-filled trapdoor, two-way mirror, roof exhaust pipe, steel arches, egg-carton soundproofing)
3. **False Victory / Time Jump (~48–54 s)**:
   - `"Then, [antagonist checks and finds nothing]..."`
4. **Ironic Twist Payoff (55–64 s)**:
   - Either an overlooked flaw backfires (`dog follows treats back up the tube`, `controller is at 0% because bro hid under the bed`, `vault only holds $3.00`), or everyone else was doing the exact same thing (`4 pizza baskets`, `GF digging a tunnel too`, `teacher playing GTA 6`).

---

## 4. Visual, Camera & 2D Overlay Rules

### 3D World & Cutaways
- **2.5D Dollhouse Cross-Sections**: Slice front walls and floor slabs cleanly so the viewer sees **upstairs + underground** or **bedroom + secret room** in a single frame.
- **Textures**: Hardwood planks with dark grout, bright tile grids, red-orange brick with crisp white mortar, stylized Voronoi cracked-earth dirt texture for underground cross-sections.
- **Lighting**: Bright directional sunlight + soft shadows (`YMIN=0, YMAX=255` full dynamic range); warm interior glow vs. dark hallway contrast for light-leak gags.
- **Particles**: Stylized white spheres for dust/steam/soot puffs, translucent rising water planes, wavy white/pink/green lines for scent/gas/sound.

### Camera Shot Vocabulary
1. **2.5D Cross-Section Wide**: Establishes spatial relationship (e.g., mom upstairs / kid underground).
2. **Tight Mechanism Close-Up**: Shows the DIY fix (tracing signature on light table, magnet lock, pipe clamp).
3. **Low Floor-Level / Slit Shot**: Peeking under doors, light leaks, scratching paws.
4. **POV / Vignette**: Binoculars, looking through painting eye cutouts or teddy-bear button eyes.
5. **Exterior Wide Reveal**: Full house facade at dusk/night for the final twist.

### 2D Overlays (Rendered in Sync Over 3D)
- **Captions**: 1 word at a time, centered ~55–65% down (`Sub-Format A`), bold ALL-CAPS sans-serif, heavy black outline + drop shadow, color-coded emphasis (`#FFFFFF` default; `#FFD400` yellow, `#FF4B4B` red, `#38BDF8` cyan, `#4ADE80` green).
- **Floating Emojis**: Pop above 3D head positions (`😬`, `😫`, `🥳`, `😱`, `😳`, `🤔`, `😏`, `👀`, `❗`).
- **Leader-Line Callouts**: Thin white/yellow line + dot anchor + uppercase pill/text (`CONCRETE`, `WATERPROOF`, `LOOSE TILE`, `SAND`, `24 FT`).
- **Comic Stamps & Arcs**: Red `✗`, green `✓`, concentric sound-wave arcs, `BEEP!` / `WOOF!` / `SNAP!` text.

---

## 5. Audio & Sound Design Rules

- **Voiceover**: Brisk, conversational American male narrator at **3.5–3.8 WPS** with **<1% dead air** (tightly trimmed inter-sentence gaps).
- **Music**: Lighthearted, quirky pizzicato/marimba stealth-comedy loop tucked `-18` to `-22 dB` under the VO (or tense pulsing underscore for historical Sub-Format B).
- **Foley SFX**: Every visual action and overlay pop has a synchronized SFX (digging, ceramic crash, drill + snap, water gush, door creak, bark, cartoon pop/ding, final comedic sting).
- **Master**: `loudnorm=I=-14:TP=-1.5`.

---

## 6. Recreation Plan Using This Repo (`skills/zach-d-films`)

The existing [`skills/zach-d-films/engine/`](file:///home/xon/claude-animation-skills/skills/zach-d-films/SKILL.md) (Three.js + Playwright + Kokoro TTS + Parakeet `words.py` + `ffmpeg`) already has the right architecture. To match the `ref videos` style:

1. **1-Word Color Captions (`captions.py` + `index.html`)**: Set `maxw=1` in [`captions.py`](file:///home/xon/claude-animation-skills/skills/zach-d-films/engine/captions.py), center `#cap` around `top: 720px` (56% of 1280) with heavy `-webkit-text-stroke` + multi-offset `text-shadow`, and support per-word color classes.
2. **3.6–3.8 WPS Voiceover**: Run Kokoro at `speed=1.22–1.28` and strip silences `>0.12s` with `ffmpeg silenceremove` before running `kit/words.py`.
3. **2D SVG/DOM Overlay Layer (`main.js`)**: Project 3D world anchors (`pos.project(camera)`) to 2D screen coordinates for floating emojis, leader-line callouts, `✓`/`✗` stamps, and sound-wave arcs.
4. **Cutaway Room & Underground Builders (`props.js` / `textures.js`)**: Add `makeRoomCutaway()`, `makeUndergroundCutaway()` (with procedural Voronoi dirt texture), and `makeHouseExterior()`, plus casual character outfits in [`human.js`](file:///home/xon/claude-animation-skills/skills/zach-d-films/engine/src/human.js).
5. **Micro-Motion by Default**: Add subtle camera push/drift (`0.02–0.05` units/sec) and character idle breathing in every shot's `update(t)` so `0%` of shots feel frozen.
6. **SFX + Music Mixer**: Mix timestamped foley SFX + pizzicato background loop onto `vo.wav` via `ffmpeg` `adelay` + `amix` + `loudnorm=I=-14`.

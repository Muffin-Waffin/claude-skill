---
name: low-poly
description: Makes a PS1/N64-era low-poly 3D animation for a reel, in the style of "low poly shorts". Chunky low-resolution pixels, wobbly vertices, dithering, flat warm lighting and small yellow captions with a thin black outline. The built-in scene is a train platform: a dog sits and waits, a train brakes in and pulls away, and he is still there in the snow. Use when the user runs /low-poly or asks for a low-poly, PS1-style, retro 3D or "low poly shorts" animation.
---

# /low-poly

```
┌──────────────────────┐
│  [ SHIBUYA ]         │  pixel-font station sign (your names)
│  <EBISU  HARAJUKU>   │
│        ▟▙            │  a cream low-poly dog, sitting
│ ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬   │  yellow tactile strip
│  for almost 10 years │  small yellow caption, thin black outline
│ ═╪══╪══╪══╪══╪══╪═   │  the train passes here; snow after it
└──────────────────────┘
```

## First use
This skill's folder is the "Base directory" Claude Code shows when it loads it.
```bash
SKILL_DIR="<base directory of this skill>"
KIT=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","kit")))' "$SKILL_DIR")
SHORTS=$(python3 -c 'import os,sys;print(os.path.realpath(os.path.join(sys.argv[1],"..","..","claude-animated-shorts")))' "$SKILL_DIR")
[ -s "$KIT/vendor/gsap.min.js" ] && [ -d "$KIT/node_modules/three" ] || bash "$KIT/setup.sh"
[ -x "$KIT/.venv/bin/python" ] && [ -d "$KIT/models" ] || bash "$KIT/setup.sh" --voice
PY="$KIT/.venv/bin/python"
```
Needs ffmpeg, Node, and Python 3.9+.

## Full Short Workflow (Default when `/low-poly` is called)
Every `/low-poly` request produces a complete, social-ready 9:16 vertical short with **script, Kokoro voiceover, synthesized SFX + score, and PS1/N64 low-poly 3D video** stitched together:

1. **Script (`claude-animated-shorts` beat formula).**
   - Follow the `claude-animated-shorts` (`$SHORTS/SKILL.md`) story structure (~3.7 words/s, 30–65 s depending on the story): **Hook** (one-line surprising/sad/strange fact) → **Setting** (year, place) → **Escalation** (2–4 visual beats) → **Turn / Snap** → **Explanation / Detail** → **Callback twist**.
   - Check facts if it's a real story. Save `<name>.script.md` (or `script.txt`) and get user approval if requested, or proceed directly when the prompt is self-contained.
2. **Voiceover & Word Timings (Kokoro + Parakeet).**
   - Generate `audio/vo.wav` from the script using **Kokoro** (`kokoro-onnx` in `$KIT/.venv`, models in `$KIT/models/kokoro-v1.0.onnx` and `voices-v1.0.bin`).
   - Run `"$PY" "$KIT/words.py" audio/vo.wav <script.txt>` to generate `audio/vo.words.json` (`[{"w", "s", "e"}, ...]`) for exact beat and caption synchronization.
3. **Low-Poly 3D Scene (`template.html` + custom `<name>.html`).**
   - Copy `template.html` next to `<name>.lowpoly.json` and set `"template": "<name>.html"`, `"hold": <extra_seconds_to_match_vo>`.
   - Build the low-poly PS1/N64 scene (360×640 internal render upscaled 3× nearest-neighbour, vertex snapping + 15-bit Bayer dither, 16–64 px code-drawn pixel textures, small yellow lowercase captions with black outline at `top: 1272px`).
   - Time every camera cut/push, character/prop animation, and caption chunk in `renderAt(t)` to `audio/vo.words.json`.
   - Take quick snapshots with `hyperframes snapshot` to verify framing inside the Instagram safe area before the full render, then render `<name>.lowpoly.mp4` and generate `<name>.lowpoly.sheet.jpg`.
4. **Sound Effects & Underscore (`claude-animated-shorts/templates/audio/`).**
   - Copy/import the procedural audio modules from `$SHORTS/templates/audio/` (`sfx_gen.py`, `sfx.py`, `music.py`, `instruments.py`, `dsp.py`, `mix.py`, `timeline.py`).
   - Build an event table aligned to `audio/vo.words.json` and the scene's visual beats (footsteps, wind/snow ambience, bell/chime, train/station cues, emotional underscore ducked under the voice).
   - Render `audio/mix.wav` (48 kHz, exact video duration; standard mix: voice unchanged, SFX −6 dB, music ducked under voice).
5. **Final Stitch & QA.**
   - Mux video + mixed audio into `<name>.final.mp4` (`ffmpeg -y -i <name>.lowpoly.mp4 -i audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest <name>.final.mp4`).
   - Check `<name>.lowpoly.sheet.jpg` (subjects and captions inside the red safe frame) and hand over `<name>.final.mp4`.

## Quick 4.8s Clip Mode (optional)
If you only want the built-in 4.8s silent dog-at-the-station clip:

## Spec
```json
{"lines": ["he waited every day", "for almost 10 years"], "sign": "SHIBUYA", "prev": "EBISU", "next": "HARAJUKU", "snow": true}
```
- **`lines`**: line one shows from 0.3 s, line two from 2.6 s, just before the train clears.
- **`sign`**, **`prev`**, **`next`**: the station sign and the stations either side. A tiny pixel font, so letters, digits, spaces, dots and dashes only. Up to 10 characters print large, up to 20 small.
- **`snow`**: after the train passes, petals turn to falling snow and a little snow sits on the dog (time has passed). `false` keeps spring.
- **`hold`** (optional): extra seconds at the end. **`out`** (optional): the output path.

Timeline: the dog waits (0–1.2 s), the train hides him (1.2–2.67 s), he is revealed (2.67 s), and he turns his head down the platform (3.45–3.95 s). For a reel that shows only part of the clip, start around 2.75 s to open on the dog.

## Make another scene
Copy `template.html` next to the spec, set `"template": "my-scene.html"`, and change the models. Keep what makes the style:
- Render the scene at 360x640 and show it 3x with nearest-neighbour scaling.
- Snap vertices a little in the shader and dither the colours.
- Draw textures in code at 16–64 px with nearest filtering, and keep models to a few boxes, cones and cylinders.
- Use a wide lens close to the subject, and a small yellow caption about two thirds of the way down.

## Taste
- True, slightly sad or strange stories suit it: animals, history, odd facts.
- Named after the style of "low poly shorts" videos; not affiliated with any channel.

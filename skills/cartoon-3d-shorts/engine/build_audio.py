#!/usr/bin/env python3
"""Builds upbeat pizzicato BGM + synchronized foley SFX + mastered -14 LUFS mix.

Usage (from project dir, with kit/.venv/bin/python):
    python3 build_audio.py <duration_sec>
Reads:
    audio/vo.wav
    audio/sfx.json   (optional: list of {"t": float, "kind": str, "vol": float})
Writes:
    audio/master.wav
"""
import json, os, subprocess, sys
import numpy as np
import soundfile as sf

SR = 44100


def make_bgm(dur):
    n = int(dur * SR)
    y = np.zeros(n, dtype=np.float32)
    # Playful 128 BPM stealth-comedy pizzicato/marimba progression (C min / Ab / G)
    bpm = 128.0
    step = 60.0 / bpm / 2.0  # 8th note (~0.234s)
    notes = [261.63, 311.13, 392.00, 311.13, 246.94, 293.66, 392.00, 293.66,
             207.65, 261.63, 311.13, 261.63, 196.00, 246.94, 293.66, 349.23]
    rng = np.random.default_rng(7)
    t = 0.0
    idx = 0
    while t < dur:
        f = notes[idx % len(notes)]
        s0 = int(t * SR)
        ln = min(int(0.22 * SR), n - s0)
        if ln > 0:
            tt = np.arange(ln) / SR
            env = np.exp(-tt * 18.0) * (1.0 - np.exp(-tt * 280.0))
            tone = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt)) * env * 0.18
            y[s0:s0 + ln] += tone.astype(np.float32)
        # Soft bass pulse on downbeats
        if idx % 4 == 0:
            bln = min(int(0.18 * SR), n - s0)
            if bln > 0:
                tt = np.arange(bln) / SR
                benv = np.exp(-tt * 14.0)
                y[s0:s0 + bln] += (np.sin(2 * np.pi * (f * 0.5) * tt) * benv * 0.14).astype(np.float32)
        # Light shaker tick on offbeats
        if idx % 2 == 1:
            sln = min(int(0.03 * SR), n - s0)
            if sln > 0:
                tt = np.arange(sln) / SR
                y[s0:s0 + sln] += (rng.normal(0, 0.025, sln) * np.exp(-tt * 90.0)).astype(np.float32)
        t += step
        idx += 1
    return y


def synth_sfx(kind):
    rng = np.random.default_rng(abs(hash(kind)) % 10000)
    if kind == 'pop':
        tt = np.arange(int(0.12 * SR)) / SR
        f = 320 + 620 * np.exp(-tt * 28)
        return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 30) * 0.55
    if kind == 'ding':
        tt = np.arange(int(0.38 * SR)) / SR
        return (np.sin(2 * np.pi * 1046.5 * tt) + 0.4 * np.sin(2 * np.pi * 1568 * tt)) * np.exp(-tt * 10) * 0.4
    if kind == 'thud':
        tt = np.arange(int(0.24 * SR)) / SR
        f = 130 * np.exp(-tt * 14) + 42
        return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 16) * 0.75
    if kind == 'dig':
        tt = np.arange(int(0.22 * SR)) / SR
        noise = rng.normal(0, 0.4, len(tt))
        return noise * np.exp(-tt * 18) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * tt))
    if kind == 'drip':
        tt = np.arange(int(0.16 * SR)) / SR
        f = 750 + 950 * (tt / 0.16)
        return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 26) * 0.45
    if kind == 'creak':
        tt = np.arange(int(0.32 * SR)) / SR
        f = 240 + 60 * np.sin(2 * np.pi * 18 * tt)
        return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 7) * 0.35
    if kind == 'bark':
        tt = np.arange(int(0.18 * SR)) / SR
        f = 420 * np.exp(-tt * 9) + 190
        w = np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(4 * np.pi * f * tt)
        return np.tanh(w * 2.2) * np.exp(-tt * 16) * 0.55
    if kind == 'bad':
        tt = np.arange(int(0.32 * SR)) / SR
        return (np.sin(2 * np.pi * 185 * tt) + 0.5 * np.sin(2 * np.pi * 196 * tt)) * np.exp(-tt * 8) * 0.45
    if kind == 'sting':
        tt = np.arange(int(0.75 * SR)) / SR
        chord = sum(np.sin(2 * np.pi * f * tt) for f in (261.63, 311.13, 392.0, 523.25)) * 0.22
        return chord * np.exp(-tt * 3.5)
    # default whoosh
    tt = np.arange(int(0.2 * SR)) / SR
    return rng.normal(0, 0.25, len(tt)) * np.sin(np.pi * tt / 0.2)


def main():
    dur = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
    vo, vo_sr = sf.read('audio/vo.wav')
    if vo_sr != SR:
        subprocess.run(['ffmpeg', '-y', '-i', 'audio/vo.wav', '-ar', str(SR), '-ac', '1', 'audio/vo_44k.wav', '-loglevel', 'error'], check=True)
        vo, _ = sf.read('audio/vo_44k.wav')
    if vo.ndim > 1:
        vo = vo.mean(axis=1)

    n = max(int(dur * SR), len(vo))
    vo_pad = np.zeros(n, dtype=np.float32)
    vo_pad[:len(vo)] = vo.astype(np.float32)

    bgm = make_bgm(n / SR)[:n] * 0.26  # ~ -18 dB under VO
    sfx = np.zeros(n, dtype=np.float32)
    if os.path.exists('audio/sfx.json'):
        for ev in json.load(open('audio/sfx.json')):
            s0 = int(ev['t'] * SR)
            w = synth_sfx(ev.get('kind', 'pop')) * float(ev.get('vol', 0.8))
            ln = min(len(w), n - s0)
            if ln > 0 and s0 >= 0:
                sfx[s0:s0 + ln] += w[:ln].astype(np.float32)

    mix = np.clip(vo_pad * 0.95 + bgm + sfx * 0.65, -0.98, 0.98)
    sf.write('audio/mix_raw.wav', mix, SR)
    subprocess.run([
        'ffmpeg', '-y', '-i', 'audio/mix_raw.wav',
        '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7',
        'audio/master.wav', '-loglevel', 'error'
    ], check=True)
    print(f'Wrote audio/master.wav ({n/SR:.2f}s)')


if __name__ == '__main__':
    main()

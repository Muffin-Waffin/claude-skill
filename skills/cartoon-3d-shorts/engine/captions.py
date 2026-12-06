#!/usr/bin/env python3
"""Turns word timings into 1-word color-highlighted CAPTIONS for src/shots.js.

    python3 captions.py <voiceover.words.json>
"""
import json
import re
import sys

DANGER = {'but', 'fails', 'fail', 'mush', 'wet', 'drips', 'leak', 'wobbles', 'hollow', 'scratches', 'barks', 'barking', 'caught', 'dead', 'snaps', 'flooding', 'cracking', 'screams', 'f', 'no', 'never', 'wrong', 'trap'}
ACTION = {'so', 'secret', 'hidden', 'concrete', 'waterproof', 'sand', 'trapdoor', 'glowing', 'treats', 'tube', 'vault', 'steel', 'magnet', 'mirror', 'fan', 'pipe', 'laser', 'alarm'}
SUCCESS = {'solid', 'safe', 'silent', 'nothing', 'home', 'perfectly', 'dry', 'free'}


def pick_color(word):
    clean = re.sub(r'[^a-z0-9]', '', word.lower())
    if clean in DANGER:
        return '#FF4B4B'
    if clean in SUCCESS:
        return '#4ADE80'
    if clean in ACTION:
        return '#FFD400'
    return '#FFFFFF'


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    words = json.load(open(sys.argv[1]))
    print('export const CAPTIONS = [')
    for i, w in enumerate(words):
        txt = re.sub(r'[.,;:]+$', '', w['w']).replace("'", "\\'")
        col = pick_color(txt)
        end = f", {w['e'] + .25:.2f}" if i == len(words) - 1 else ''
        col_arg = f", '{col}'" if col != '#FFFFFF' or end else ''
        if end and col == '#FFFFFF':
            col_arg = ", '#FFFFFF'"
        print(f"  [{w['s']:.2f}, '{txt}'{col_arg}{end}],")
    print('];')
    print(f'export const DURATION = {words[-1]["e"] + .4:.2f};')


if __name__ == '__main__':
    main()

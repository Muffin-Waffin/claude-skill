#!/usr/bin/env bash
# Links every skill in skills/ into ~/.gemini/config/skills/ (so graph, map-route ... are discovered by Antigravity)
# and runs the one-time kit setup. Re-run it after a git pull to pick up new skills.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="${ANTIGRAVITY_SKILLS_DIR:-$HOME/.gemini/config/skills}"
mkdir -p "$DEST"
for d in "$ROOT"/skills/*/; do
  name=$(basename "$d")
  if [ -e "$DEST/$name" ] && [ ! -L "$DEST/$name" ]; then
    echo "skip $name: $DEST/$name already exists and is not a link"
    continue
  fi
  ln -sfn "${d%/}" "$DEST/$name"
  echo "linked /$name"
done
bash "$ROOT/kit/setup.sh" "$@"

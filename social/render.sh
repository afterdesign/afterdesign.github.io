#!/usr/bin/env bash
# Renderuje social/<nazwa>.html do PNG 1200x630: ./social/render.sh <nazwa> <plik.png>
# Wymaga Google Chrome.
set -euo pipefail
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT
"$chrome" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 \
  --allow-file-access-from-files --user-data-dir="$profile" --virtual-time-budget=3000 \
  --screenshot="$2" "file://$(cd "$(dirname "$0")" && pwd)/$1.html" 2>/dev/null

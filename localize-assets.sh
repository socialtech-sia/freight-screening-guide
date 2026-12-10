#!/usr/bin/env bash
# Run from the repo root AFTER a fresh clone and BEFORE `bun run build`, so the
# Lovable-CDN images (/__l5e/...) are pulled into public/assets and the imports
# resolve off-Lovable. Idempotent.
set -euo pipefail
PREVIEW="${LOVABLE_PREVIEW:-https://id-preview--e8b41937-cade-4c56-82aa-de8ad5afd39a.lovable.app}"
mkdir -p public/assets
for j in src/assets/*.asset.json; do
  url=$(python3 -c "import json;print(json.load(open('$j'))['url'])")
  fn=$(python3 -c "import json;print(json.load(open('$j'))['original_filename'])")
  # If the json still points at the CDN, fetch; otherwise assume already local.
  case "$url" in
    /__l5e/*) curl -fsSL "$PREVIEW$url" -o "public/assets/$fn" ;;
    *)        [ -f "public/assets/$fn" ] || curl -fsSL "$PREVIEW/__l5e/assets-v1/$(python3 -c "import json;print(json.load(open('$j'))['asset_id'])")/$fn" -o "public/assets/$fn" ;;
  esac
  python3 - "$j" "$fn" <<'PY'
import json,sys
p,fn=sys.argv[1],sys.argv[2]
d=json.load(open(p)); d["url"]="/assets/"+fn; json.dump(d,open(p,"w"),indent=2)
PY
  echo "localized $fn"
done
echo "Done. ${PREVIEW} used as source."

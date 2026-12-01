#!/usr/bin/env bash
# Builds the dashboard demo into dist/demo/: Gameplane's web/ at the commit in
# demo/gameplane-ref, built with `npm run build:demo` (Gameplane web/specs.md,
# "Website demo"). A static site with an in-browser mock API: no backend, no
# secrets, no network calls. Needs Node 24 and Go (the i18n compile step).
# Run after `npm run build`, which empties dist/.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
ref="$(tr -d '[:space:]' < "$root/demo/gameplane-ref")"
if ! [[ "$ref" =~ ^[0-9a-f]{40}$ ]]; then
  echo "demo/gameplane-ref must hold a full commit SHA, got: $ref" >&2
  exit 1
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
git -C "$work" init -q
git -C "$work" fetch -q --depth 1 https://github.com/GameplanePanel/Gameplane.git "$ref"
git -C "$work" checkout -q FETCH_HEAD

# Must match DEMO_PATH in src/config.ts.
export GAMEPLANE_DEMO_BASE="/demo/"
(cd "$work/web" && npm ci --no-audit --no-fund && npm run build:demo)

rm -rf "$root/dist/demo"
mkdir -p "$root/dist"
cp -R "$work/web/dist-demo" "$root/dist/demo"
test -f "$root/dist/demo/index.html" && test -f "$root/dist/demo/404.html" && test -f "$root/dist/demo/mockServiceWorker.js"
echo "demo built from GameplanePanel/Gameplane@$ref into dist/demo/"

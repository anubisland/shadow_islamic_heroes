#!/usr/bin/env bash
# Deploy the static site to https://heroes.elwazir.org (self-hosted Caddy on TrueNAS).
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG=heroes
HOST=admin@ssh.elwazir.org
DEST=/mnt/ZFS/elwazir-apps/www/$SLUG
SSH_CMD='ssh -o ProxyCommand="cloudflared access ssh --hostname %h"'

OUT=$(mktemp -d)
trap 'rm -rf "$OUT"' EXIT

# Only runtime files: index.html is self-contained; app.js/styles.css are not loaded.
cp index.html manifest.json sw.js "$OUT"/
cp -R icons assets "$OUT"/
find "$OUT" -name '.*' -prune -exec rm -rf {} +

[ -f "$OUT/index.html" ] || { echo "index.html missing; refusing to deploy" >&2; exit 1; }

# mktemp -d is 0700; make the tree world-readable so the Caddy container can serve it.
chmod -R u=rwX,go=rX "$OUT"

eval "$SSH_CMD" "$HOST" "mkdir -p '$DEST'"
rsync -az --delete -e "$SSH_CMD" "$OUT"/ "$HOST:$DEST/"
echo "Deployed to https://$SLUG.elwazir.org/"

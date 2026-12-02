#!/usr/bin/env bash
# ==============================================================================
# Incremental Server-Local Media Backup Script (for 1Panel Scheduled Task)
# Stores verified copies of all official images & audio in /opt/uika-media.
# Pass --images-only as first argument if you want to skip .m4a audio files.
# ==============================================================================
set -euo pipefail

APP_DIR="${UIKA_BACKUP_APP_DIR:-/opt/uika-backup/app}"
OUT_DIR="${UIKA_MEDIA_DIR:-/opt/1panel/www/sites/uika.cc/media}"
EXTRA_ARGS=("$@")

mkdir -p "$OUT_DIR"

if [ ! -f "$APP_DIR/scripts/backup-assets.mjs" ]; then
  echo "[uika-backup] Metadata not synced yet at $APP_DIR. Deploy once via GitHub Actions first."
  exit 1
fi

if command -v node >/dev/null 2>&1; then
  node "$APP_DIR/scripts/backup-assets.mjs" --out "$OUT_DIR" "${EXTRA_ARGS[@]}"
elif command -v docker >/dev/null 2>&1; then
  docker run --rm \
    -v "$APP_DIR:/app:ro" \
    -v "$OUT_DIR:/out" \
    node:22-alpine \
    node /app/scripts/backup-assets.mjs --out /out "${EXTRA_ARGS[@]}"
else
  echo "[uika-backup] Neither node nor docker found on host."
  exit 1
fi

/**
 * Unified Media Gateway (Origin <-> Self-Hosted Mirror Switcher)
 *
 * Configure via .env / .env.production:
 *   VITE_MEDIA_MODE=origin   (default: direct official / bdon.moe URLs)
 *   VITE_MEDIA_MODE=mirror   (prefer self-hosted backup under VITE_MEDIA_BASE, fallback to origin)
 *   VITE_MEDIA_BASE=/media   (local Nginx /media path or CDN origin like https://cdn.example.com/media)
 */

interface BackupManifest {
  version: number;
  generatedAt: string;
  totalFiles: number;
  map: Record<string, string>;
}

const MEDIA_MODE = (import.meta.env.VITE_MEDIA_MODE || 'origin').toLowerCase();
const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE || '/media').replace(/\/+$/, '');

let manifestMap: Record<string, string> | null = null;
let initPromise: Promise<void> | null = null;

export function isMirrorEnabled(): boolean {
  return MEDIA_MODE === 'mirror';
}

export function initMediaMirror(): Promise<void> {
  if (!isMirrorEnabled()) return Promise.resolve();
  if (initPromise) return initPromise;

  initPromise = fetch(`${MEDIA_BASE}/backup-manifest.json`, { cache: 'no-cache' })
    .then((res) => (res.ok ? (res.json() as Promise<BackupManifest>) : null))
    .then((data) => {
      if (data && data.map) {
        manifestMap = data.map;
      }
    })
    .catch(() => {
      // Silently fall back to origin URLs if mirror manifest is unavailable
      manifestMap = null;
    });

  return initPromise;
}

/**
 * Resolves an external asset URL to the self-hosted mirror when VITE_MEDIA_MODE=mirror
 * and the file exists in backup-manifest.json; otherwise returns the original URL.
 */
export function resolveMediaUrl(originUrl: string | undefined | null): string {
  if (!originUrl) return '';
  if (!isMirrorEnabled()) return originUrl;

  if (manifestMap && manifestMap[originUrl]) {
    return `${MEDIA_BASE}/${manifestMap[originUrl]}`;
  }

  // Deterministic direct mapping for assets.bdon.moe even before manifest resolves
  if (originUrl.startsWith('https://assets.bdon.moe/')) {
    const rel = originUrl.slice('https://assets.bdon.moe/'.length);
    return `${MEDIA_BASE}/bdon/${rel}`;
  }

  return originUrl;
}

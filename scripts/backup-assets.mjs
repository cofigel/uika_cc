#!/usr/bin/env node
/**
 * Incremental Media Backup Script for Uika / Doloris Character Chronicle
 *
 * Scans src/data/* for all referenced external images and .m4a audio files,
 * downloads only missing files into media-backup/ (git-ignored), and outputs
 * media-backup/backup-manifest.json for zero-code mirror switching.
 *
 * Usage:
 *   npm run backup:assets                # Incremental download all images & audio
 *   npm run backup:assets -- --dry-run   # Preview counts & paths without downloading
 *   npm run backup:assets -- --images-only  # Only backup images (skip .m4a audio)
 *   npm run backup:assets -- --out /path/to/media  # Custom output directory
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const imagesOnly = args.includes('--images-only');
const outIdx = args.indexOf('--out');
const OUT_DIR = outIdx !== -1 && args[outIdx + 1]
  ? path.resolve(args[outIdx + 1])
  : path.join(ROOT, 'media-backup');

const DATA_FILES = [
  'src/data/extra.ts',
  'src/data/collaborations.ts',
  'src/data/goods.json',
  'src/data/moenotes-profile.json',
  'src/data/moenotes-cards.json',
  'src/data/moenotes-extras.json',
  'src/data/moenotes-music.json',
  'src/data/moenotes-voices.json',
];

const MEDIA_EXT_RE = /\.(webp|png|jpg|jpeg|gif|svg|m4a|mp3|ogg|wav)(\?|$)/i;
const AUDIO_EXT_RE = /\.(m4a|mp3|ogg|wav)(\?|$)/i;

function collectMediaUrls() {
  const urls = new Set();
  for (const rel of DATA_FILES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    for (const m of text.matchAll(/https?:\/\/[^"'\`\s)]+/g)) {
      const u = m[0];
      if (!MEDIA_EXT_RE.test(u)) continue;
      if (imagesOnly && AUDIO_EXT_RE.test(u)) continue;
      urls.add(u);
    }
  }
  return [...urls].sort();
}

function toRelativeBackupPath(rawUrl) {
  const u = new URL(rawUrl);
  if (u.hostname === 'assets.bdon.moe') {
    const cleanPath = decodeURIComponent(u.pathname).replace(/^\/+/, '');
    return path.posix.join('bdon', cleanPath);
  }
  const hash = crypto.createHash('sha1').update(rawUrl).digest('hex').slice(0, 10);
  const baseName = path.posix.basename(u.pathname).replace(/[^a-zA-Z0-9._-]/g, '_') || 'asset';
  const hostSlug = u.hostname.replace(/[^a-zA-Z0-9.-]/g, '_');
  return path.posix.join('official', hostSlug, `${hash}-${baseName}`);
}

async function downloadWithRetry(url, destPath, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; UikaArchiveBackup/1.0)' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length === 0) throw new Error('Empty response body');
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.writeFileSync(destPath, buf);
      return buf.length;
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }
  return 0;
}

async function main() {
  const urls = collectMediaUrls();
  const imgCount = urls.filter((u) => !AUDIO_EXT_RE.test(u)).length;
  const audCount = urls.filter((u) => AUDIO_EXT_RE.test(u)).length;

  console.log(`[backup-assets] Discovered ${urls.length} unique media URLs (${imgCount} images, ${audCount} audio).`);
  console.log(`[backup-assets] Target directory: ${OUT_DIR}`);

  const entries = urls.map((url) => {
    const relPath = toRelativeBackupPath(url);
    const absPath = path.join(OUT_DIR, relPath);
    const exists = fs.existsSync(absPath) && fs.statSync(absPath).size > 0;
    return { url, relPath, absPath, exists };
  });

  const existing = entries.filter((e) => e.exists);
  const pending = entries.filter((e) => !e.exists);

  console.log(`[backup-assets] Already backed up: ${existing.length} | Pending download: ${pending.length}`);

  if (dryRun) {
    console.log('[backup-assets] --dry-run enabled; no files downloaded.');
    console.log('[backup-assets] Sample mappings:');
    entries.slice(0, 6).forEach((e) => console.log(`  ${e.relPath}  <--  ${e.url}`));
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  let downloaded = 0;
  let failed = 0;
  let downloadedBytes = 0;
  const CONCURRENCY = 6;

  for (let i = 0; i < pending.length; i += CONCURRENCY) {
    const batch = pending.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (item) => {
        try {
          const bytes = await downloadWithRetry(item.url, item.absPath);
          downloaded++;
          downloadedBytes += bytes;
          item.exists = true;
        } catch (err) {
          failed++;
          console.error(`  [FAIL] ${item.url} -> ${err.message}`);
        }
      })
    );
    const done = Math.min(i + CONCURRENCY, pending.length);
    if (done % 30 === 0 || done === pending.length) {
      console.log(`  Progress: ${done}/${pending.length} (ok: ${downloaded}, fail: ${failed})`);
    }
  }

  // Build manifest for all locally available backed-up files
  const urlMap = {};
  let totalBytes = 0;
  for (const item of entries) {
    if (fs.existsSync(item.absPath)) {
      const sz = fs.statSync(item.absPath).size;
      if (sz > 0) {
        urlMap[item.url] = item.relPath;
        totalBytes += sz;
      }
    }
  }

  const manifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    totalFiles: Object.keys(urlMap).length,
    totalBytes,
    map: urlMap,
  };

  const manifestPath = path.join(OUT_DIR, 'backup-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  console.log(
    `[backup-assets] Done! Downloaded ${downloaded} new files (${(downloadedBytes / 1024 / 1024).toFixed(2)} MB).`
  );
  console.log(
    `[backup-assets] Manifest written: ${manifestPath} (${manifest.totalFiles} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total).`
  );
  if (failed > 0) {
    console.warn(`[backup-assets] Warning: ${failed} file(s) failed to download. Re-run to retry.`);
    process.exitCode = 1;
  }
}

main();

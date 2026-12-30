#!/usr/bin/env node
/**
 * Data Integrity, Proxy Allowlist, i18n Completeness & Link Health Checker for UIKA.CC
 *
 * Checks:
 *  1. src/data/goods.json: unique IDs, zero duplicate imageUrls, required fields & searchAliases.
 *  2. src/data/collaborations.ts & src/data/lives.ts: unique IDs, valid ISO YYYY-MM-DD dates, local /images/ files exist.
 *  3. Image host allowlist alignment across vite.config.ts, deploy/1panel-openresty.conf, and all external image URLs.
 *  4. 5-language i18n placeholder consistency ({count}, {releases}, etc.) across zh-CN / zh-TW / ja / en / ko.
 *  5. (Online mode) HTTP 200 reachability of editorial & image URLs.
 *
 * Usage:
 *   npm run verify:data               # Full check including HTTP HEAD reachability
 *   npm run verify:data -- --offline  # Structural + allowlist + i18n validation only
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const offline = process.argv.includes('--offline');

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function checkTsRecords(relPath, idPrefix, dateFields) {
  let errs = 0;
  const txt = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  const ids = [...txt.matchAll(new RegExp(`id:\\s*'(${idPrefix}[^']+)'`, 'g'))].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) {
      console.error(`[DUPLICATE] ${relPath} duplicate id: ${id}`);
      errs++;
    }
    seen.add(id);
  }
  for (const field of dateFields) {
    for (const m of txt.matchAll(new RegExp(`${field}:\\s*'([^']+)'`, 'g'))) {
      if (!ISO_DATE_RE.test(m[1])) {
        console.error(`[DATE] ${relPath} invalid ISO date ${field}: ${m[1]}`);
        errs++;
      }
    }
  }
  // Verify local public/ images referenced in TS data files exist
  for (const m of txt.matchAll(/imageUrl:\s*'(\/images\/[^']+)'/g)) {
    const localFile = path.join(ROOT, 'public', m[1].slice(1));
    if (!fs.existsSync(localFile)) {
      console.error(`[MISSING ASSET] ${relPath} references missing file: public${m[1]}`);
      errs++;
    }
  }
  console.log(`[verify-data] ${relPath}: ${ids.length} records checked, ${errs} error(s).`);
  return errs;
}

function checkImageProxyAllowlists() {
  let errs = 0;
  const viteTxt = fs.readFileSync(path.join(ROOT, 'vite.config.ts'), 'utf8');
  const nginxTxt = fs.readFileSync(path.join(ROOT, 'deploy/1panel-openresty.conf'), 'utf8');

  const viteBlock = viteTxt.match(/ALLOWED_IMAGE_HOSTS\s*=\s*new Set\(\[([\s\S]*?)\]\)/);
  const viteHosts = new Set(viteBlock ? [...viteBlock[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []);

  const nginxMatch = nginxTxt.match(/\^https:\/\/\(([^)]+)\)\//);
  const nginxHosts = new Set(
    nginxMatch ? nginxMatch[1].split('|').map((h) => h.replace(/\\\./g, '.')) : []
  );

  for (const h of viteHosts) {
    if (!nginxHosts.has(h)) {
      console.error(`[PROXY SYNC] Host in vite.config.ts missing from deploy/1panel-openresty.conf: ${h}`);
      errs++;
    }
  }
  for (const h of nginxHosts) {
    if (!viteHosts.has(h)) {
      console.error(`[PROXY SYNC] Host in deploy/1panel-openresty.conf missing from vite.config.ts: ${h}`);
      errs++;
    }
  }

  // Check all external image hosts used in goods.json, collaborations.ts, extra.ts
  const dataFiles = ['src/data/goods.json', 'src/data/collaborations.ts', 'src/data/extra.ts'];
  const usedHosts = new Set();
  for (const f of dataFiles) {
    const txt = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of txt.matchAll(/(?:imageUrl|coverUrl|avatarUrl|img|fallbackImg)["']?\s*:\s*["'](https?:\/\/[^"']+)["']/g)) {
      usedHosts.add(new URL(m[1]).hostname);
    }
  }
  for (const h of usedHosts) {
    if (!viteHosts.has(h)) {
      console.error(`[PROXY ALLOWLIST] External image host not in ALLOWED_IMAGE_HOSTS: ${h}`);
      errs++;
    }
  }
  console.log(`[verify-data] Proxy allowlist check: ${viteHosts.size} allowed hosts, ${usedHosts.size} used hosts, ${errs} error(s).`);
  return errs;
}

function checkI18nPlaceholders() {
  let errs = 0;
  const locales = ['zh-CN', 'zh-TW', 'ja', 'en', 'ko'];
  const extractMap = (file) => {
    const txt = fs.readFileSync(path.join(ROOT, 'src/i18n/messages', `${file}.ts`), 'utf8');
    const map = new Map();
    for (const m of txt.matchAll(/(\w+):\s*(?:'([^'\\]*(?:\\.[^'\\]*)*)'|"([^"\\]*(?:\\.[^"\\]*)*)")/g)) {
      const key = m[1];
      const val = m[2] ?? m[3] ?? '';
      const placeholders = [...val.matchAll(/\{(\w+)\}/g)].map((p) => p[1]).sort();
      if (placeholders.length > 0) {
        const list = map.get(key) || [];
        list.push(placeholders.join(','));
        map.set(key, list);
      }
    }
    return map;
  };

  const base = extractMap('zh-CN');
  for (const loc of locales.slice(1)) {
    const cur = extractMap(loc);
    for (const [k, baseSig] of base.entries()) {
      const curSig = cur.get(k);
      if (!curSig || JSON.stringify(curSig) !== JSON.stringify(baseSig)) {
        console.error(`[I18N PLACEHOLDER] ${loc}.ts key "${k}" mismatch: expected ${JSON.stringify(baseSig)}, got ${JSON.stringify(curSig)}`);
        errs++;
      }
    }
  }
  console.log(`[verify-data] 5-locale i18n placeholder check: ${base.size} templated keys checked, ${errs} error(s).`);
  return errs;
}

async function main() {
  let errors = 0;

  // 1. Validate goods.json structure
  const goodsPath = path.join(ROOT, 'src/data/goods.json');
  const goods = JSON.parse(fs.readFileSync(goodsPath, 'utf8'));
  const seenIds = new Set();
  const seenImgs = new Map();

  for (const g of goods) {
    if (!g.id || !g.title || !g.imageUrl || !g.officialUrl) {
      console.error(`[SCHEMA] Missing required field in goods item: ${g.id || '(no id)'}`);
      errors++;
    }
    if (!g.searchAliases) {
      console.error(`[SCHEMA] Missing searchAliases in goods item: ${g.id}`);
      errors++;
    }
    if (seenIds.has(g.id)) {
      console.error(`[SCHEMA] Duplicate goods id: ${g.id}`);
      errors++;
    }
    seenIds.add(g.id);
    seenImgs.set(g.imageUrl, (seenImgs.get(g.imageUrl) || 0) + 1);
  }

  for (const [img, count] of seenImgs.entries()) {
    if (count > 1) {
      console.error(`[DUPLICATE] goods.json imageUrl appears ${count} times: ${img}`);
      errors++;
    }
  }

  console.log(`[verify-data] goods.json structural check: ${goods.length} items, ${errors} schema/duplicate error(s).`);

  // 2. Validate collaborations.ts & lives.ts
  errors += checkTsRecords('src/data/collaborations.ts', 'collab-', ['startDate', 'endDate']);
  errors += checkTsRecords('src/data/lives.ts', 'live-', ['date', 'endDate']);

  // 3. Validate image proxy allowlist alignment
  errors += checkImageProxyAllowlists();

  // 4. Validate 5-language i18n placeholder parity
  errors += checkI18nPlaceholders();

  // 5. Optional HTTP reachability check
  if (!offline) {
    const extraTxt = fs.readFileSync(path.join(ROOT, 'src/data/extra.ts'), 'utf8');
    const collabTxt = fs.readFileSync(path.join(ROOT, 'src/data/collaborations.ts'), 'utf8');
    const extraUrls = [...extraTxt.matchAll(/https?:\/\/[^"'`\s)]+/g)].map((m) => m[0]);
    const collabImgs = [...collabTxt.matchAll(/imageUrl:\s*'(https?:\/\/[^']+)'/g)].map((m) => m[1]);
    const checkUrls = [...new Set([...extraUrls, ...collabImgs, ...goods.map((g) => g.imageUrl)])];

    let bad = 0;
    const CONCURRENCY = 10;
    for (let i = 0; i < checkUrls.length; i += CONCURRENCY) {
      await Promise.all(
        checkUrls.slice(i, i + CONCURRENCY).map(async (u) => {
          try {
            const res = await fetch(u, {
              method: 'HEAD',
              headers: { 'User-Agent': 'Mozilla/5.0 (compatible; UikaArchiveVerify/1.0)' },
            });
            if (res.status !== 200) {
              bad++;
              console.error(`[HTTP ${res.status}] ${u}`);
            }
          } catch (err) {
            bad++;
            console.error(`[HTTP ERR] ${u} -> ${err.message}`);
          }
        })
      );
    }
    errors += bad;
    console.log(`[verify-data] HTTP health check: ${checkUrls.length} unique URLs checked, ${bad} failure(s).`);
  }

  if (errors > 0) {
    console.error(`[verify-data] FAILED with ${errors} error(s).`);
    process.exit(1);
  }
  console.log('[verify-data] ALL CHECKS PASSED.');
}

main();

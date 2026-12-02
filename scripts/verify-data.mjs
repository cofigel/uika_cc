#!/usr/bin/env node
/**
 * Data Integrity & Link Health Checker for Uika / Doloris Character Chronicle
 *
 * Checks:
 *  1. src/data/goods.json: unique IDs, zero duplicate imageUrls, required fields present.
 *  2. HTTP 200 reachability of all editorial URLs in src/data/extra.ts & src/data/goods.json.
 *
 * Usage:
 *   npm run verify:data               # Structural + HTTP check on goods.json & extra.ts
 *   npm run verify:data -- --offline  # Structural validation only (no network)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const offline = process.argv.includes('--offline');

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

  // 2. Collect editorial & goods URLs for HTTP health check
  if (!offline) {
    const extraTxt = fs.readFileSync(path.join(ROOT, 'src/data/extra.ts'), 'utf8');
    const extraUrls = [...extraTxt.matchAll(/https?:\/\/[^"'\`\s)]+/g)].map((m) => m[0]);
    const checkUrls = [...new Set([...extraUrls, ...goods.map((g) => g.imageUrl)])];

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

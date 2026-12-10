# UIKA.CC Archive Operations & Maintenance Guide

A lightweight operational playbook for keeping **UIKA.CC** (Misumi Uika / Doloris Archive) accurate, multi-lingual, and resilient against external link rot.

---

## 1. Data Sources & Update Cadence

| Domain | Source File(s) | Recommended Cadence | Verification Command |
| --- | --- | --- | --- |
| **In-Game Data** (cards, voices, songs, events, stories) | `data_source/moenotes-masterdata` → `src/data/moenotes-*.json` | Monthly (or after new Uika banner/event) | `npm run sync:data && npm run verify:data -- --offline` |
| **Official Merchandise** (Bushiroad Store, GSC, discs, prizes) | `src/data/goods.json` | Monthly / major release drops | `npm run verify:data -- --offline` |
| **Chronicle, Anime & Discography** | `src/data/extra.ts` | Major milestones (LIVEs, discs, anime) | `npx tsc --noEmit` |
| **Licensed Collaborations** (cafes, KTV, arcades, pop-ups, gear) | `src/data/collaborations.ts` | As announced (status auto-transitions by date) | `npx tsc --noEmit` |
| **5-Language UI Copy** (`zh-CN` / `zh-TW` / `ja` / `en` / `ko`) | `src/i18n/messages/*.ts` | When adding new sections or locales | `npx tsc --noEmit && npm run build` |

---

## 2. Collaboration Archiving & Lifecycle Policy

Each entry in `src/data/collaborations.ts` is classified along three axes:

1. **Category Sub-Column**
   - `cafe_ktv`: Theme cafes, karaoke rooms, dining tie-ins (JOYSOUND, SWEETS PARADISE, animate cafe, LAWSON China theme stores)
   - `arcade_cvs`: Amusement arcades, crane prizes, convenience stores (GiGO, LAWSON Japan, MOLLY.ONLINE, prize figures)
   - `popup_exhibition`: Pop-up stores, joint exhibitions, travel/brand tie-ins (JR Central Oshitabi, PARCO exhibitions, Harajuku pop-up, AMNIBUS / AGF)
   - `figure_gear`: High-end licensed figures & signature instruments (GSC Nendoroid, 3D framed statue, SCHECTER 7-string guitars)
2. **Automatic Lifecycle (`resolveCollabStatus`)**
   - Driven by ISO `startDate` / `endDate`: entries automatically move from **`upcoming` → `ongoing` → `archived`** as time passes without manual edits.
   - Use `statusOverride` only for open-ended made-to-order lines (e.g. SCHECTER guitars) or month-only TBD release windows.
3. **Link-Rot & Media Preservation (`archiveTier`)**
   - `permanent`: Long-lived official product pages (Bushiroad Store, Good Smile Company, SCHECTER, AMNIBUS).
   - `ephemeral`: Time-limited campaign pages (Lawson, GiGO, pop-ups, cafes) that typically expire months after closing. Always preserve full factual metadata (dates, venues, highlights) directly in `src/data/collaborations.ts`.

---

## 3. Media Backup & Same-Origin Proxy Rules

- **Incremental Backup**: `scripts/backup-assets.mjs` scans all data files (including `src/data/collaborations.ts` and `src/data/goods.json`) and downloads only newly added images/audio while maintaining `backup-manifest.json`.
- **Short-Lived Campaign Visuals**: When adding images from short-lived third-party campaign pages to `goods.json` or `collaborations.ts`, prefer either:
  1. Hosting a permanent backup copy under `/media/collab/` (zero link rot, zero CORS issues on wishlist share cards), or
  2. Ensuring the upstream image host is whitelisted in both `vite.config.ts` and `deploy/1panel-openresty.conf` (`/__img_proxy`).

---

## 4. Pre-Release Checklist

Before merging a feature branch into `main`:

```bash
npx tsc --noEmit
npm run build
npm run verify:data -- --offline
```

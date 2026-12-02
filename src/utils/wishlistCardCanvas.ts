import type { GoodsItem, Lang, PersonaMode } from '../data/types';
import { resolveMediaUrl } from './media';

export interface WishlistShareOptions {
  items: GoodsItem[];
  totalCatalogCount: number;
  theme: PersonaMode;
  lang: Lang;
  collectorName?: string;
  showPrice: boolean;
}

export interface WishlistShareResult {
  dataUrl: string;
  width: number;
  height: number;
  loadedImages: number;
  totalImages: number;
}

interface ThemePalette {
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  glowCenter: string;
  cardBg: string;
  cardStageBg: string;
  borderOuter: string;
  borderInner: string;
  gold: string;
  goldStrong: string;
  textPrimary: string;
  textMuted: string;
  quote: string;
}

const PALETTES: Record<PersonaMode, ThemePalette> = {
  doloris: {
    bgTop: '#160e20',
    bgMid: '#0d0914',
    bgBottom: '#07050a',
    glowCenter: 'rgba(223, 179, 104, 0.13)',
    cardBg: '#130e1c',
    cardStageBg: '#1a1426',
    borderOuter: 'rgba(223, 179, 104, 0.55)',
    borderInner: 'rgba(223, 179, 104, 0.22)',
    gold: '#dfb368',
    goldStrong: '#f5dca8',
    textPrimary: '#f6f0e4',
    textMuted: '#9f93ac',
    quote: '「我、悲しみを恐れるなかれ。」',
  },
  uika: {
    bgTop: '#fffdf7',
    bgMid: '#f7f1e3',
    bgBottom: '#ede2cd',
    glowCenter: 'rgba(184, 134, 43, 0.11)',
    cardBg: '#ffffff',
    cardStageBg: '#faf6ed',
    borderOuter: 'rgba(168, 122, 36, 0.52)',
    borderInner: 'rgba(168, 122, 36, 0.22)',
    gold: '#a87a24',
    goldStrong: '#7e5814',
    textPrimary: '#1c1d2b',
    textMuted: '#687085',
    quote: '「詩って伝わる気がするよね」',
  },
};

function blobToImage(blob: Blob): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const objUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      resolve(img.naturalWidth > 0 ? img : null);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve(null);
    };
    img.src = objUrl;
  });
}

async function fetchImageBlob(url: string, timeoutMs = 6000): Promise<HTMLImageElement | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob.type.startsWith('image/')) return null;
    return await blobToImage(blob);
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Guaranteed CORS-safe image loader for Canvas export:
 * 1. Direct CORS fetch (bypasses non-CORS <img> disk cache collision on Shopify / Bushiroad CDN)
 * 2. Fallback to same-origin whitelisted proxy `/__img_proxy?url=...` for non-CORS official hosts (GSC, Schecter, etc.)
 */
async function loadCanvasImage(rawUrl: string): Promise<HTMLImageElement | null> {
  if (!rawUrl) return null;

  // Same-origin / local mirror paths work directly
  if (rawUrl.startsWith('/') || rawUrl.startsWith('./') || rawUrl.startsWith('data:')) {
    return fetchImageBlob(rawUrl);
  }

  // Step 1: Try direct CORS fetch (works immediately for cdn.shopify.com & bushiroad-store.com)
  const direct = await fetchImageBlob(rawUrl, 5000);
  if (direct) return direct;

  // Step 2: Fallback through same-origin whitelisted proxy (handles goodsmile.com, schecter.co.jp, etc.)
  const proxyUrl = `/__img_proxy?url=${encodeURIComponent(rawUrl)}`;
  return fetchImageBlob(proxyUrl, 7000);
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number,
  color: string,
  lineWidth = 2,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

function drawGothicDivider(ctx: CanvasRenderingContext2D, cx: number, y: number, halfSpan: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.lineWidth = 1;

  const gradL = ctx.createLinearGradient(cx - halfSpan, y, cx - 22, y);
  gradL.addColorStop(0, 'transparent');
  gradL.addColorStop(1, color);
  ctx.strokeStyle = gradL;
  ctx.beginPath();
  ctx.moveTo(cx - halfSpan, y);
  ctx.lineTo(cx - 22, y);
  ctx.stroke();

  const gradR = ctx.createLinearGradient(cx + 22, y, cx + halfSpan, y);
  gradR.addColorStop(0, color);
  gradR.addColorStop(1, 'transparent');
  ctx.strokeStyle = gradR;
  ctx.beginPath();
  ctx.moveTo(cx + 22, y);
  ctx.lineTo(cx + halfSpan, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx, y - 6);
  ctx.lineTo(cx + 6, y);
  ctx.lineTo(cx, y + 6);
  ctx.lineTo(cx - 6, y);
  ctx.closePath();
  ctx.fill();

  for (const dx of [-14, 14]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx, y - 2.5);
    ctx.lineTo(cx + dx + 2.5, y);
    ctx.lineTo(cx + dx, y + 2.5);
    ctx.lineTo(cx + dx - 2.5, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';

  for (const ch of chars) {
    const next = current + ch;
    if (ctx.measureText(next).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length === maxLines) {
        const last = lines[maxLines - 1];
        lines[maxLines - 1] = last.length > 1 ? `${last.slice(0, -1)}…` : `${last}…`;
        return lines;
      }
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function drawEmblemFallback(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  item: GoodsItem,
  pal: ThemePalette,
) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.save();
  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 22);
  ctx.lineTo(cx + 16, cy - 6);
  ctx.lineTo(cx, cy + 10);
  ctx.lineTo(cx - 16, cy - 6);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = pal.textMuted;
  ctx.font = '500 12px "Noto Serif SC", "Noto Serif JP", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(item.itemTypeLabel, cx, cy + 28);
  ctx.restore();
}

export async function renderWishlistShareImage(options: WishlistShareOptions): Promise<WishlistShareResult> {
  const { items, theme, lang, collectorName, showPrice } = options;
  const pal = PALETTES[theme];

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await Promise.race([document.fonts.ready, new Promise((r) => window.setTimeout(r, 1200))]);
    } catch {
      // Fallback to serif stack
    }
  }

  const resolvedImages = await Promise.all(items.map((item) => loadCanvasImage(resolveMediaUrl(item.imageUrl))));
  const loadedImages = resolvedImages.filter(Boolean).length;

  const logicalW = 1080;
  const padX = 72;
  const innerW = logicalW - padX * 2;
  const cols = items.length <= 2 ? Math.max(1, items.length) : 3;
  const gap = 28;
  const cardW = cols === 1 ? Math.min(460, innerW) : Math.floor((innerW - gap * (cols - 1)) / cols);
  const stageH = cols === 1 ? 290 : cols === 2 ? 244 : 210;
  const infoH = showPrice ? 104 : 76;
  const cardH = stageH + infoH;
  const rows = Math.max(1, Math.ceil(items.length / cols));

  const headerH = 224;
  const gridH = rows * cardH + (rows - 1) * gap;
  const footerH = 152;
  const logicalH = headerH + gridH + footerH;

  const dpr = 2;
  const canvas = document.createElement('canvas');
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  ctx.scale(dpr, dpr);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, logicalH);
  bgGrad.addColorStop(0, pal.bgTop);
  bgGrad.addColorStop(0.5, pal.bgMid);
  bgGrad.addColorStop(1, pal.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, logicalW, logicalH);

  // Subtle top spotlight aura
  const aura = ctx.createRadialGradient(logicalW / 2, 95, 10, logicalW / 2, 95, 480);
  aura.addColorStop(0, pal.glowCenter);
  aura.addColorStop(1, 'transparent');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, logicalW, 560);

  // Subtle ambient starlight motes
  ctx.save();
  for (let i = 0; i < 32; i++) {
    const px = ((i * 197 + 73) % (logicalW - 96)) + 48;
    const py = ((i * 313 + 41) % (logicalH - 96)) + 48;
    const r = (i % 3) * 0.6 + 0.7;
    ctx.fillStyle = pal.gold;
    ctx.globalAlpha = theme === 'doloris' ? 0.2 : 0.14;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Outer double gothic exhibition frame
  ctx.strokeStyle = pal.borderInner;
  ctx.lineWidth = 1;
  ctx.strokeRect(24, 24, logicalW - 48, logicalH - 48);
  ctx.strokeStyle = pal.borderOuter;
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 32, logicalW - 64, logicalH - 64);
  drawCornerBrackets(ctx, 24, 24, logicalW - 48, logicalH - 48, 26, pal.gold, 2.2);

  // 2. Clean Header (Title + Compact Summary Line + Gothic Divider)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const mainTitle =
    lang === 'ja'
      ? theme === 'doloris'
        ? 'ドロリス · グッズコレクション'
        : '三角初華 · グッズコレクション'
      : lang === 'en'
        ? theme === 'doloris'
          ? 'DOLORIS · COLLECTION'
          : 'MISUMI UIKA · COLLECTION'
        : lang === 'zh-TW'
          ? theme === 'doloris'
            ? 'Doloris · 周邊收藏單'
            : '三角初華 · 周邊收藏單'
          : theme === 'doloris'
            ? 'Doloris · 周边收藏单'
            : '三角初华 · 周边收藏单';

  ctx.fillStyle = pal.textPrimary;
  ctx.font = '700 34px "Noto Serif SC", "Noto Serif JP", "Cormorant Garamond", serif';
  ctx.fillText(mainTitle, logicalW / 2, 100);

  const totalPrice = items.reduce((sum, item) => sum + (item.priceNum || 0), 0);
  const summaryParts: string[] = [];
  if (collectorName?.trim()) {
    summaryParts.push(collectorName.trim());
  }
  summaryParts.push(
    lang === 'ja' ? `全 ${items.length} 点` : lang === 'en' ? `${items.length} Items` : `共 ${items.length} 件`,
  );
  if (showPrice) {
    summaryParts.push(`¥${totalPrice.toLocaleString('en-US')}`);
  }

  ctx.fillStyle = pal.goldStrong;
  ctx.font = '600 15px "Cinzel", "Noto Serif SC", "Noto Serif JP", serif';
  ctx.fillText(summaryParts.join('  ·  '), logicalW / 2, 146);

  drawGothicDivider(ctx, logicalW / 2, 184, 230, pal.gold);

  // 3. Clean Goods Cards (Pure Photo + Title + Optional Price; center-align incomplete rows)
  const gridStartY = headerH;
  items.forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const itemsInRow = Math.min(cols, items.length - row * cols);
    const rowWidth = itemsInRow * cardW + (itemsInRow - 1) * gap;
    const rowOffsetX = padX + Math.round((innerW - rowWidth) / 2);
    const x = rowOffsetX + col * (cardW + gap);
    const y = gridStartY + row * (cardH + gap);

    // Card frame
    ctx.fillStyle = pal.cardBg;
    ctx.fillRect(x, y, cardW, cardH);
    ctx.strokeStyle = pal.borderInner;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, cardW, cardH);
    drawCornerBrackets(ctx, x, y, cardW, cardH, 9, pal.gold, 1.3);

    // Image stage
    ctx.fillStyle = pal.cardStageBg;
    ctx.fillRect(x + 1, y + 1, cardW - 2, stageH);

    const img = resolvedImages[idx];
    if (img) {
      const padImg = 18;
      const availW = cardW - padImg * 2;
      const availH = stageH - padImg * 2;
      const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = x + (cardW - dw) / 2;
      const dy = y + (stageH - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      drawEmblemFallback(ctx, x + 1, y + 1, cardW - 2, stageH, item, pal);
    }

    // Hairline separator
    ctx.strokeStyle = pal.borderInner;
    ctx.beginPath();
    ctx.moveTo(x, y + stageH);
    ctx.lineTo(x + cardW, y + stageH);
    ctx.stroke();

    // Title + optional price
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = pal.textPrimary;
    ctx.font = '600 13px "Noto Serif SC", "Noto Serif JP", sans-serif';
    const cardPadX = 16;
    const lines = wrapLines(ctx, item.title, cardW - cardPadX * 2, 2);
    lines.forEach((line, li) => {
      ctx.fillText(line, x + cardPadX, y + stageH + 16 + li * 21);
    });

    if (showPrice) {
      ctx.fillStyle = pal.gold;
      ctx.font = '700 13px "Cinzel", "Noto Serif SC", serif';
      ctx.fillText(item.priceText, x + cardPadX, y + cardH - 30);
    }
    ctx.restore();
  });

  // 4. Minimalist Footer (Divider + Official Quote Only)
  const footTop = gridStartY + gridH + 48;
  drawGothicDivider(ctx, logicalW / 2, footTop, 190, pal.gold);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = pal.goldStrong;
  ctx.font = '600 16px "Noto Serif JP", "Noto Serif SC", serif';
  ctx.fillText(pal.quote, logicalW / 2, footTop + 44);

  return {
    dataUrl: canvas.toDataURL('image/png'),
    width: logicalW * dpr,
    height: logicalH * dpr,
    loadedImages,
    totalImages: items.length,
  };
}

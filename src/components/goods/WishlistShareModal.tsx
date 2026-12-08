import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { GoodsItem, PersonaMode } from '../../data/types';
import { Modal } from '../shared/Modal';
import { renderWishlistShareImage, type WishlistShareResult } from '../../utils/wishlistCardCanvas';

interface WishlistShareModalProps {
  open: boolean;
  onClose: () => void;
  items: GoodsItem[];
  totalCatalogCount: number;
  onExportJson: () => void;
  onTriggerImportJson: () => void;
}

export const WishlistShareModal: React.FC<WishlistShareModalProps> = ({
  open,
  onClose,
  items,
  totalCatalogCount,
  onExportJson,
  onTriggerImportJson,
}) => {
  const { persona, lang, collectorName, setCollectorName, clearWishlist } = useApp();
  const [cardTheme, setCardTheme] = useState<PersonaMode>(persona);
  const [showPrice, setShowPrice] = useState(true);
  const [rendering, setRendering] = useState(false);
  const [result, setResult] = useState<WishlistShareResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  // Sync default card theme with current page persona whenever modal opens
  useEffect(() => {
    if (open) {
      setCardTheme(persona);
      setConfirmClear(false);
    }
  }, [open, persona]);

  // Render preview image whenever modal is open and options/items change
  useEffect(() => {
    if (!open) return;
    if (items.length === 0) {
      setResult(null);
      setErrorMsg('');
      return;
    }

    let cancelled = false;
    setRendering(true);
    setErrorMsg('');

    const timer = window.setTimeout(() => {
      renderWishlistShareImage({
        items,
        totalCatalogCount,
        theme: cardTheme,
        lang,
        collectorName,
        showPrice,
      })
        .then((res) => {
          if (!cancelled) {
            setResult(res);
            setRendering(false);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setErrorMsg(
              lang === 'en'
                ? 'Failed to generate image in current browser context.'
                : '当前浏览器环境生成图片失败，请稍后重试。',
            );
            setRendering(false);
          }
        });
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, items, totalCatalogCount, cardTheme, lang, collectorName, showPrice]);

  const handleDownloadPng = () => {
    if (!result) return;
    const a = document.createElement('a');
    a.href = result.dataUrl;
    const suffix = cardTheme === 'doloris' ? 'doloris-night' : 'uika-daylight';
    a.download = `uika-wishlist-${suffix}-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
  };

  const titleText =
    lang === 'ja'
      ? 'お気に入り共有カード生成・ローカル管理'
      : lang === 'en'
        ? 'Wishlist Share Card & Local Storage'
        : lang === 'zh-TW'
          ? '收藏單分享圖生成 · 本機快取管理'
          : '收藏单分享图生成 · 本地缓存管理';

  return (
    <Modal open={open} onClose={onClose} title={titleText} maxWidthClass="max-w-4xl">
      <div className="space-y-5">
        {/* Per-user local cache isolation notice */}
        <div
          className="border px-4 py-3 text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--uika-bg-subtle)',
            borderColor: 'var(--uika-border-subtle)',
            color: 'var(--uika-text-soft)',
          }}
        >
          <span className="font-semibold" style={{ color: 'var(--uika-accent-strong)' }}>
            {lang === 'ja'
              ? 'ブラウザ個別保存：'
              : lang === 'en'
                ? 'Per-Browser Isolation: '
                : lang === 'zh-TW'
                  ? '本機瀏覽器獨立快取：'
                  : '本地浏览器独立缓存：'}
          </span>
          {lang === 'ja'
            ? 'お気に入り・署名・テーマ設定はすべてご利用中のブラウザ（localStorage）にのみ保存され、他の閲覧者には一切影響しません。'
            : lang === 'en'
              ? 'Your wishlist, collector signature, and theme settings are stored strictly in your own browser localStorage and never affect other visitors.'
              : lang === 'zh-TW'
                ? '所有收藏清單、署名與晝夜主題設定均僅儲存在您目前瀏覽器的本機快取（localStorage）中，多用戶同時造訪互不影響。'
                : '所有收藏清单、署名与昼夜主题配置均仅保存在您当前浏览器的本地缓存（localStorage）中，多用户同时访问互不影响。'}
        </div>

        {/* Controls Panel */}
        <div className="ornate-card grid grid-cols-1 gap-4 p-5 md:grid-cols-12 md:items-end">
          {/* Theme selector */}
          <div className="md:col-span-5">
            <div className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--uika-text-muted)' }}>
              {lang === 'ja'
                ? 'カード装丁テーマ'
                : lang === 'en'
                  ? 'Card Theme Preset'
                  : lang === 'zh-TW'
                    ? '分享圖預設風格'
                    : '分享图预设风格'}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCardTheme('doloris')}
                className="cursor-pointer border px-3 py-2 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: cardTheme === 'doloris' ? '#160e20' : 'var(--uika-bg-subtle)',
                  color: cardTheme === 'doloris' ? '#f5dca8' : 'var(--uika-text-soft)',
                  borderColor: cardTheme === 'doloris' ? '#dfb368' : 'var(--uika-border-subtle)',
                }}
              >
                {lang === 'en' ? 'Doloris · Night' : lang === 'zh-TW' ? '黑夜假面 · Doloris' : '黑夜假面 · Doloris'}
              </button>
              <button
                type="button"
                onClick={() => setCardTheme('uika')}
                className="cursor-pointer border px-3 py-2 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: cardTheme === 'uika' ? '#fffdf7' : 'var(--uika-bg-subtle)',
                  color: cardTheme === 'uika' ? '#7e5814' : 'var(--uika-text-soft)',
                  borderColor: cardTheme === 'uika' ? '#a87a24' : 'var(--uika-border-subtle)',
                }}
              >
                {lang === 'en' ? 'Uika · Daylight' : lang === 'zh-TW' ? '白晝星光 · Uika' : '白昼星光 · Uika'}
              </button>
            </div>
          </div>

          {/* Collector signature */}
          <div className="md:col-span-4">
            <label
              htmlFor="uika-collector-name"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--uika-text-muted)' }}
            >
              {lang === 'ja'
                ? 'コレクター署名（任意）'
                : lang === 'en'
                  ? 'Collector Signature'
                  : lang === 'zh-TW'
                    ? '收藏家署名（選填）'
                    : '收藏家署名（可选）'}
            </label>
            <input
              id="uika-collector-name"
              type="text"
              maxLength={32}
              value={collectorName}
              onChange={(e) => setCollectorName(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'e.g. Uika Fan'
                  : lang === 'ja'
                    ? '例：初華推し / ニックネーム'
                    : lang === 'zh-TW'
                      ? '例如：初華推 / 你的暱稱'
                      : '例如：初华推 / 你的昵称'
              }
              className="w-full border px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
              style={{
                backgroundColor: 'var(--uika-bg-subtle)',
                borderColor: 'var(--uika-border-subtle)',
                color: 'var(--uika-text)',
              }}
            />
          </div>

          {/* Show price toggle */}
          <div className="md:col-span-3">
            <button
              type="button"
              onClick={() => setShowPrice((v) => !v)}
              className="w-full cursor-pointer border px-3 py-2 text-xs font-medium transition-colors"
              style={{
                backgroundColor: showPrice ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                borderColor: showPrice ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                color: showPrice ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {showPrice
                ? lang === 'en'
                  ? 'Budget & Price: ON'
                  : lang === 'ja'
                    ? '参考価格表示：ON'
                    : lang === 'zh-TW'
                      ? '顯示參考價格：開'
                      : '显示参考价格：开'
                : lang === 'en'
                  ? 'Budget & Price: OFF'
                  : lang === 'ja'
                    ? '参考価格表示：OFF'
                    : lang === 'zh-TW'
                      ? '顯示參考價格：關'
                      : '显示参考价格：关'}
            </button>
          </div>
        </div>

        {/* Preview Stage */}
        {items.length === 0 ? (
          <div
            className="border py-14 text-center text-sm"
            style={{
              backgroundColor: 'var(--uika-bg-subtle)',
              borderColor: 'var(--uika-border-subtle)',
              color: 'var(--uika-text-muted)',
            }}
          >
            <p className="font-semibold" style={{ color: 'var(--uika-text-soft)' }}>
              {lang === 'ja'
                ? 'お気に入りリストがまだ空です'
                : lang === 'en'
                  ? 'Your local wishlist is currently empty'
                  : '当前收藏单还没有收录商品'}
            </p>
            <p className="mt-1.5 text-xs">
              {lang === 'ja'
                ? '各グッズカードのハートボタンで追加してから共有カードを生成してください。'
                : lang === 'en'
                  ? 'Click the heart button on any goods card to add items, then return here to export your share image.'
                  : '请先点击周边卡片右上角的收藏按钮添加喜欢的商品，即可一键生成高清双主题分享长图。'}
            </p>
          </div>
        ) : (
          <div
            className="border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--uika-stage-bg)',
              borderColor: 'var(--uika-border-subtle)',
            }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
              <span>
                {rendering
                  ? lang === 'en'
                    ? 'Rendering high-DPI PNG share card...'
                    : '正在合成 2x 高清典藏分享图...'
                  : result
                    ? `${result.width} × ${result.height} px · PNG (${result.loadedImages}/${result.totalImages} ${
                        lang === 'en' ? 'thumbnails loaded' : '张商品实拍已载入'
                      })`
                    : ''}
              </span>
              {errorMsg && <span style={{ color: '#e06c75' }}>{errorMsg}</span>}
            </div>

            <div className="max-h-[48vh] overflow-y-auto border" style={{ borderColor: 'var(--uika-border-subtle)' }}>
              {result ? (
                <img
                  src={result.dataUrl}
                  alt="Wishlist Share Card Preview"
                  className="mx-auto block w-full max-w-[680px]"
                />
              ) : (
                <div className="py-16 text-center text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                  {lang === 'en' ? 'Preparing preview...' : '正在绘制预览...'}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
          style={{ borderColor: 'var(--uika-border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExportJson}
              disabled={items.length === 0}
              className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45"
              style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
            >
              {lang === 'ja'
                ? 'JSONバックアップ書出'
                : lang === 'en'
                  ? 'Export JSON Backup'
                  : lang === 'zh-TW'
                    ? '匯出 JSON 備份'
                    : '导出 JSON 备份'}
            </button>
            <button
              type="button"
              onClick={onTriggerImportJson}
              className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
              style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
            >
              {lang === 'ja'
                ? 'JSONから復元'
                : lang === 'en'
                  ? 'Import JSON'
                  : lang === 'zh-TW'
                    ? '匯入 JSON 還原'
                    : '导入 JSON 恢复'}
            </button>
            {items.length > 0 &&
              (!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-muted)' }}
                >
                  {lang === 'en'
                    ? 'Clear Local List'
                    : lang === 'ja'
                      ? 'リストを空にする'
                      : lang === 'zh-TW'
                        ? '清空本機收藏'
                        : '清空本地收藏'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    clearWishlist();
                    setConfirmClear(false);
                  }}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{ borderColor: '#d45d6a', color: '#e87c88', backgroundColor: 'rgba(212, 93, 106, 0.12)' }}
                >
                  {lang === 'en' ? 'Confirm Clear?' : lang === 'ja' ? '本当に削除？' : lang === 'zh-TW' ? '確認清空？' : '确认清空？'}
                </button>
              ))}
          </div>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={!result || rendering || items.length === 0}
            className="w-full cursor-pointer border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-opacity disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            style={{
              backgroundColor: 'var(--uika-accent)',
              borderColor: 'var(--uika-accent)',
              color: '#0b0811',
            }}
          >
            {lang === 'ja'
              ? '共有PNG画像を保存'
              : lang === 'en'
                ? 'Download Share Image (PNG)'
                : lang === 'zh-TW'
                  ? '下載高畫質分享圖 (PNG)'
                  : '下载高清分享图 (PNG)'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

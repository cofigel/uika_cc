import React, { useEffect, useState } from 'react';
import { useApp, usePersona } from '../../context/AppContext';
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
  const { lang, t, collectorName, setCollectorName, clearWishlist } = useApp();
  const { persona } = usePersona();
  const m = t.wishlistModal;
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
            setErrorMsg(m.renderError);
            setRendering(false);
          }
        });
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, items, totalCatalogCount, cardTheme, lang, collectorName, showPrice, m.renderError]);

  const handleDownloadPng = () => {
    if (!result) return;
    const a = document.createElement('a');
    a.href = result.dataUrl;
    const suffix = cardTheme === 'doloris' ? 'doloris-night' : 'uika-daylight';
    a.download = `uika-wishlist-${suffix}-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
  };

  return (
    <Modal open={open} onClose={onClose} title={m.title} maxWidthClass="max-w-4xl">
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
            {m.isolationLead}
          </span>
          {m.isolationBody}
        </div>

        {/* Controls Panel */}
        <div className="ornate-card grid grid-cols-1 gap-4 p-5 md:grid-cols-12 md:items-end">
          {/* Theme selector */}
          <div className="md:col-span-5">
            <div className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--uika-text-muted)' }}>
              {m.themePresetLabel}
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
                {m.themeDoloris}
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
                {m.themeUika}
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
              {m.signatureLabel}
            </label>
            <input
              id="uika-collector-name"
              type="text"
              maxLength={32}
              value={collectorName}
              onChange={(e) => setCollectorName(e.target.value)}
              placeholder={m.signaturePlaceholder}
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
              {showPrice ? m.priceOn : m.priceOff}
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
              {m.emptyTitle}
            </p>
            <p className="mt-1.5 text-xs">
              {m.emptyHint}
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
                  ? m.rendering
                  : result
                    ? `${result.width} × ${result.height} px · PNG (${result.loadedImages}/${result.totalImages} ${m.thumbnailsLoaded})`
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
                  {m.preparingPreview}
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
              {m.exportJson}
            </button>
            <button
              type="button"
              onClick={onTriggerImportJson}
              className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
              style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
            >
              {m.importJson}
            </button>
            {items.length > 0 &&
              (!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-muted)' }}
                >
                  {m.clearList}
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
                  {m.confirmClear}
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
            {m.downloadPng}
          </button>
        </div>
      </div>
    </Modal>
  );
};

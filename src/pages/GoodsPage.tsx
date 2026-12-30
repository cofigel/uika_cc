import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import { pickI18n } from '../data/moenotes';
import {
  COLLABORATIONS_ARCHIVE,
  resolveCollabStatus,
  type CollabCategory,
  type CollabLifecycle,
  type CollabRegion,
} from '../data/collaborations';
import goodsDb from '../data/goods.json';
import type { GoodsItem } from '../data/types';
import { copyDeepLink } from '../utils/deepLink';
import { PageHeader } from '../components/shared/PageHeader';
import { Modal } from '../components/shared/Modal';
import { GothicSelect } from '../components/shared/GothicSelect';
import { SafeImage } from '../components/shared/SafeImage';
import { IconArrowRight, IconCheck, IconExternal, IconHeart, IconLink } from '../components/shared/Icons';
import { WishlistShareModal } from '../components/goods/WishlistShareModal';

type GoodsTab = 'catalog' | 'collabs';

export const GoodsPage: React.FC = () => {
  const { lang, t, wishlist, toggleWishlist, importWishlist } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const goods = goodsDb as GoodsItem[];
  const ui = t.goods;
  const col = ui.collabs;

  const rawTab = searchParams.get('tab');
  const itemParam = searchParams.get('item');
  const tab: GoodsTab = rawTab === 'collabs' ? 'collabs' : 'catalog';

  // Goods Catalog filters
  const [itemType, setItemType] = useState('all');
  const [category, setCategory] = useState('all');
  const [era, setEra] = useState(() => searchParams.get('era') || 'all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price-asc' | 'price-desc'>('newest');
  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GoodsItem | null>(() => {
    if (tab === 'catalog' && itemParam) {
      return goods.find((g) => g.id === itemParam) || null;
    }
    return null;
  });
  const [shareOpen, setShareOpen] = useState(false);

  // Collaborations filters
  const [collabCat, setCollabCat] = useState<'all' | CollabCategory>('all');
  const [collabStatus, setCollabStatus] = useState<'all' | CollabLifecycle>('all');
  const [collabRegion, setCollabRegion] = useState<'all' | CollabRegion>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Sync URL deep-link changes
  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setSearch(qParam);
    const eraParam = searchParams.get('era');
    if (eraParam !== null) setEra(eraParam);

    if (tab === 'catalog' && itemParam) {
      const hit = goods.find((g) => g.id === itemParam);
      if (hit) setSelectedItem(hit);
    }
    if (tab === 'collabs' && itemParam) {
      const el = document.getElementById(`collab-${itemParam}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [tab, itemParam, searchParams, goods]);

  const switchTab = (next: GoodsTab) => {
    setSearchParams(next === 'catalog' ? {} : { tab: next });
  };

  const handleCopy = async (id: string, route: string) => {
    if (await copyDeepLink(route)) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = goods.filter((g) => {
      if (onlyWishlist && !wishlistSet.has(g.id)) return false;
      if (itemType !== 'all' && g.itemType !== itemType) return false;
      if (category !== 'all' && g.category !== category) return false;
      if (era !== 'all' && g.era !== era) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.badge.toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q) ||
        g.itemTypeLabel.toLowerCase().includes(q) ||
        (g.searchAliases || '').toLowerCase().includes(q)
      );
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'newest') return a.sortOrder - b.sortOrder;
      if (sortBy === 'oldest') return b.sortOrder - a.sortOrder;
      if (sortBy === 'price-asc') return a.priceNum - b.priceNum;
      return b.priceNum - a.priceNum;
    });
  }, [goods, onlyWishlist, wishlistSet, itemType, category, era, search, sortBy]);

  const wishlistItems = useMemo(() => goods.filter((g) => wishlistSet.has(g.id)), [goods, wishlistSet]);
  const wishlistTotal = useMemo(() => wishlistItems.reduce((sum, g) => sum + (g.priceNum || 0), 0), [wishlistItems]);

  const resetAll = () => {
    setItemType('all');
    setCategory('all');
    setEra('all');
    setSearch('');
    setOnlyWishlist(false);
    setSortBy('newest');
    setSearchParams({});
  };

  const handleExportWishlist = () => {
    const payload = {
      archive: 'uika-doloris-wishlist',
      version: 1,
      exportedAt: new Date().toISOString(),
      wishlist,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uika-wishlist-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportWishlist = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const ids = Array.isArray(parsed) ? parsed : Array.isArray(parsed.wishlist) ? parsed.wishlist : [];
        if (ids.length > 0) importWishlist(ids);
      } catch {
        // ignore invalid JSON file
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Collaborations data
  const collabsWithStatus = useMemo(
    () => COLLABORATIONS_ARCHIVE.map((item) => ({ item, status: resolveCollabStatus(item) })),
    []
  );

  const statusCounts = useMemo(
    () => ({
      upcoming: collabsWithStatus.filter((x) => x.status === 'upcoming').length,
      ongoing: collabsWithStatus.filter((x) => x.status === 'ongoing').length,
      archived: collabsWithStatus.filter((x) => x.status === 'archived').length,
    }),
    [collabsWithStatus]
  );

  const filteredCollabs = useMemo(
    () =>
      collabsWithStatus.filter(({ item, status }) => {
        if (collabCat !== 'all' && item.category !== collabCat) return false;
        if (collabStatus !== 'all' && status !== collabStatus) return false;
        if (collabRegion !== 'all' && item.region !== collabRegion) return false;
        return true;
      }),
    [collabsWithStatus, collabCat, collabStatus, collabRegion]
  );

  const categoryLabels: Record<CollabCategory, string> = {
    cafe_ktv: col.catCafeKtv,
    arcade_cvs: col.catArcadeCvs,
    popup_exhibition: col.catPopup,
    figure_gear: col.catFigureGear,
  };

  const statusBadgeStyle = (status: CollabLifecycle): { label: string; bg: string; color: string } => {
    if (status === 'upcoming') {
      return { label: col.statusUpcoming, bg: 'var(--uika-status-warn-bg)', color: 'var(--uika-status-warn-text)' };
    }
    if (status === 'ongoing') {
      return { label: col.statusOngoing, bg: 'var(--uika-status-ok-bg)', color: 'var(--uika-status-ok-text)' };
    }
    return { label: col.statusArchived, bg: 'var(--uika-status-info-bg)', color: 'var(--uika-status-info-text)' };
  };

  const regionLabel = (region: CollabRegion): string => {
    if (region === 'JP') return col.regionJp;
    if (region === 'CN') return col.regionCn;
    return col.regionGlobal;
  };

  return (
    <div className="uika-fade-in space-y-6">
      <PageHeader
        roman="HALL V // OFFICIAL MERCHANDISE & COLLABORATIONS"
        enTitle="COLLECTION"
        title={ui.title}
        desc={formatMessage(ui.desc, { count: goods.length, collabs: COLLABORATIONS_ARCHIVE.length })}
        tabs={[
          { id: 'catalog', label: formatMessage(ui.tabCatalog, { count: goods.length }) },
          { id: 'collabs', label: formatMessage(ui.tabCollabs, { count: COLLABORATIONS_ARCHIVE.length }) },
        ]}
        activeTab={tab}
        onTabChange={(id) => switchTab(id as GoodsTab)}
        rightSlot={
          tab === 'catalog' ? (
            <button
              type="button"
              onClick={() => setOnlyWishlist((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: onlyWishlist ? 'var(--uika-accent)' : 'var(--uika-surface)',
                color: onlyWishlist ? '#0b0811' : 'var(--uika-accent-strong)',
                borderColor: 'var(--uika-accent)',
              }}
            >
              <IconHeart size={13} filled={onlyWishlist || wishlist.length > 0} />
              <span className="tabular-nums">
                {t.header.wishlist} ({wishlist.length}) · ¥{wishlistTotal.toLocaleString()}
              </span>
            </button>
          ) : undefined
        }
      />

      {/* =====================================================================
          TAB 1: OFFICIAL GOODS COMPENDIUM
         ===================================================================== */}
      {tab === 'catalog' && (
        <div>
          <section className="ornate-card mb-6 space-y-3.5 p-4 sm:mb-8 sm:space-y-4 sm:p-6">
            {/* Item Types */}
            <div className="flex flex-wrap items-center gap-2.5">
              {([['all', t.common.all], ...ui.itemTypes] as [string, string][]).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setItemType(id)}
                  className="cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: itemType === id ? 'var(--uika-accent)' : 'var(--uika-bg-subtle)',
                    color: itemType === id ? '#0b0811' : 'var(--uika-text-soft)',
                    borderColor: itemType === id ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Era & Series Row */}
            <div className="flex flex-wrap items-center gap-2.5 border-t pt-4" style={{ borderColor: 'var(--uika-border-subtle)' }}>
              {[
                ['all', ui.allEras],
                ['2027', '2027'],
                ['2026', '2026'],
                ['2025', '2025'],
                ['2023-2024', '2023–2024'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setEra(id)}
                  className="cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: era === id ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                    color: era === id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    borderColor: era === id ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                  }}
                >
                  {label}
                </button>
              ))}

              <span className="mx-1 text-xs" style={{ color: 'var(--uika-border)' }}>
                |
              </span>

              {ui.series.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className="cursor-pointer border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: category === id ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                    color: category === id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    borderColor: category === id ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Search + Sort + Reset + Share */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              style={{ borderColor: 'var(--uika-border-subtle)' }}
            >
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={ui.searchPlaceholder}
                aria-label={ui.searchPlaceholder}
                className="w-full min-w-0 border px-3 py-1.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:min-w-[220px] sm:flex-1 sm:text-xs"
                style={{
                  backgroundColor: 'var(--uika-bg-subtle)',
                  borderColor: 'var(--uika-border-subtle)',
                  color: 'var(--uika-text)',
                }}
              />

              <div className="flex flex-wrap items-center gap-2">
                <GothicSelect
                  value={sortBy}
                  onChange={(next) => setSortBy(next)}
                  ariaLabel="Sort Goods"
                  align="right"
                  options={[
                    { value: 'newest', label: ui.sortNewest },
                    { value: 'oldest', label: ui.sortOldest },
                    { value: 'price-asc', label: ui.sortPriceAsc },
                    { value: 'price-desc', label: ui.sortPriceDesc },
                  ]}
                />

                <button
                  type="button"
                  onClick={resetAll}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
                  style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-muted)' }}
                >
                  {t.common.reset}
                </button>

                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: 'var(--uika-accent-soft)',
                    borderColor: 'var(--uika-accent)',
                    color: 'var(--uika-accent-strong)',
                  }}
                >
                  {ui.exportShare}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
                  style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
                >
                  {ui.importJson}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportWishlist}
                  className="hidden"
                />
              </div>
            </div>
          </section>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
            <span className="tabular-nums">
              {ui.showing} <strong style={{ color: 'var(--uika-accent-strong)' }}>{filtered.length}</strong> / {goods.length}{' '}
              {t.common.itemsUnit}
            </span>
            <span className="text-[11px]">{ui.localCacheNote}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="uika-card py-12 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
              <p className="font-semibold">{t.common.emptyTitle}</p>
              <p className="mt-1 text-xs">{t.common.emptyHint}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
              {filtered.map((item) => {
                const wished = wishlistSet.has(item.id);
                return (
                  <article key={item.id} className="uika-card uika-card-interactive goods-card-item flex flex-col overflow-hidden">
                    <div
                      className="relative flex h-56 cursor-pointer items-center justify-center p-5"
                      style={{ background: 'var(--uika-stage-bg)' }}
                      onClick={() => setSelectedItem(item)}
                    >
                      <span
                        className="absolute top-3 left-3 px-2 py-0.5 text-[10px] font-semibold"
                        style={{ backgroundColor: 'var(--uika-glass)', color: 'var(--uika-accent-strong)', border: '1px solid var(--uika-border)' }}
                      >
                        {item.badge}
                      </span>
                      <button
                        type="button"
                        aria-label={wished ? ui.inWishlist : ui.addWishlist}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(item.id);
                        }}
                        className="absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
                        style={{
                          backgroundColor: wished ? 'var(--uika-accent)' : 'var(--uika-glass)',
                          borderColor: 'var(--uika-accent)',
                          color: wished ? '#0b0811' : 'var(--uika-accent-strong)',
                        }}
                      >
                        <IconHeart size={14} filled={wished} />
                      </button>
                      <SafeImage src={item.imageUrl} alt={item.title} className="max-h-full max-w-full object-contain" />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="text-[11px] font-medium" style={{ color: 'var(--uika-accent)' }}>
                          {item.itemTypeLabel} · {item.releaseDate}
                        </div>
                        <h3 className="mt-1 text-sm font-bold leading-snug" style={{ color: 'var(--uika-text)' }}>
                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="cursor-pointer text-left hover:underline"
                          >
                            {item.title}
                          </button>
                        </h3>
                      </div>

                      <div
                        className="mt-4 flex items-center justify-between border-t pt-3"
                        style={{ borderColor: 'var(--uika-border-subtle)' }}
                      >
                        <strong className="text-sm tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                          {item.priceText}
                        </strong>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="cursor-pointer rounded border px-2.5 py-1 text-xs font-medium hover:border-[var(--uika-accent)]"
                          style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
                        >
                          {t.common.details}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TAB 2: OFFICIAL COLLABORATIONS ARCHIVE
         ===================================================================== */}
      {tab === 'collabs' && (
        <div className="space-y-5">
          <div className="ornate-card space-y-3.5 p-4 sm:p-5">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
              {col.introBanner}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', `${col.catAll} (${COLLABORATIONS_ARCHIVE.length})`],
                  ['cafe_ktv', col.catCafeKtv],
                  ['arcade_cvs', col.catArcadeCvs],
                  ['popup_exhibition', col.catPopup],
                  ['figure_gear', col.catFigureGear],
                ] as ['all' | CollabCategory, string][]
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCollabCat(id)}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: collabCat === id ? 'var(--uika-accent)' : 'var(--uika-border)',
                    backgroundColor: collabCat === id ? 'var(--uika-accent)' : 'transparent',
                    color: collabCat === id ? '#07050a' : 'var(--uika-text-soft)',
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--uika-border-subtle)' }}>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', col.statusAll],
                    ['upcoming', `${col.statusUpcoming} (${statusCounts.upcoming})`],
                    ['ongoing', `${col.statusOngoing} (${statusCounts.ongoing})`],
                    ['archived', `${col.statusArchived} (${statusCounts.archived})`],
                  ] as ['all' | CollabLifecycle, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCollabStatus(id)}
                    className="cursor-pointer border px-2.5 py-1 text-[11px] font-semibold transition-colors tabular-nums"
                    style={{
                      borderColor: collabStatus === id ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                      backgroundColor: collabStatus === id ? 'var(--uika-accent-soft)' : 'transparent',
                      color: collabStatus === id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['all', col.regionAll],
                    ['JP', col.regionJp],
                    ['CN', col.regionCn],
                    ['GLOBAL', col.regionGlobal],
                  ] as ['all' | CollabRegion, string][]
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCollabRegion(id)}
                    className="cursor-pointer border px-2.5 py-1 text-[11px] font-semibold transition-colors"
                    style={{
                      borderColor: collabRegion === id ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                      backgroundColor: collabRegion === id ? 'var(--uika-accent-soft)' : 'transparent',
                      color: collabRegion === id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredCollabs.length === 0 ? (
            <div className="ornate-card py-12 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
              <p className="font-semibold" style={{ color: 'var(--uika-text)' }}>
                {t.common.emptyTitle}
              </p>
              <p className="mt-1 text-xs">{t.common.emptyHint}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredCollabs.map(({ item, status }) => {
                const badge = statusBadgeStyle(status);
                const highlighted = tab === 'collabs' && itemParam === item.id;
                const deepRoute = `/goods?tab=collabs&item=${encodeURIComponent(item.id)}`;
                return (
                  <article
                    key={item.id}
                    id={`collab-${item.id}`}
                    className="ornate-card group flex flex-col justify-between overflow-hidden"
                    style={{
                      borderColor: highlighted || status !== 'archived' ? 'var(--uika-accent)' : undefined,
                      boxShadow: highlighted ? '0 0 0 2px var(--uika-accent)' : undefined,
                    }}
                  >
                    <div>
                      {item.imageUrl && (
                        <div
                          className="relative aspect-[16/9] w-full overflow-hidden border-b"
                          style={{ borderColor: 'var(--uika-border-subtle)', backgroundColor: 'var(--uika-stage-bg)' }}
                        >
                          <SafeImage
                            src={item.imageUrl}
                            alt={pickI18n(item.title, lang)}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent" />
                          <span
                            className="absolute left-3 top-3 px-2.5 py-0.5 text-[10.5px] font-bold tracking-wider shadow-xs backdrop-blur-xs"
                            style={{ backgroundColor: badge.bg, color: badge.color }}
                          >
                            {badge.label}
                          </span>
                          <span className="absolute bottom-2.5 right-3 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-100 tabular-nums">
                            {item.periodDisplay}
                          </span>
                        </div>
                      )}

                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className="border px-2 py-0.5 text-[10.5px] font-semibold"
                              style={{
                                borderColor: 'var(--uika-border-subtle)',
                                backgroundColor: 'var(--uika-bg-subtle)',
                                color: 'var(--uika-text-soft)',
                              }}
                            >
                              {categoryLabels[item.category]}
                            </span>
                            <span className="px-1.5 py-0.5 text-[10.5px] font-medium" style={{ color: 'var(--uika-text-muted)' }}>
                              {regionLabel(item.region)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--uika-accent)' }}>
                          {item.partner}
                        </div>
                        <h3 className="mt-1 text-base font-bold leading-snug" style={{ color: 'var(--uika-text)' }}>
                          {pickI18n(item.title, lang)}
                        </h3>
                        <div className="mt-1 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                          {pickI18n(item.venue, lang)}
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
                          {pickI18n(item.summary, lang)}
                        </p>

                        <div
                          className="mt-3 border-l-2 px-3 py-2 text-xs"
                          style={{
                            borderColor: 'var(--uika-accent)',
                            backgroundColor: 'var(--uika-bg-subtle)',
                            color: 'var(--uika-text)',
                          }}
                        >
                          <div className="text-[10.5px] font-semibold tracking-wider uppercase" style={{ color: 'var(--uika-accent-strong)' }}>
                            {col.highlightLabel}
                          </div>
                          <div className="mt-0.5 leading-relaxed">{pickI18n(item.uikaHighlights, lang)}</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className="mx-5 mb-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs sm:mx-6 sm:mb-6"
                      style={{ borderColor: 'var(--uika-border-subtle)' }}
                    >
                      {item.goodsLink ? (
                        <Link
                          to={item.goodsLink}
                          className="inline-flex items-center gap-1 font-semibold hover:underline"
                          style={{ color: 'var(--uika-accent-strong)' }}
                        >
                          {col.relatedArchive}
                          <IconArrowRight size={12} />
                        </Link>
                      ) : (
                        <span />
                      )}
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, deepRoute)}
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
                          style={{ color: 'var(--uika-text-muted)' }}
                        >
                          {copiedId === item.id ? <IconCheck size={12} /> : <IconLink size={12} />}
                          {copiedId === item.id ? t.common.copied : t.common.copyLink}
                        </button>
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold hover:underline"
                          style={{ color: 'var(--uika-accent)' }}
                        >
                          {col.officialSource}
                          <IconExternal size={12} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Goods Detail Modal (5-language specs + Copy Deep Link + SafeImage) */}
      <Modal
        open={!!selectedItem}
        onClose={() => {
          setSelectedItem(null);
          if (searchParams.get('item')) {
            const next = new URLSearchParams(searchParams);
            next.delete('item');
            setSearchParams(next, { replace: true });
          }
        }}
        title={selectedItem?.title}
      >
        {selectedItem && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div
              className="flex min-h-[260px] items-center justify-center rounded-lg p-4"
              style={{ background: 'var(--uika-stage-bg)' }}
            >
              <SafeImage src={selectedItem.imageUrl} alt={selectedItem.title} className="max-h-72 object-contain" />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="text-xs font-semibold" style={{ color: 'var(--uika-accent)' }}>
                  {selectedItem.badge} · {selectedItem.charTag}
                </div>
                <p className="leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                  {selectedItem.desc}
                </p>
                <dl className="uika-surface space-y-1.5 p-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{ui.detail.price}</dt>
                    <dd className="font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                      {selectedItem.priceText}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{ui.detail.types}</dt>
                    <dd style={{ color: 'var(--uika-text)' }}>{selectedItem.types}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{ui.detail.size}</dt>
                    <dd className="text-right" style={{ color: 'var(--uika-text)' }}>
                      {selectedItem.size}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{ui.detail.release}</dt>
                    <dd style={{ color: 'var(--uika-text)' }}>{selectedItem.releaseDate}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleWishlist(selectedItem.id)}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 border px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: wishlist.includes(selectedItem.id) ? 'var(--uika-accent)' : 'var(--uika-surface)',
                    borderColor: 'var(--uika-accent)',
                    color: wishlist.includes(selectedItem.id) ? '#0b0811' : 'var(--uika-accent-strong)',
                  }}
                >
                  <IconHeart size={14} filled={wishlist.includes(selectedItem.id)} />
                  <span>{wishlist.includes(selectedItem.id) ? ui.inWishlist : ui.addWishlist}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedItem.id, `/goods?item=${encodeURIComponent(selectedItem.id)}`)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-2 text-xs font-semibold"
                  style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text-soft)' }}
                >
                  {copiedId === selectedItem.id ? <IconCheck size={13} /> : <IconLink size={13} />}
                  <span>{copiedId === selectedItem.id ? t.common.copied : t.common.copyLink}</span>
                </button>
                <a
                  href={selectedItem.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text)' }}
                >
                  <span>{t.common.officialLink}</span>
                  <IconExternal size={13} />
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Wishlist Share Image & Local Storage Modal (mounted only when open) */}
      {shareOpen && (
        <WishlistShareModal
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          items={wishlistItems}
          totalCatalogCount={goods.length}
          onExportJson={handleExportWishlist}
          onTriggerImportJson={() => fileInputRef.current?.click()}
        />
      )}
    </div>
  );
};

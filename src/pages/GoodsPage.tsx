import React, { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import goodsDb from '../data/goods.json';
import type { GoodsItem, Lang } from '../data/types';
import { PageHeader } from '../components/shared/PageHeader';
import { Modal } from '../components/shared/Modal';
import { GothicSelect } from '../components/shared/GothicSelect';
import { SafeImage } from '../components/shared/SafeImage';
import { IconExternal, IconHeart } from '../components/shared/Icons';
import { WishlistShareModal } from '../components/goods/WishlistShareModal';

const GOODS_UI_I18N: Record<
  Lang,
  {
    itemTypes: [string, string][];
    allEras: string;
    series: [string, string][];
    exportShare: string;
    importJson: string;
    showing: string;
    localCacheNote: string;
  }
> = {
  'zh-CN': {
    itemTypes: [
      ['acstand', '立牌'],
      ['keyholder', '挂件'],
      ['badge', '徽章'],
      ['plush_figure', '毛绒 / 手办'],
      ['apparel_daily', '服饰 / 日用'],
      ['board_media', 'CD / 乐器 / 周边'],
    ],
    allEras: '全部年份',
    series: [
      ['all', '全部系列'],
      ['theater', 'prima aurora'],
      ['live', 'LIVE / 巡演'],
      ['store', '通贩 / 联动'],
      ['memorial', '生日 / 动画'],
      ['collector', '模型 / 影音盘'],
    ],
    exportShare: '导出收藏单 / 分享图',
    importJson: '导入',
    showing: '显示',
    localCacheNote: '收藏单与配置仅存于当前浏览器本地缓存，多用户互不影响',
  },
  'zh-TW': {
    itemTypes: [
      ['acstand', '立牌'],
      ['keyholder', '吊飾 / 掛件'],
      ['badge', '徽章'],
      ['plush_figure', '絨毛 / 模型'],
      ['apparel_daily', '服飾 / 日用'],
      ['board_media', 'CD / 樂器 / 周邊'],
    ],
    allEras: '全部年份',
    series: [
      ['all', '全部系列'],
      ['theater', 'prima aurora'],
      ['live', 'LIVE / 巡演'],
      ['store', '通販 / 聯動'],
      ['memorial', '生日 / 動畫'],
      ['collector', '模型 / 影音盤'],
    ],
    exportShare: '匯出收藏單 / 分享圖',
    importJson: '匯入',
    showing: '顯示',
    localCacheNote: '收藏單與設定僅存於目前瀏覽器本機快取，多用戶互不影響',
  },
  ja: {
    itemTypes: [
      ['acstand', 'アクリルスタンド'],
      ['keyholder', 'キーホルダー'],
      ['badge', '缶バッジ'],
      ['plush_figure', 'ぬいぐるみ・フィギュア'],
      ['apparel_daily', 'アパレル・雑貨'],
      ['board_media', 'CD・BD・機材'],
    ],
    allEras: '全年代',
    series: [
      ['all', '全シリーズ'],
      ['theater', 'prima aurora'],
      ['live', 'LIVE・ツアー'],
      ['store', 'ストア・コラボ'],
      ['memorial', 'バースデー・アニメ'],
      ['collector', 'フィギュア・円盤'],
    ],
    exportShare: '共有画像・出力',
    importJson: '読込',
    showing: '表示中',
    localCacheNote: '※ お気に入りはブラウザごとに個別保存されます',
  },
  en: {
    itemTypes: [
      ['acstand', 'Acrylic Stand'],
      ['keyholder', 'Keyholder'],
      ['badge', 'Can Badge'],
      ['plush_figure', 'Plush & Figure'],
      ['apparel_daily', 'Apparel & Daily'],
      ['board_media', 'CD / BD & Gear'],
    ],
    allEras: 'All Eras',
    series: [
      ['all', 'All Series'],
      ['theater', 'prima aurora'],
      ['live', 'LIVE / Tour'],
      ['store', 'Store / Collab'],
      ['memorial', 'Birthday / Anime'],
      ['collector', 'Figure / Disc'],
    ],
    exportShare: 'Export Share Card',
    importJson: 'Import',
    showing: 'Showing',
    localCacheNote: 'Wishlist is stored locally in your browser (per-user isolated)',
  },
};

export const GoodsPage: React.FC = () => {
  const { t, lang, wishlist, toggleWishlist, importWishlist } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const goods = goodsDb as GoodsItem[];

  const [itemType, setItemType] = useState('all');
  const [category, setCategory] = useState('all');
  const [era, setEra] = useState(() => searchParams.get('era') || 'all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price-asc' | 'price-desc'>('newest');
  const [search, setSearch] = useState('');
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GoodsItem | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const ui = GOODS_UI_I18N[lang];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = goods.filter((g) => {
      if (onlyWishlist && !wishlist.includes(g.id)) return false;
      if (itemType !== 'all' && g.itemType !== itemType) return false;
      if (category !== 'all' && g.category !== category) return false;
      if (era !== 'all' && g.era !== era) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.badge.toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q) ||
        g.itemTypeLabel.toLowerCase().includes(q)
      );
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'newest') return a.sortOrder - b.sortOrder;
      if (sortBy === 'oldest') return b.sortOrder - a.sortOrder;
      if (sortBy === 'price-asc') return a.priceNum - b.priceNum;
      return b.priceNum - a.priceNum;
    });
  }, [goods, onlyWishlist, wishlist, itemType, category, era, search, sortBy]);

  const wishlistItems = useMemo(() => {
    return goods.filter((g) => wishlist.includes(g.id));
  }, [goods, wishlist]);

  const wishlistTotal = useMemo(() => {
    return wishlistItems.reduce((sum, g) => sum + (g.priceNum || 0), 0);
  }, [wishlistItems]);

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

  return (
    <div className="uika-fade-in">
      <PageHeader
        roman="HALL IV // OFFICIAL MERCHANDISE & COLLECTIBLES"
        enTitle="COLLECTION"
        title={t.goods.title}
        desc={t.goods.desc}
        rightSlot={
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
        }
      />

      {/* Filter Panel */}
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

        {/* Series & Era Row */}
        <div className="flex flex-wrap items-center gap-2.5 border-t pt-4" style={{ borderColor: 'var(--uika-border-subtle)' }}>
          {[
            ['all', ui.allEras],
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

        {/* Search + Sort + Reset */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: 'var(--uika-border-subtle)' }}
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.goods.searchPlaceholder}
            aria-label={t.goods.searchPlaceholder}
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
                { value: 'newest', label: t.goods.sortNewest },
                { value: 'oldest', label: t.goods.sortOldest },
                { value: 'price-asc', label: t.goods.sortPriceAsc },
                { value: 'price-desc', label: t.goods.sortPriceDesc },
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
              title="Generate Wishlist Share Image & Manage Local Storage"
            >
              {ui.exportShare}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
              style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-soft)' }}
              title="Import Wishlist JSON"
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

      {/* Result Count & Per-Browser Cache Note */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
        <span className="tabular-nums">
          {ui.showing} <strong style={{ color: 'var(--uika-accent-strong)' }}>{filtered.length}</strong> / {goods.length}{' '}
          {t.common.itemsUnit}
        </span>
        <span className="text-[11px]">{ui.localCacheNote}</span>
      </div>

      {/* Goods Grid */}
      {filtered.length === 0 ? (
        <div className="uika-card py-12 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
          <p className="font-semibold">{t.common.emptyTitle}</p>
          <p className="mt-1 text-xs">{t.common.emptyHint}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((item) => {
            const wished = wishlist.includes(item.id);
            return (
              <article key={item.id} className="uika-card uika-card-interactive flex flex-col overflow-hidden">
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
                    aria-label={wished ? t.goods.inWishlist : t.goods.addWishlist}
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

      {/* Goods Detail Modal */}
      <Modal open={!!selectedItem} onClose={() => setSelectedItem(null)} title={selectedItem?.title}>
        {selectedItem && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div
              className="flex min-h-[260px] items-center justify-center rounded-lg p-4"
              style={{ background: 'var(--uika-stage-bg)' }}
            >
              <img src={selectedItem.imageUrl} alt={selectedItem.title} className="max-h-72 object-contain" />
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
                    <dt style={{ color: 'var(--uika-text-muted)' }}>Price</dt>
                    <dd className="font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                      {selectedItem.priceText}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>Types</dt>
                    <dd style={{ color: 'var(--uika-text)' }}>{selectedItem.types}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>Size</dt>
                    <dd className="text-right" style={{ color: 'var(--uika-text)' }}>
                      {selectedItem.size}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>Release</dt>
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
                  <span>{wishlist.includes(selectedItem.id) ? t.goods.inWishlist : t.goods.addWishlist}</span>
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

      {/* Wishlist Share Image & Local Storage Modal */}
      <WishlistShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        items={wishlistItems}
        totalCatalogCount={goods.length}
        onExportJson={handleExportWishlist}
        onTriggerImportJson={() => fileInputRef.current?.click()}
      />
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import {
  moenotesCards,
  moenotesVoices,
  pickI18n,
} from '../data/moenotes';
import { getUpcomingSchedule, type UpcomingKind } from '../utils/upcoming';
import goodsDb from '../data/goods.json';
import type { GoodsItem } from '../data/types';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { HeroOperaStage } from '../components/home/HeroOperaStage';
import { ArchiveDirectoryAstrolabe } from '../components/home/ArchiveDirectoryAstrolabe';
import { GothicDivider } from '../components/shared/GothicDivider';
import { SafeImage } from '../components/shared/SafeImage';
import {
  IconArrowRight,
  IconHeart,
  IconStop,
  IconVolume,
} from '../components/shared/Icons';

type GoodsQuickCat = 'latest' | 'acstand' | 'plush_figure' | 'board_media';

function findSupportCard(id: number) {
  return (
    moenotesCards.supportCards.find((c) => c.id === id) ||
    moenotesCards.bandSupportCards.find((c) => c.id === id)
  );
}

export const HomePage: React.FC = () => {
  const { lang, t, wishlist, toggleWishlist } = useApp();
  const player = useVoicePlayer();

  const [goodsCat, setGoodsCat] = useState<GoodsQuickCat>('latest');
  const [activeVoiceIdx, setActiveVoiceIdx] = useState(0);

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist]);
  const allGoods = goodsDb as GoodsItem[];

  // Harmonious 4-piece gallery row: 1 Arched Spotlight Pedestal + 3 Equal-Height Vitrine Pieces
  const featuredGoods = useMemo(() => {
    const sorted = [...allGoods].sort((a, b) => a.sortOrder - b.sortOrder);
    if (goodsCat === 'latest') {
      const nendo = sorted.find((g) => g.title.includes('ねんどろいど'));
      const rest = sorted.filter((g) => g.id !== nendo?.id).slice(0, 3);
      return nendo ? [nendo, ...rest] : sorted.slice(0, 4);
    }
    return sorted.filter((g) => g.itemType === goodsCat).slice(0, 4);
  }, [allGoods, goodsCat]);

  const upcomingItems = useMemo(() => getUpcomingSchedule().slice(0, 4), []);

  // 2 spacious curated poetic postcards (eliminates 3-card crowding)
  const postcards = useMemo(() => {
    const ids = [54, 31];
    return ids
      .map((id) => findSupportCard(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c && c.diary));
  }, []);

  const featuredVoices = useMemo(() => {
    const homeTalk = moenotesVoices.filter((v) => v.category === 'home_talk' && v.cueName?.includes('006')).slice(0, 3);
    const gacha = moenotesVoices.filter((v) => v.category === 'gacha').slice(0, 2);
    return [...homeTalk, ...gacha].slice(0, 5);
  }, []);

  const currentVoice = featuredVoices[activeVoiceIdx] || featuredVoices[0];

  const kindLabel = (kind: UpcomingKind): string => {
    if (kind === 'live') return t.home.upcoming.kindLive;
    if (kind === 'release') return t.home.upcoming.kindRelease;
    if (kind === 'collab') return t.home.upcoming.kindCollab;
    return t.home.upcoming.kindAnime;
  };

  const p = t.home.portal;

  return (
    <div className="uika-fade-in space-y-16 pb-12 sm:space-y-24">
      {/* =====================================================================
          ACT I — BOUNDLESS FULL-BLEED OPERA & STARLIGHT PROSCENIUM STAGE
         ===================================================================== */}
      <HeroOperaStage />

      {/* =====================================================================
          ACT II — LOGO-CENTERED CELESTIAL ASTROLABE & SINGLE HALL DOSSIER
         ===================================================================== */}
      <ArchiveDirectoryAstrolabe />

      <GothicDivider />

      {/* =====================================================================
          ACT III — SPACIOUS FULL-WIDTH GOODS VITRINE (1 SPOTLIGHT + 3 GALLERY)
         ===================================================================== */}
      <section className="below-fold-section space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--uika-border-subtle)' }}>
          <div>
            <span className="uika-font-en block text-[10px] tracking-[0.32em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
              {p.goodsRoman}
            </span>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <h2 className="uika-font-display text-xl tracking-[0.16em] sm:text-2xl" style={{ color: 'var(--uika-accent)' }}>
                {p.goodsTitleEn}
              </h2>
              <span className="text-xs tracking-[0.14em]" style={{ color: 'var(--uika-text-muted)' }}>
                {p.goodsTitleLocal}
              </span>
            </div>
          </div>

          {/* Minimal Hairline Category Tabs + Archive Link (No Boxy Button Clutter) */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-wrap items-center gap-4">
              {(
                [
                  ['latest', p.goodsCatLatest],
                  ['acstand', p.goodsCatAcrylic],
                  ['plush_figure', p.goodsCatFigure],
                  ['board_media', p.goodsCatDisc],
                ] as [GoodsQuickCat, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGoodsCat(key)}
                  className="cursor-pointer pb-1 text-xs tracking-[0.06em] transition-colors"
                  style={{
                    color: goodsCat === key ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    borderBottom: goodsCat === key ? '1.5px solid var(--uika-accent)' : '1.5px solid transparent',
                    fontWeight: goodsCat === key ? 600 : 400,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <Link
              to="/goods"
              className="btn-filigree-link text-xs"
            >
              <span>{formatMessage(p.goodsViewAll, { count: allGoods.length })}</span>
              <IconArrowRight size={12} className="filigree-link-arrow" />
            </Link>
          </div>
        </div>

        {/* Clean 4-Piece Horizontal Museum Row — Pure Photography, Crisp Title, Quiet Meta & Price */}
        <div className="goods-mobile-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGoods.map((item) => {
            const wished = wishlistSet.has(item.id);
            return (
              <article key={item.id} className="goods-card-item group flex flex-col">
                <div
                  className="vitrine-stage relative flex h-56 items-center justify-center overflow-hidden border p-5 transition-colors group-hover:border-[var(--uika-accent)]"
                  style={{ borderColor: 'var(--uika-border-subtle)' }}
                >
                  <Link
                    to={`/goods?item=${encodeURIComponent(item.id)}`}
                    className="flex h-44 w-full items-center justify-center"
                    aria-label={item.title}
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <button
                    type="button"
                    aria-label={wished ? t.goods.inWishlist : t.goods.addWishlist}
                    onClick={() => toggleWishlist(item.id)}
                    className="absolute top-2 right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border opacity-100 transition-colors"
                    style={{
                      backgroundColor: wished ? 'var(--uika-accent)' : 'var(--uika-glass)',
                      borderColor: wished ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                      color: wished ? '#ffffff' : 'var(--uika-text-muted)',
                    }}
                  >
                    <IconHeart size={13} filled={wished} />
                  </button>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between space-y-2.5">
                  <h3
                    className="line-clamp-2 text-[13px] font-medium leading-[1.55] transition-colors group-hover:text-[var(--uika-accent-strong)]"
                    style={{ color: 'var(--uika-text)', textWrap: 'pretty' }}
                  >
                    <Link
                      to={`/goods?item=${encodeURIComponent(item.id)}`}
                      className="no-underline"
                      style={{ color: 'inherit' }}
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <div className="goods-meta-row flex items-baseline justify-between gap-2 text-xs">
                    <span className="max-w-full truncate" style={{ color: 'var(--uika-text-muted)' }}>
                      {item.itemTypeLabel} · {item.releaseDate}
                    </span>
                    <span className="goods-price-value shrink-0 whitespace-nowrap tabular-nums">
                      {item.priceText}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <GothicDivider />

      {/* =====================================================================
          ACT IV — EDITORIAL FINALE: BORDERLESS SCHEDULE + POSTCARDS & VOICE
         ===================================================================== */}
      <section className="below-fold-section grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* LEFT (5 cols): Borderless Hairline Official Schedule */}
        <div className="space-y-5 lg:col-span-5">
          <div className="flex items-end justify-between border-b pb-3.5" style={{ borderColor: 'var(--uika-border-subtle)' }}>
            <div>
              <span className="uika-font-en block text-[10px] tracking-[0.28em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                {t.home.upcoming.roman}
              </span>
              <h2 className="uika-font-display mt-1 text-lg tracking-[0.16em]" style={{ color: 'var(--uika-accent)' }}>
                {t.home.upcoming.titleEn}
              </h2>
            </div>
            <Link
              to="/chronicle?tab=upcoming"
              className="btn-filigree-link text-xs"
            >
              <span>{t.home.upcoming.viewAll}</span>
              <IconArrowRight size={12} className="filigree-link-arrow" />
            </Link>
          </div>

          {upcomingItems.length === 0 ? (
            <p className="py-8 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
              {t.home.upcoming.empty}
            </p>
          ) : (
            <ul className="divide-y" style={{ borderColor: 'var(--uika-border-subtle)' }}>
              {upcomingItems.map((ev) => (
                <li key={ev.id} className="py-4 first:pt-1" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                  <Link to={ev.to} className="group block no-underline">
                    <div className="flex items-center justify-between gap-2 text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                      <span className="font-mono tabular-nums">
                        {ev.dateDisplay} · {kindLabel(ev.kind)}
                      </span>
                      <span
                        className="shrink-0 whitespace-nowrap"
                        style={{
                          color: ev.status === 'ongoing' ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                        }}
                      >
                        {ev.status === 'ongoing' ? t.home.upcoming.ongoingBadge : t.home.upcoming.upcomingBadge}
                      </span>
                    </div>
                    <div
                      className="mt-1.5 text-sm font-medium leading-snug transition-colors group-hover:text-[var(--uika-accent-strong)]"
                      style={{ color: 'var(--uika-text)' }}
                    >
                      {pickI18n(ev.title, lang)}
                    </div>
                    <p className="mt-1 truncate text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(ev.subtitle, lang)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT (7 cols): 2 Curated Poetic Postcards + Whisper-Quiet Voice Line */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-end justify-between border-b pb-3.5" style={{ borderColor: 'var(--uika-border-subtle)' }}>
            <div>
              <span className="uika-font-en block text-[10px] tracking-[0.28em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                {p.postcardsRoman}
              </span>
              <h2 className="uika-font-display mt-1 text-lg tracking-[0.16em]" style={{ color: 'var(--uika-accent)' }}>
                {p.postcardsTitleEn}
              </h2>
            </div>
            <Link to="/gallery?tab=diaries" className="btn-filigree-link text-xs">
              <span>{p.postcardsViewAll}</span>
              <IconArrowRight size={12} className="filigree-link-arrow" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {postcards.map((card, i) => {
              const excerpt = (card.diary ? pickI18n(card.diary, lang) : '')
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean)
                .slice(0, 2)
                .join('　');
              const playingThis = player.playingId === `diary-${card.id}`;
              return (
                <article key={card.id} className="group flex flex-col">
                  <Link
                    to="/gallery?tab=diaries"
                    className="relative block aspect-[16/10] w-full overflow-hidden border"
                    style={{ borderColor: 'var(--uika-border-subtle)' }}
                  >
                    <SafeImage
                      src={card.images.full}
                      alt={pickI18n(card.subtitle, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="mt-3.5 flex flex-1 flex-col justify-between space-y-2">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="uika-font-en text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                          NO. 0{i + 1} · {card.rarity}
                        </span>
                        {card.diaryAudioUrl && (
                          <button
                            type="button"
                            onClick={() => player.play(`diary-${card.id}`, card.diaryAudioUrl)}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] transition-colors hover:text-[var(--uika-accent-strong)]"
                            style={{ color: playingThis ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)' }}
                          >
                            <span className={`mini-vinyl-disc ${playingThis ? 'is-spinning' : ''}`} aria-hidden="true" />
                            <span>{playingThis ? 'STOP' : 'BGM'}</span>
                          </button>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm font-semibold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(card.subtitle, lang)}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                        {excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Whisper-Quiet Single-Line Borderless Voice Moment */}
          {currentVoice && (
            <div
              className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: 'var(--uika-border-subtle)' }}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text)' }}>
                  <span className="mr-2" style={{ color: 'var(--uika-accent)' }}>✦</span>
                  “{currentVoice.text.ja}”
                </p>
                {lang !== 'ja' && currentVoice.text.ja !== pickI18n(currentVoice.text, lang) && (
                  <p className="mt-0.5 truncate pl-5 text-[11.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(currentVoice.text, lang)}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <button
                  type="button"
                  onClick={() => player.play(currentVoice.id, currentVoice.audioUrl)}
                  className="btn-filigree-search text-xs"
                  style={{
                    borderColor: player.playingId === currentVoice.id ? 'var(--uika-accent)' : undefined,
                    color: player.playingId === currentVoice.id ? 'var(--uika-accent-strong)' : undefined,
                  }}
                >
                  {player.playingId === currentVoice.id ? <IconStop size={12} /> : <IconVolume size={12} />}
                  <span>{t.home.voices.playVoice}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVoiceIdx((i) => (i + 1) % featuredVoices.length)}
                  className="cursor-pointer text-[11px] transition-colors hover:text-[var(--uika-accent-strong)]"
                  style={{ color: 'var(--uika-text-muted)' }}
                >
                  {activeVoiceIdx + 1}/{featuredVoices.length} ↻
                </button>
                <Link
                  to="/gallery?tab=voices"
                  className="text-xs no-underline hover:underline"
                  style={{ color: 'var(--uika-accent)' }}
                >
                  {formatMessage(t.home.voices.allVoicesLink, { count: moenotesVoices.length })} →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

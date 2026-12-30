import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, usePersona } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import {
  moenotesCards,
  moenotesExtras,
  moenotesMusic,
  moenotesProfile,
  moenotesVoices,
  pickI18n,
  type I18nMap,
} from '../data/moenotes';
import { DISCOGRAPHY_RELEASES } from '../data/extra';
import { COLLABORATIONS_ARCHIVE } from '../data/collaborations';
import { LIVES_ARCHIVE } from '../data/lives';
import { getUpcomingSchedule, type UpcomingKind } from '../utils/upcoming';
import { resolveMediaUrl } from '../utils/media';
import goodsDb from '../data/goods.json';
import type { GoodsItem } from '../data/types';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { GothicDivider } from '../components/shared/GothicDivider';
import { SafeImage } from '../components/shared/SafeImage';
import {
  IconArrowRight,
  IconBag,
  IconCalendar,
  IconGamepad,
  IconHeart,
  IconImage,
  IconMusic,
  IconSearch,
  IconStop,
  IconUser,
  IconVolume,
} from '../components/shared/Icons';

const HALL_ICONS: Record<string, React.ReactNode> = {
  '/profile': <IconUser size={17} />,
  '/goods': <IconBag size={17} />,
  '/music': <IconMusic size={17} />,
  '/chronicle': <IconCalendar size={17} />,
  '/gallery': <IconImage size={17} />,
  '/game': <IconGamepad size={17} />,
};

interface HeroArtSlide {
  id: string;
  rarity: string;
  title: I18nMap;
  imageUrl: string;
  focalPosition: string;
}

type GoodsQuickCat = 'latest' | 'acstand' | 'plush_figure' | 'board_media';

// Keep decoded hero artworks pinned in memory across theme / slide switches
const decodedHeroCache = new Map<string, HTMLImageElement>();

function findMemberArt(id: number): string {
  return moenotesCards.memberCards.find((c) => c.id === id)?.images.full || '';
}

function findSupportCard(id: number) {
  return (
    moenotesCards.supportCards.find((c) => c.id === id) ||
    moenotesCards.bandSupportCards.find((c) => c.id === id)
  );
}

const DARK_HERO_SLIDES: HeroArtSlide[] = [
  {
    id: 'm-56',
    rarity: 'SSR',
    title: moenotesCards.memberCards.find((c) => c.id === 56)?.subtitle || {
      'zh-CN': '让思念响彻这瞬间',
      'zh-TW': '讓思念響徹這瞬間',
      ja: '刹那に想い響かせて',
      en: 'Echoing Feelings in an Instant',
      ko: '찰나에 마음을 울리며',
    },
    imageUrl: findMemberArt(56),
    focalPosition: '64% 22%',
  },
  {
    id: 'm-73',
    rarity: 'SSR',
    title: moenotesCards.memberCards.find((c) => c.id === 73)?.subtitle || {
      'zh-CN': '无餍之渴',
      'zh-TW': '無饜之渴',
      ja: '満ちることなき渇き',
      en: 'Insatiable Thirst',
      ko: '채워지지 않는 갈증',
    },
    imageUrl: findMemberArt(73),
    focalPosition: '62% 20%',
  },
  {
    id: 's-74',
    rarity: 'EX',
    title: findSupportCard(74)?.subtitle || {
      'zh-CN': 'Virtus',
      'zh-TW': 'Virtus',
      ja: 'Virtus',
      en: 'Virtus',
      ko: 'Virtus',
    },
    imageUrl: findSupportCard(74)?.images.full || '',
    focalPosition: '58% 24%',
  },
].filter((s) => Boolean(s.imageUrl));

const LIGHT_HERO_SLIDES: HeroArtSlide[] = [
  {
    id: 's-54',
    rarity: 'SSR',
    title: findSupportCard(54)?.subtitle || {
      'zh-CN': '半梦半醒之际的，我们',
      'zh-TW': '半夢半醒之際的，我們',
      ja: '微睡みの中で、私たち',
      en: 'Us in Half-Slumber',
      ko: '선잠 속에서, 우리들',
    },
    imageUrl: findSupportCard(54)?.images.full || '',
    focalPosition: '62% 26%',
  },
  {
    id: 's-31',
    rarity: 'SR',
    title: findSupportCard(31)?.subtitle || {
      'zh-CN': '深爱星星的少女的谎言',
      'zh-TW': '深愛星星的少女的謊言',
      ja: '星を愛した少女の嘘',
      en: 'The Lie of the Girl Who Loved the Stars',
      ko: '별을 사랑한 소녀의 거짓말',
    },
    imageUrl: findSupportCard(31)?.images.full || '',
    focalPosition: '64% 24%',
  },
  {
    id: 's-69',
    rarity: 'EX',
    title: findSupportCard(69)?.subtitle || {
      'zh-CN': 'prima aurora',
      'zh-TW': 'prima aurora',
      ja: 'prima aurora',
      en: 'prima aurora',
      ko: 'prima aurora',
    },
    imageUrl: findSupportCard(69)?.images.full || '',
    focalPosition: '58% 22%',
  },
].filter((s) => Boolean(s.imageUrl));

export const HomePage: React.FC = () => {
  const { lang, t, wishlist, toggleWishlist, setSearchOpen } = useApp();
  const { persona } = usePersona();
  const player = useVoicePlayer();

  const isDoloris = persona === 'doloris';
  const slides = isDoloris ? DARK_HERO_SLIDES : LIGHT_HERO_SLIDES;

  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [goodsCat, setGoodsCat] = useState<GoodsQuickCat>('latest');
  const [activeVoiceIdx, setActiveVoiceIdx] = useState(0);

  const safeSlideIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const activeSlide = slides[safeSlideIdx];

  // Preload & decode all 6 dual-mode hero artworks so slide & day/night switches never flash
  useEffect(() => {
    const urls = [...DARK_HERO_SLIDES, ...LIGHT_HERO_SLIDES].map((s) => resolveMediaUrl(s.imageUrl));
    urls.forEach((url) => {
      if (!url || decodedHeroCache.has(url)) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      decodedHeroCache.set(url, img);
    });
  }, []);

  // Gentle auto-advance on hero artwork reel (respects hover & prefers-reduced-motion)
  useEffect(() => {
    if (heroPaused || slides.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => window.clearInterval(id);
  }, [heroPaused, slides.length]);

  const wishlistSet = useMemo(() => new Set(wishlist), [wishlist]);
  const allGoods = goodsDb as GoodsItem[];

  const featuredGoods = useMemo(() => {
    const sorted = [...allGoods].sort((a, b) => a.sortOrder - b.sortOrder);
    if (goodsCat === 'latest') return sorted.slice(0, 6);
    return sorted.filter((g) => g.itemType === goodsCat).slice(0, 6);
  }, [allGoods, goodsCat]);

  const upcomingItems = useMemo(() => getUpcomingSchedule().slice(0, 5), []);

  const postcards = useMemo(() => {
    const ids = [54, 31, 53];
    return ids
      .map((id) => findSupportCard(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c && c.diary));
  }, []);

  const featuredVoices = useMemo(() => {
    const homeTalk = moenotesVoices.filter((v) => v.category === 'home_talk' && v.cueName?.includes('006')).slice(0, 3);
    const gacha = moenotesVoices.filter((v) => v.category === 'gacha').slice(0, 2);
    const liveStart = moenotesVoices.filter((v) => v.category === 'live_start').slice(0, 1);
    return [...homeTalk, ...gacha, ...liveStart].slice(0, 6);
  }, []);

  const currentVoice = featuredVoices[activeVoiceIdx] || featuredVoices[0];

  const totalStoryEps = useMemo(
    () =>
      moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0) +
      moenotesExtras.friendshipEpisodes.length +
      moenotesExtras.otherStories.length,
    []
  );

  const hallCounts = useMemo(
    () => ({
      releases: DISCOGRAPHY_RELEASES.length,
      tracks: moenotesMusic.length,
      lives: LIVES_ARCHIVE.length,
      voices: moenotesVoices.length,
      goods: allGoods.length,
      collabs: COLLABORATIONS_ARCHIVE.length,
      stories: totalStoryEps,
      degrees: moenotesExtras.degrees.length,
    }),
    [allGoods.length, totalStoryEps]
  );

  const kindLabel = (kind: UpcomingKind): string => {
    if (kind === 'live') return t.home.upcoming.kindLive;
    if (kind === 'release') return t.home.upcoming.kindRelease;
    if (kind === 'collab') return t.home.upcoming.kindCollab;
    return t.home.upcoming.kindAnime;
  };

  const p = t.home.portal;
  const bandBgmId = 'home-portal-bgm';
  const isBgmPlaying = player.playingId === bandBgmId;

  return (
    <div className="uika-fade-in space-y-10 pb-8 sm:space-y-12">
      {/* =====================================================================
          BAND 1 — CLASSICAL BAROQUE FULL-FRAME OFFICIAL ARTWORK HERO
         ===================================================================== */}
      <section
        className="home-artwork-hero"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-label="Featured Official Artwork"
      >
        {/* Curated official artwork backdrop (auto-matches Night / Daylight atmosphere) */}
        {slides.map((slide, idx) => (
          <img
            key={slide.id}
            src={resolveMediaUrl(slide.imageUrl)}
            alt={pickI18n(slide.title, lang)}
            className={`home-hero-art ${idx === safeSlideIdx ? 'is-active' : ''}`}
            style={{ objectPosition: slide.focalPosition }}
            loading={idx === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}

        {/* 3-Stop Feathered Scrim dissolving into --uika-bg (zero hard box, crisp AA+ contrast) */}
        <div className="home-hero-scrim" aria-hidden="true" />

        {/* Classical Baroque 1px Antique Gold Inset Frame with corner micro-diamonds */}
        <div className="home-hero-frame" aria-hidden="true">
          <span className="hero-corner hero-corner-tl" />
          <span className="hero-corner hero-corner-tr" />
          <span className="hero-corner hero-corner-bl" />
          <span className="hero-corner hero-corner-br" />
        </div>

        {/* Restrained Bottom-Left Editorial Content Layer */}
        <div className="relative z-10 flex h-full flex-col justify-end p-5 pt-44 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
            <div className="max-w-xl space-y-3.5 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="uika-font-en whitespace-nowrap border px-2.5 py-0.5 text-[10px] tracking-[0.22em] uppercase sm:tracking-[0.26em]"
                  style={{
                    borderColor: 'var(--uika-accent-dim)',
                    backgroundColor: 'var(--uika-glass)',
                    color: 'var(--uika-accent-strong)',
                  }}
                >
                  {p.heroKicker}
                </span>
                <span className="uika-font-en whitespace-nowrap text-[10px] tracking-[0.2em] uppercase sm:text-[10.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                  AVE MUJICA · SUMIMI
                </span>
              </div>

              <div>
                <h1 className="uika-codename text-3xl font-bold leading-[1.12] tracking-[0.12em] sm:text-5xl lg:text-[54px]">
                  {t.home.hero.displayName}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
                  <span className="uika-font-display tracking-[0.24em] uppercase" style={{ color: 'var(--uika-accent-strong)' }}>
                    MISUMI UIKA / DOLORIS
                  </span>
                  <span style={{ color: 'var(--uika-accent-dim)' }}>·</span>
                  <span style={{ color: 'var(--uika-text-soft)' }}>{pickI18n(moenotesProfile.voiceActor, lang)}</span>
                </div>
              </div>

              <p
                className="text-sm italic tracking-[0.06em] sm:text-[15px]"
                style={{ color: 'var(--uika-text-soft)' }}
              >
                {isDoloris ? '「我、悲しみを恐れるなかれ。」' : '「詩って伝わる気がするよね」'}
              </p>

              {/* Inline Wiki Quick Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex w-full max-w-md cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left text-xs transition-colors hover:border-[var(--uika-accent)]"
                style={{
                  backgroundColor: 'var(--uika-glass)',
                  borderColor: 'var(--uika-border)',
                  color: 'var(--uika-text-muted)',
                }}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <IconSearch size={14} className="shrink-0" />
                  <span className="truncate">{p.heroSearchPlaceholder}</span>
                </span>
                <kbd
                  className="uika-font-en shrink-0 rounded px-1.5 py-0.5 text-[10px]"
                  style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                >
                  ⌘K
                </kbd>
              </button>

              {/* Two Focused Primary Entries (No loud persona-switch button) */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/goods" className="btn-gothic primary">
                  <IconBag size={14} />
                  <span>{p.heroGoodsCta}</span>
                </Link>
                <Link to="/profile" className="btn-gothic secondary">
                  <IconUser size={14} />
                  <span>{p.heroProfileCta}</span>
                </Link>
              </div>
            </div>

            {/* Bottom-Right Artwork Caption & Subtle 01 / 03 Frame Switcher */}
            {activeSlide && (
              <div
                className="flex items-center justify-between gap-4 border px-3 py-2 lg:flex-col lg:items-end lg:gap-2 lg:px-3.5 lg:py-2.5"
                style={{
                  backgroundColor: 'var(--uika-glass)',
                  borderColor: 'var(--uika-border-subtle)',
                }}
              >
                <div className="text-left lg:text-right">
                  <div className="uika-font-en text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--uika-accent-strong)' }}>
                    {activeSlide.rarity} · {String(safeSlideIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-xs font-medium tracking-wider" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(activeSlide.title, lang)}
                  </div>
                </div>
                <div className="flex items-center gap-2" role="tablist" aria-label="Artwork slides">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeSlideIdx}
                      aria-label={pickI18n(s.title, lang)}
                      onClick={() => setSlideIdx(idx)}
                      className="h-2 cursor-pointer rounded-full transition-all"
                      style={{
                        width: idx === safeSlideIdx ? '24px' : '8px',
                        backgroundColor: idx === safeSlideIdx ? 'var(--uika-accent)' : 'var(--uika-border)',
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <GothicDivider />

      {/* =====================================================================
          BAND 2 — CURATED GOODS VITRINE (65%) + UPCOMING SCHEDULE DIRECTORY (35%)
         ===================================================================== */}
      <section className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
        {/* Left (65% / 8 cols): Official Goods Vitrine */}
        <div className="space-y-5 lg:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-3.5" style={{ borderColor: 'var(--uika-border)' }}>
            <div>
              <span className="uika-font-en block text-[10px] tracking-[0.32em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                {p.goodsRoman}
              </span>
              <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                <h2 className="uika-font-display text-xl tracking-[0.14em] sm:text-2xl" style={{ color: 'var(--uika-accent)' }}>
                  {p.goodsTitleEn}
                </h2>
                <span className="text-xs tracking-[0.14em]" style={{ color: 'var(--uika-text-muted)' }}>
                  {p.goodsTitleLocal}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/goods"
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold no-underline transition-colors hover:border-[var(--uika-accent)]"
                style={{
                  borderColor: 'var(--uika-border)',
                  backgroundColor: 'var(--uika-card)',
                  color: 'var(--uika-accent-strong)',
                }}
              >
                <span>{formatMessage(p.goodsViewAll, { count: allGoods.length })}</span>
                <IconArrowRight size={12} />
              </Link>
              <Link
                to="/goods"
                className="inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium no-underline transition-colors hover:border-[var(--uika-accent)]"
                style={{
                  borderColor: 'var(--uika-border-subtle)',
                  backgroundColor: 'var(--uika-bg-subtle)',
                  color: 'var(--uika-text-soft)',
                }}
                title={p.goodsShareBtn}
              >
                <IconHeart size={12} filled={wishlist.length > 0} />
                <span className="tabular-nums">{wishlist.length}</span>
              </Link>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-2">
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
                className="cursor-pointer border px-3 py-1 text-xs font-medium transition-colors"
                style={{
                  borderColor: goodsCat === key ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                  backgroundColor: goodsCat === key ? 'var(--uika-accent-soft)' : 'var(--uika-card)',
                  color: goodsCat === key ? 'var(--uika-accent-strong)' : 'var(--uika-text-soft)',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* 6 Curated Merch Vitrine Cards */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4">
            {featuredGoods.map((item) => {
              const wished = wishlistSet.has(item.id);
              return (
                <article key={item.id} className="uika-card uika-card-interactive flex flex-col overflow-hidden">
                  <div className="vitrine-stage relative flex h-40 items-center justify-center p-3.5 sm:h-44">
                    <Link
                      to={`/goods?item=${encodeURIComponent(item.id)}`}
                      className="flex h-full w-full items-center justify-center"
                      aria-label={item.title}
                    >
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label={wished ? t.goods.inWishlist : t.goods.addWishlist}
                      onClick={() => toggleWishlist(item.id)}
                      className="absolute top-2.5 right-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors"
                      style={{
                        backgroundColor: wished ? 'var(--uika-accent)' : 'var(--uika-glass)',
                        borderColor: 'var(--uika-accent)',
                        color: wished ? '#0b0811' : 'var(--uika-accent-strong)',
                      }}
                    >
                      <IconHeart size={12} filled={wished} />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <div className="truncate text-[10.5px]" style={{ color: 'var(--uika-accent)' }}>
                        {item.itemTypeLabel} · {item.releaseDate}
                      </div>
                      <h3 className="mt-1 line-clamp-2 text-xs font-semibold leading-snug" style={{ color: 'var(--uika-text)' }}>
                        <Link
                          to={`/goods?item=${encodeURIComponent(item.id)}`}
                          className="no-underline hover:underline"
                          style={{ color: 'inherit' }}
                        >
                          {item.title}
                        </Link>
                      </h3>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t pt-2" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                      <strong className="text-xs tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                        {item.priceText}
                      </strong>
                      <Link
                        to={`/goods?item=${encodeURIComponent(item.id)}`}
                        className="text-[11px] no-underline hover:underline"
                        style={{ color: 'var(--uika-text-muted)' }}
                      >
                        {t.common.details}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right (35% / 4 cols): Classical Directory-Style Upcoming Official Schedule */}
        <aside className="ornate-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-4">
          <div>
            <div className="border-b pb-3" style={{ borderColor: 'var(--uika-border)' }}>
              <span className="uika-font-en block text-[10px] tracking-[0.28em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                {t.home.upcoming.roman}
              </span>
              <h2 className="uika-font-display mt-1 text-lg tracking-[0.14em]" style={{ color: 'var(--uika-accent)' }}>
                {t.home.upcoming.titleEn}
              </h2>
              <p className="mt-0.5 text-[11.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                {t.home.upcoming.titleLocal}
              </p>
            </div>

            {upcomingItems.length === 0 ? (
              <p className="py-8 text-center text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                {t.home.upcoming.empty}
              </p>
            ) : (
              <ul className="divide-y" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                {upcomingItems.map((ev) => (
                  <li key={ev.id} className="py-3.5 first:pt-4 last:pb-2" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                    <Link to={ev.to} className="group block no-underline">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums" style={{ color: 'var(--uika-accent)' }}>
                          <span aria-hidden="true">◆</span>
                          <span>{ev.dateDisplay}</span>
                        </span>
                        <span
                          className="shrink-0 px-1.5 py-0.5 text-[10px] font-semibold"
                          style={{
                            backgroundColor:
                              ev.status === 'ongoing' ? 'var(--uika-status-ok-bg)' : 'var(--uika-status-warn-bg)',
                            color:
                              ev.status === 'ongoing' ? 'var(--uika-status-ok-text)' : 'var(--uika-status-warn-text)',
                          }}
                        >
                          {ev.status === 'ongoing' ? t.home.upcoming.ongoingBadge : t.home.upcoming.upcomingBadge}
                        </span>
                      </div>

                      <div
                        className="mt-1.5 text-xs font-semibold leading-snug transition-colors group-hover:text-[var(--uika-accent-strong)]"
                        style={{ color: 'var(--uika-text)' }}
                      >
                        <span
                          className="mr-1.5 inline-block border px-1 py-0.5 text-[9.5px] font-medium align-middle"
                          style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text-muted)' }}
                        >
                          {kindLabel(ev.kind)}
                        </span>
                        <span className="align-middle">{pickI18n(ev.title, lang)}</span>
                      </div>

                      <p className="mt-1 truncate text-[11.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                        {pickI18n(ev.subtitle, lang)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-4 border-t pt-3.5" style={{ borderColor: 'var(--uika-border)' }}>
            <Link
              to="/chronicle?tab=upcoming"
              className="inline-flex w-full items-center justify-between text-xs font-semibold no-underline transition-colors hover:text-[var(--uika-accent-strong)]"
              style={{ color: 'var(--uika-accent)' }}
            >
              <span>{t.home.upcoming.viewAll}</span>
              <IconArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </section>

      <GothicDivider />

      {/* =====================================================================
          BAND 3 — POETIC SNAP POSTCARDS (IMAGE ABOVE PURE PAPER) + VOICE STRIP
         ===================================================================== */}
      <section className="below-fold-section space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-3.5" style={{ borderColor: 'var(--uika-border)' }}>
          <div>
            <span className="uika-font-en block text-[10px] tracking-[0.32em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
              {p.postcardsRoman}
            </span>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <h2 className="uika-font-display text-xl tracking-[0.14em] sm:text-2xl" style={{ color: 'var(--uika-accent)' }}>
                {p.postcardsTitleEn}
              </h2>
              <span className="text-xs tracking-[0.14em]" style={{ color: 'var(--uika-text-muted)' }}>
                {p.postcardsTitleLocal}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {moenotesProfile.band.bgmAudioUrl && (
              <button
                type="button"
                onClick={() => player.play(bandBgmId, moenotesProfile.band.bgmAudioUrl)}
                className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--uika-accent)]"
                style={{
                  borderColor: isBgmPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                  backgroundColor: isBgmPlaying ? 'var(--uika-accent-soft)' : 'var(--uika-card)',
                  color: isBgmPlaying ? 'var(--uika-accent-strong)' : 'var(--uika-text-soft)',
                }}
              >
                {isBgmPlaying ? (
                  <span className="eq-bars" aria-hidden="true">
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                    <span className="eq-bar" />
                  </span>
                ) : (
                  <IconVolume size={13} />
                )}
                <span>{t.home.hero.playMotifBgm}</span>
              </button>
            )}
            <Link
              to="/gallery?tab=diaries"
              className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold no-underline transition-colors hover:border-[var(--uika-accent)]"
              style={{
                borderColor: 'var(--uika-border)',
                backgroundColor: 'var(--uika-card)',
                color: 'var(--uika-accent-strong)',
              }}
            >
              <span>{p.postcardsViewAll}</span>
              <IconArrowRight size={12} />
            </Link>
          </div>
        </div>

        {/* 3 Wide 16:10 Postcards — Strictly Zero Text Overlaid on Images */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {postcards.map((card) => {
            const excerpt = (card.diary ? pickI18n(card.diary, lang) : '')
              .split('\n')
              .map((s) => s.trim())
              .filter(Boolean)
              .slice(0, 3)
              .join('　');
            return (
              <article key={card.id} className="uika-card uika-card-interactive flex flex-col overflow-hidden">
                <Link to="/gallery?tab=diaries" className="block aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={card.images.full}
                    alt={pickI18n(card.subtitle, lang)}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5" style={{ backgroundColor: 'var(--uika-card)' }}>
                  <div>
                    <div className="uika-font-en text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                      {card.rarity} · SNAP DIARY
                    </div>
                    <h3 className="mt-1 text-sm font-bold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(card.subtitle, lang)}
                    </h3>
                    <p className="editorial-prose mt-2.5 line-clamp-3 text-xs" style={{ color: 'var(--uika-text-soft)' }}>
                      {excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                    <Link
                      to="/gallery?tab=diaries"
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold no-underline hover:underline"
                      style={{ color: 'var(--uika-accent-strong)' }}
                    >
                      <span>{t.common.details}</span>
                      <IconArrowRight size={11} />
                    </Link>
                    {card.diaryAudioUrl && (
                      <button
                        type="button"
                        onClick={() => player.play(`diary-${card.id}`, card.diaryAudioUrl)}
                        className="inline-flex cursor-pointer items-center gap-1 border px-2 py-0.5 text-[11px] transition-colors"
                        style={{
                          borderColor: player.playingId === `diary-${card.id}` ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                          backgroundColor: player.playingId === `diary-${card.id}` ? 'var(--uika-accent-soft)' : 'transparent',
                          color: 'var(--uika-accent-strong)',
                        }}
                      >
                        {player.playingId === `diary-${card.id}` ? <IconStop size={11} /> : <IconVolume size={11} />}
                        <span>BGM</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sleek Single-Bar Representative Voice Strip */}
        {currentVoice && (
          <div
            className="ornate-card flex flex-col gap-3.5 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4"
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="uika-font-en text-[10px] font-semibold tracking-[0.22em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                  {p.voiceStripLabel}
                </span>
                <div className="flex flex-wrap gap-1">
                  {featuredVoices.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveVoiceIdx(idx)}
                      className="cursor-pointer border px-2 py-0.5 text-[10.5px] transition-colors"
                      style={{
                        borderColor: activeVoiceIdx === idx ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                        backgroundColor: activeVoiceIdx === idx ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                        color: activeVoiceIdx === idx ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                      }}
                    >
                      {pickI18n(v.subLabel, lang)}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                “{currentVoice.text.ja}”
                {lang !== 'ja' && currentVoice.text.ja !== pickI18n(currentVoice.text, lang) && (
                  <span className="ml-2 text-xs font-normal" style={{ color: 'var(--uika-text-muted)' }}>
                    — {pickI18n(currentVoice.text, lang)}
                  </span>
                )}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => player.play(currentVoice.id, currentVoice.audioUrl)}
                className="inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: 'var(--uika-accent)',
                  backgroundColor: player.playingId === currentVoice.id ? 'var(--uika-accent)' : 'var(--uika-accent-soft)',
                  color: player.playingId === currentVoice.id ? '#07050a' : 'var(--uika-accent-strong)',
                }}
              >
                {player.playingId === currentVoice.id ? <IconStop size={12} /> : <IconVolume size={13} />}
                <span>{t.home.voices.playVoice}</span>
              </button>
              <Link
                to="/gallery?tab=voices"
                className="inline-flex items-center gap-1 text-xs font-semibold no-underline hover:underline"
                style={{ color: 'var(--uika-accent)' }}
              >
                <span>{formatMessage(t.home.voices.allVoicesLink, { count: moenotesVoices.length })}</span>
                <IconArrowRight size={12} />
              </Link>
            </div>
          </div>
        )}
      </section>

      <GothicDivider />

      {/* =====================================================================
          BAND 4 — SIX EXHIBITION HALLS CLASSICAL ENCYCLOPEDIA DIRECTORY
         ===================================================================== */}
      <section className="below-fold-section">
        <div className="section-header">
          <span className="section-roman">EXHIBITION INDEX // SIX ARCHIVE HALLS</span>
          <h2 className="section-title-en">ARCHIVE DIRECTORY</h2>
          <div className="section-title-jp">{t.home.hallsTitle}</div>
          <p className="mx-auto mt-2 max-w-2xl text-xs" style={{ color: 'var(--uika-text-muted)' }}>
            {t.home.hallsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.home.hallCards.map((hall) => (
            <div key={hall.path} className="ornate-card ornate-card-light flex flex-col justify-between p-6">
              <div>
                <div
                  className="mb-3 flex items-center justify-between gap-2 border-b pb-2.5"
                  style={{ borderColor: 'var(--uika-border-subtle)' }}
                >
                  <span className="uika-font-en text-[10.5px] font-semibold tracking-[0.22em]" style={{ color: 'var(--uika-accent)' }}>
                    {hall.code}
                  </span>
                  <span style={{ color: 'var(--uika-accent-strong)' }}>{HALL_ICONS[hall.path]}</span>
                </div>

                <Link to={hall.path} className="group block no-underline">
                  <h3
                    className="text-base font-bold tracking-wide transition-colors group-hover:text-[var(--uika-accent-strong)]"
                    style={{ color: 'var(--uika-text)' }}
                  >
                    {hall.title}
                  </h3>
                </Link>
                <div className="mt-1 text-[11px] font-medium tabular-nums" style={{ color: 'var(--uika-accent)' }}>
                  {formatMessage(hall.badge, hallCounts)}
                </div>
                <p className="editorial-prose mt-2.5 text-xs" style={{ color: 'var(--uika-text-soft)' }}>
                  {formatMessage(hall.desc, hallCounts)}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t pt-3.5" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                <div className="flex flex-wrap gap-1.5">
                  {hall.subLinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      className="border px-2 py-0.5 text-[11px] no-underline transition-colors hover:border-[var(--uika-accent)] hover:text-[var(--uika-accent-strong)]"
                      style={{
                        borderColor: 'var(--uika-border-subtle)',
                        backgroundColor: 'var(--uika-bg-subtle)',
                        color: 'var(--uika-text-soft)',
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>

                <Link
                  to={hall.path}
                  className="uika-font-en inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase no-underline transition-transform hover:translate-x-0.5"
                  style={{ color: 'var(--uika-accent-strong)' }}
                >
                  <span>{t.home.enterHall}</span>
                  <IconArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, usePersona } from '../../context/AppContext';
import { moenotesCards, moenotesProfile, pickI18n, type I18nMap } from '../../data/moenotes';
import { resolveMediaUrl } from '../../utils/media';
import { IconArrowRight, IconBag, IconSearch } from '../shared/Icons';

interface OperaLayerSlide {
  id: string;
  rarity: string;
  title: I18nMap;
  bgUrl: string;
  charUrl: string;
  /** Per-slide optical framing calibrated from actual cutout aspect & empty padding */
  charStyle: React.CSSProperties;
  /** Optional per-slide backdrop style override (e.g. luminous cathedral sunbeams in Daylight) */
  bgStyle?: React.CSSProperties;
  /** Softly feathers left/right PNG edges for full-bleed dark-aura cutouts like SSR 73 */
  featherSides?: boolean;
}

function getMember(id: number) {
  return moenotesCards.memberCards.find((c) => c.id === id);
}

const NIGHT_OPERA_SLIDES: OperaLayerSlide[] = [
  {
    id: 'op-56',
    rarity: 'SSR',
    title: getMember(56)?.subtitle || {
      'zh-CN': '让思念响彻这瞬间',
      'zh-TW': '讓思念響徹這瞬間',
      ja: '刹那に想い響かせて',
      en: 'Echoing Feelings in an Instant',
      ko: '찰나에 마음을 울리며',
    },
    bgUrl: getMember(56)?.images.background || moenotesProfile.band.images.stageBackground,
    charUrl: getMember(56)?.images.character || moenotesProfile.images.sprite,
    charStyle: { transform: 'translate3d(0px, 12px, 0) scale(1.07)' },
  },
  {
    id: 'op-73',
    rarity: 'SSR',
    title: getMember(73)?.subtitle || {
      'zh-CN': '无餍之渴',
      'zh-TW': '無饜之渴',
      ja: '満ちることなき渇き',
      en: 'Insatiable Thirst',
      ko: '채워지지 않는 갈증',
    },
    bgUrl: getMember(73)?.images.background || moenotesProfile.band.images.stageBackground,
    charUrl: getMember(73)?.images.character || moenotesProfile.images.sprite,
    charStyle: { transformOrigin: '50% 70%', transform: 'translate3d(-12px, 16px, 0) scale(1.06)' },
    featherSides: true,
  },
  {
    id: 'op-78',
    rarity: 'SR',
    title: getMember(78)?.subtitle || {
      'zh-CN': '单膝跪地，献上忠诚',
      'zh-TW': '單膝跪地，獻上忠誠',
      ja: '跪いて、忠誠を',
      en: 'Kneeling in Devotion',
      ko: '무릎 꿇고, 충성을',
    },
    bgUrl: getMember(78)?.images.background || moenotesProfile.band.images.stageBackground,
    charUrl: getMember(78)?.images.character || moenotesProfile.images.sprite,
    charStyle: { transformOrigin: '50% 60%', transform: 'translate3d(10px, 24px, 0) scale(1.16)' },
  },
];

const DAY_OPERA_SLIDES: OperaLayerSlide[] = [
  {
    id: 'op-day-31',
    rarity: 'SR',
    title: getMember(31)?.subtitle || {
      'zh-CN': '背负着谎言',
      'zh-TW': '背負著謊言',
      ja: '偽りを背負いながら',
      en: 'Carrying a Lie',
      ko: '거짓을 짊어진 채',
    },
    // Strictly uses MemberCard 31's OWN official starry arena stage background
    bgUrl: getMember(31)?.images.background || moenotesProfile.band.images.stageBackground,
    charUrl: getMember(31)?.images.character || moenotesProfile.images.sprite,
    charStyle: { transformOrigin: '50% 60%', transform: 'translate3d(6px, 22px, 0) scale(1.16)' },
    bgStyle: { opacity: 0.58, filter: 'brightness(1.16) saturate(1.14)' },
  },
  {
    id: 'op-day-78',
    rarity: 'SR',
    title: getMember(78)?.subtitle || {
      'zh-CN': '单膝跪地，献上忠诚',
      'zh-TW': '單膝跪地，獻上忠誠',
      ja: '跪いて、忠誠を',
      en: 'Kneeling in Devotion',
      ko: '무릎 꿇고, 충성을',
    },
    // Strictly uses MemberCard 78's OWN official royal stage background
    bgUrl: getMember(78)?.images.background || moenotesProfile.band.images.stageBackground,
    charUrl: getMember(78)?.images.character || moenotesProfile.images.sprite,
    charStyle: { transformOrigin: '50% 60%', transform: 'translate3d(10px, 24px, 0) scale(1.16)' },
    bgStyle: { opacity: 0.44, filter: 'brightness(1.32) contrast(0.92) saturate(1.04) sepia(0.14)' },
  },
  {
    id: 'op-day-casual',
    rarity: 'UIKA',
    title: {
      'zh-CN': '白昼星光 · 三角初华',
      'zh-TW': '白晝星光 · 三角初華',
      ja: '陽だまりの初華 · 私服',
      en: 'Daylight Stargazer · Uika',
      ko: '햇살 아래의 우이카 · 사복',
    },
    // Strictly uses Uika's OWN official room background warmed with golden sunlight grading
    bgUrl: moenotesProfile.band.images.roomBackground,
    charUrl: moenotesProfile.images.casualSprite || moenotesProfile.images.sprite,
    // Top-anchored three-quarter editorial crop so Uika's face & shoulders stay framed inside the arch apex on every viewport
    charStyle: { transformOrigin: '50% 0%', transform: 'translate3d(0px, 34px, 0) scale(1.26)' },
    bgStyle: { opacity: 0.5, filter: 'brightness(1.16) saturate(1.08) sepia(0.16)' },
  },
];

// Pin decoded cutouts in memory so switching slides or Night/Day is instant
const operaPreloadCache = new Map<string, HTMLImageElement>();

export const HeroOperaStage: React.FC = () => {
  const { lang, t, setSearchOpen } = useApp();
  const { persona } = usePersona();
  const isDoloris = persona === 'doloris';
  const slides = isDoloris ? NIGHT_OPERA_SLIDES : DAY_OPERA_SLIDES;

  const [idx, setIdx] = useState(0);
  const safeIdx = idx % slides.length;
  const active = slides[safeIdx]!;

  // Zero-re-render 3-layer mouse depth parallax refs
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const archLayerRef = useRef<HTMLDivElement | null>(null);
  const charLayerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const urls = [...NIGHT_OPERA_SLIDES, ...DAY_OPERA_SLIDES].flatMap((s) => [
      resolveMediaUrl(s.bgUrl),
      resolveMediaUrl(s.charUrl),
    ]);
    urls.forEach((u) => {
      if (!u || operaPreloadCache.has(u)) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = u;
      if (typeof img.decode === 'function') img.decode().catch(() => {});
      operaPreloadCache.set(u, img);
    });
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.06)`;
      }
      if (archLayerRef.current) {
        archLayerRef.current.style.transform = `translate3d(${(nx * 7).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
      }
      if (charLayerRef.current) {
        charLayerRef.current.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (bgLayerRef.current) bgLayerRef.current.style.transform = 'translate3d(0, 0, 0) scale(1.04)';
    if (archLayerRef.current) archLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (charLayerRef.current) charLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const p = t.home.portal;
  const leadLines = pickI18n(
    {
      'zh-CN': '收录官方周边图鉴与唱片词作意象，\n完整编纂逐场 LIVE 纪事与动画全史。',
      'zh-TW': '收錄官方周邊圖鑑與唱片詞作意象，\n完整編纂逐場 LIVE 紀事與動畫全史。',
      ja: '公式グッズ図鑑と楽曲・作詞の世界、\n公演別 LIVE 記録とアニメ全13話の軌跡を編纂。',
      en: 'Official merchandise compendium, discography & lyric motifs,\nstructured live archive, and complete anime trajectory.',
      ko: '공식 굿즈 도감과 음반·작사 세계,\n공연별 LIVE 기록과 애니메이션 전 13화의 궤적을 집대성.',
    },
    lang
  );

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="opera-fullbleed-hero"
      aria-label="Misumi Uika / Doloris Grand Stage"
    >
      {/* Layer 1: Boundless Full-Bleed Parallax Stage / Daylight Backdrop */}
      <div ref={bgLayerRef} className="opera-bg-layer" aria-hidden="true">
        <img
          key={`${active.id}-${active.bgUrl}`}
          src={resolveMediaUrl(active.bgUrl)}
          alt=""
          className="h-full w-full object-cover transition-opacity duration-700"
          style={
            active.bgStyle || {
              opacity: isDoloris ? 0.44 : 0.54,
              filter: isDoloris ? 'brightness(0.72) saturate(1.15)' : 'brightness(1.22) saturate(1.12)',
            }
          }
          decoding="async"
        />
        {!isDoloris && <div className="opera-day-atmosphere" />}
        <div className="opera-fullbleed-scrim" />
      </div>

      {/* Inner Editorial Container — Open, Borderless, Asymmetric 5:7 Composition */}
      <div className="relative z-10 mx-auto grid min-h-[560px] w-full max-w-[1360px] grid-cols-1 items-center gap-6 px-5 pt-10 pb-14 sm:px-10 lg:min-h-[650px] lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-12 lg:pb-16">
        {/* LEFT COLUMN (5 cols): Sculptural Editorial Playbill — Restrained, Airy, Cohesive */}
        <div className="flex items-start gap-5 lg:col-span-5 lg:pl-2">
          {/* Delicate Vertical Japanese Epigraph */}
          <div className="hidden shrink-0 flex-col items-center gap-3 pt-2 sm:flex" aria-hidden="true">
            <span className="text-[10px]" style={{ color: 'var(--uika-accent)' }}>✦</span>
            <span
              className="text-xs tracking-[0.36em]"
              style={{
                writingMode: 'vertical-rl',
                color: 'var(--uika-accent-strong)',
                opacity: 0.88,
              }}
            >
              {isDoloris ? '我、悲しみを恐れるなかれ' : '詩って伝わる気がするよね'}
            </span>
            <span
              className="h-14 w-px"
              style={{ background: 'linear-gradient(180deg, var(--uika-accent), transparent)' }}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-6">
            {/* Borderless Filigree Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-px w-7 shrink-0" style={{ backgroundColor: 'var(--uika-accent)' }} aria-hidden="true" />
              <span className="uika-font-en text-[11px] tracking-[0.18em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                NO. 06 · AVE MUJICA &amp; SUMIMI
              </span>
            </div>

            {/* Monumental Display Title (Classical Literary Serif + Preserved Cinzel Decorative Subtitle) */}
            <div>
              <h1 className="uika-codename text-4xl leading-[1.14] tracking-[0.18em] sm:text-5xl lg:text-[62px]">
                {t.home.hero.displayName}
              </h1>
              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
                <span className="uika-font-display whitespace-nowrap text-sm tracking-[0.18em] uppercase sm:text-[15px]" style={{ color: 'var(--uika-accent-strong)' }}>
                  {isDoloris ? 'DOLORIS · MISUMI UIKA' : 'MISUMI UIKA · DOLORIS'}
                </span>
                <span className="hidden text-[11px] sm:inline" style={{ color: 'var(--uika-accent-dim)' }} aria-hidden="true">◆</span>
                <span className="whitespace-nowrap text-xs tracking-[0.12em]" style={{ color: 'var(--uika-text-muted)' }}>
                  {pickI18n(moenotesProfile.voiceActor, lang)}
                </span>
              </div>
            </div>

            {/* Concise Balanced Two-Line Atmospheric Lead (Zero 2-Char Orphan Wraps) */}
            <p className="max-w-[34rem] whitespace-pre-line text-xs leading-[1.95] tracking-[0.04em] sm:text-sm" style={{ color: 'var(--uika-text-soft)', textWrap: 'balance' }}>
              {leadLines}
            </p>

            {/* Bespoke Jewel-Filigree Theatrical Action Row */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link to="/goods" className="btn-filigree-primary">
                <span className="filigree-diamond" aria-hidden="true">◆</span>
                <IconBag size={14} />
                <span>{p.heroGoodsCta}</span>
                <span className="filigree-diamond" aria-hidden="true">◆</span>
              </Link>

              <Link to="/profile" className="btn-filigree-link">
                <span>{p.heroProfileCta}</span>
                <IconArrowRight size={13} className="filigree-link-arrow" />
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="btn-filigree-search hero-kbd"
                aria-label={t.header.searchBtn}
                title={p.heroSearchPlaceholder}
              >
                <IconSearch size={13} />
                <span className="uika-font-en text-[11px] tracking-[0.16em]">⌘K</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT STAGE (7 cols): Floating Gothic Arch + Breakout 3-Layer Character Cutout */}
        <div className="opera-stage-col relative flex h-[430px] flex-col items-center justify-end sm:h-[520px] lg:col-span-7 lg:h-[590px]">
          {/* Layer 2: Floating Gothic Lancet Arch & Slow-Orbiting Brass Celestial Rings (No Heavy Box) */}
          <div ref={archLayerRef} className="opera-arch-layer pointer-events-none absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 460 540" className="h-full w-full max-w-[490px]" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id="operaHaloOpen" cx="50%" cy="42%" r="50%">
                  <stop offset="0%" stopColor={isDoloris ? '#d4af6a' : '#f4ca6c'} stopOpacity={isDoloris ? '0.26' : '0.42'} />
                  <stop offset="52%" stopColor={isDoloris ? '#7b182c' : '#d89b38'} stopOpacity={isDoloris ? '0.12' : '0.14'} />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="operaArchStroke" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="var(--uika-accent-strong)" stopOpacity="0.95" />
                  <stop offset="68%" stopColor="var(--uika-accent)" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="var(--uika-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>

              <circle cx="230" cy="220" r="214" fill="url(#operaHaloOpen)" />

              {/* Slowly Rotating Outer Brass Celestial Ring */}
              <g className="opera-ring-spin" style={{ transformOrigin: '230px 218px' }}>
                <circle cx="230" cy="218" r="186" stroke="var(--uika-accent)" strokeWidth={isDoloris ? '0.9' : '1.1'} strokeDasharray="2 7" opacity={isDoloris ? '0.58' : '0.78'} />
                <circle cx="230" cy="218" r="172" stroke="var(--uika-accent-dim)" strokeWidth="0.65" opacity={isDoloris ? '0.38' : '0.55'} />
                <path
                  d="M230 24 L233 36 L230 33 L227 36 Z M230 412 L233 400 L230 403 L227 400 Z M36 218 L48 221 L45 218 L48 215 Z M424 218 L412 221 L415 218 L412 215 Z"
                  fill="var(--uika-accent)"
                  opacity={isDoloris ? '0.72' : '0.9'}
                />
              </g>

              {/* Counter-Rotating Inner Octagram Ring */}
              <g className="opera-ring-spin-reverse" style={{ transformOrigin: '230px 218px' }}>
                <circle cx="230" cy="218" r="138" stroke="var(--uika-accent)" strokeWidth="0.75" strokeDasharray="10 6 2 6" opacity="0.4" />
              </g>

              {/* Open Gothic Pointed Cathedral Arch (fades seamlessly at base — zero hard bottom line!) */}
              <path
                d="M 68 510 L 68 226 Q 68 96 230 22 Q 392 96 392 226 L 392 510"
                stroke="url(#operaArchStroke)"
                strokeWidth="1.6"
              />
              <path
                d="M 80 498 L 80 230 Q 80 112 230 40 Q 380 112 380 230 L 380 498"
                stroke="url(#operaArchStroke)"
                strokeWidth="0.75"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              {/* Apex 4-Pointed Star Finial */}
              <path
                d="M230 6 L234 19 L247 23 L234 27 L230 40 L226 27 L213 23 L226 19 Z"
                fill="var(--uika-accent-strong)"
              />
            </svg>
          </div>

          {/* Layer 3: Foreground Transparent Cutout Breaking Out of Arch + Soft Bottom Mist Feather */}
          <div ref={charLayerRef} className="opera-char-layer opera-char-mask pointer-events-none relative z-10 flex h-full w-full items-end justify-center overflow-visible">
            <div className="l2d-float-breath flex h-full w-full items-end justify-center">
              <img
                key={active.id}
                src={resolveMediaUrl(active.charUrl)}
                alt={pickI18n(active.title, lang)}
                className={`max-h-[100%] max-w-[100%] object-contain object-bottom drop-shadow-[0_24px_42px_rgba(0,0,0,0.45)] ${
                  active.featherSides ? 'opera-char-feather-sides' : ''
                }`}
                style={{ transformOrigin: '50% 85%', ...active.charStyle }}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          {/* Delicate Minimal Plate Reel Anchored Under the Artwork (Expanded Touch Hit-Box) */}
          <div className="relative z-20 mt-1 flex items-center gap-4">
            <span className="uika-font-en text-[11px] tracking-[0.18em] uppercase" style={{ color: 'var(--uika-accent)' }}>
              {active.rarity} · {pickI18n(active.title, lang)}
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Stage plates">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === safeIdx}
                  aria-label={pickI18n(s.title, lang)}
                  onClick={() => setIdx(i)}
                  className="stage-plate-dot h-1.5 cursor-pointer rounded-full transition-all duration-300"
                  style={{
                    width: i === safeIdx ? '26px' : '8px',
                    backgroundColor: i === safeIdx ? 'var(--uika-accent-strong)' : 'var(--uika-border)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

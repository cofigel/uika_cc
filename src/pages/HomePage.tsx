import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, usePersona } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import {
  moenotesCards,
  moenotesMusic,
  moenotesProfile,
  moenotesVoices,
  pickI18n,
  type CharacterSummary,
} from '../data/moenotes';
import goodsDb from '../data/goods.json';
import { DUAL_PERSONA_DOSSIER, UIKA_BONDS, type BondRelation } from '../data/extra';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { GothicDivider } from '../components/shared/GothicDivider';
import { Modal } from '../components/shared/Modal';
import {
  IconArrowRight,
  IconBag,
  IconCalendar,
  IconGamepad,
  IconImage,
  IconMusic,
  IconStop,
  IconSwap,
  IconVolume,
} from '../components/shared/Icons';

const HALL_ICONS: Record<string, React.ReactNode> = {
  '/chronicle': <IconCalendar size={18} />,
  '/music': <IconMusic size={18} />,
  '/gallery': <IconImage size={18} />,
  '/goods': <IconBag size={18} />,
  '/game': <IconGamepad size={18} />,
};

const HALL_ROMANS: Record<string, string> = {
  '/chronicle': 'HALL I · CHRONICLE',
  '/music': 'HALL II · DISCOGRAPHY',
  '/gallery': 'HALL III · GALLERY',
  '/goods': 'HALL IV · COLLECTION',
  '/game': 'HALL V · OUR NOTES',
};

type PortraitViewMode = 'persona' | 'stage' | 'casual' | 'card' | 'illust';

// Keep decoded hero sprite & backdrop images pinned in memory across route/persona switches
const decodedHeroImageCache = new Map<string, HTMLImageElement>();

export const HomePage: React.FC = () => {
  const { lang, t } = useApp();
  const { persona, togglePersona } = usePersona();
  const player = useVoicePlayer();
  const [portraitMode, setPortraitMode] = useState<PortraitViewMode>('persona');
  const portraitStageRef = useRef<HTMLDivElement | null>(null);
  const portraitSpotlightRef = useRef<HTMLDivElement | null>(null);
  const tiltRafRef = useRef<number>(0);
  const [activeVoiceIdx, setActiveVoiceIdx] = useState<number>(0);
  const [selectedMember, setSelectedMember] = useState<CharacterSummary | null>(null);
  const [selectedBond, setSelectedBond] = useState<BondRelation | null>(null);
  const [memberOutfit, setMemberOutfit] = useState<'stage' | 'casual'>('stage');

  const isDoloris = persona === 'doloris';

  // Preload & decode both persona sprites + stage backgrounds so switching never stutters or flickers
  useEffect(() => {
    const urls = [
      moenotesProfile.images.sprite,
      moenotesProfile.images.casualSprite,
      moenotesProfile.band.images.stageBackground,
      moenotesProfile.band.images.roomBackground,
    ].filter((u): u is string => Boolean(u));

    urls.forEach((url) => {
      if (decodedHeroImageCache.has(url)) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      decodedHeroImageCache.set(url, img);
    });

    return () => {
      if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = portraitStageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 11;
    const sx = Math.round(px * 100);
    const sy = Math.round(py * 100);
    const glow = isDoloris ? 'rgba(212, 175, 106, 0.24)' : 'rgba(255, 240, 200, 0.42)';

    if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = window.requestAnimationFrame(() => {
      tiltRafRef.current = 0;
      if (portraitStageRef.current) {
        portraitStageRef.current.style.transform = `perspective(920px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
      if (portraitSpotlightRef.current) {
        portraitSpotlightRef.current.style.background = `radial-gradient(circle at ${sx}% ${sy}%, ${glow} 0%, transparent 56%)`;
      }
    });
  };

  const resetPortraitTilt = () => {
    if (tiltRafRef.current) {
      window.cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = 0;
    }
    if (portraitStageRef.current) {
      portraitStageRef.current.style.transform = 'perspective(920px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const activeDossier = isDoloris ? DUAL_PERSONA_DOSSIER.doloris : DUAL_PERSONA_DOSSIER.uika;

  const featuredVoices = useMemo(() => {
    const homeTalk = moenotesVoices.filter((v) => v.category === 'home_talk' && v.cueName?.includes('006')).slice(0, 3);
    const gacha = moenotesVoices.filter((v) => v.category === 'gacha').slice(0, 2);
    const liveStart = moenotesVoices.filter((v) => v.category === 'live_start').slice(0, 1);
    return [...homeTalk, ...gacha, ...liveStart].slice(0, 6);
  }, []);

  const currentVoice = featuredVoices[activeVoiceIdx] || featuredVoices[0];

  const featuredCardCutout = moenotesCards.memberCards.find((c) => c.images.character)?.images.character || moenotesProfile.images.sprite;

  const heroSprite = useMemo(() => {
    if (portraitMode === 'stage') return moenotesProfile.images.sprite;
    if (portraitMode === 'casual') return moenotesProfile.images.casualSprite || moenotesProfile.images.sprite;
    if (portraitMode === 'card') return featuredCardCutout;
    return isDoloris
      ? moenotesProfile.images.sprite
      : moenotesProfile.images.casualSprite || moenotesProfile.images.sprite;
  }, [portraitMode, isDoloris, featuredCardCutout]);

  const heroBg = isDoloris
    ? moenotesProfile.band.images.stageBackground
    : moenotesProfile.band.images.roomBackground;

  const archiveStats = [
    {
      label: t.home.stats.tracks,
      val: `${moenotesMusic.length}`,
      to: '/music',
    },
    {
      label: t.home.stats.voices,
      val: `${moenotesVoices.length}`,
      to: '/gallery?tab=voices',
    },
    {
      label: t.home.stats.cards,
      val: `${moenotesCards.memberCards.length + moenotesCards.supportCards.length}`,
      to: '/game?section=cards',
    },
    {
      label: t.home.stats.goods,
      val: `${goodsDb.length}`,
      to: '/goods',
    },
  ];

  const profileRows = [
    {
      label: t.home.profile.name,
      value: pickI18n(moenotesProfile.name, lang),
    },
    {
      label: t.home.profile.cast,
      value: pickI18n(moenotesProfile.voiceActor, lang),
    },
    {
      label: t.home.profile.units,
      value: t.home.profile.unitsValue,
    },
    {
      label: t.home.profile.birthday,
      value: `${moenotesProfile.birthday.month}/${moenotesProfile.birthday.day} · ${pickI18n(moenotesProfile.constellation, lang)}`,
    },
    {
      label: t.home.profile.height,
      value: pickI18n(moenotesProfile.height, lang),
    },
    {
      label: t.home.profile.school,
      value: `${pickI18n(moenotesProfile.school, lang)} ${pickI18n(moenotesProfile.schoolClass, lang)}`,
    },
    {
      label: t.home.profile.food,
      value: pickI18n(moenotesProfile.favoriteFood, lang),
    },
    {
      label: t.home.profile.hobby,
      value: pickI18n(moenotesProfile.hobby, lang),
    },
  ];

  const bandBgmId = 'home-band-bgm';
  const isBgmPlaying = player.playingId === bandBgmId;

  return (
    <div className="uika-fade-in space-y-10 pb-8">
      {/* =====================================================================
          HERO STAGE — Historical Official Exhibition Editorial Layout
         ===================================================================== */}
      <section className="grid grid-cols-1 items-center gap-10 py-2 lg:grid-cols-12 lg:gap-12 lg:py-6">
        {/* Left: Monumental Codename, Quote Box & Gothic CTAs */}
        <div className="persona-stage-item space-y-5 lg:col-span-7">
          <div>
            <span className="masquerade-badge">
              <span>{isDoloris ? '☾' : '☀'}</span>
              {isDoloris ? 'AVE MUJICA — GT. & VO. // DOLORIS' : 'SUMIMI — STARGAZER // MISUMI UIKA'}
            </span>
          </div>

          <div>
            <h1 className="uika-codename break-words text-3xl font-bold leading-[1.08] tracking-[0.08em] sm:text-5xl sm:tracking-[0.12em] md:text-6xl lg:text-[72px]">
              {isDoloris ? 'DOLORIS' : 'UIKA MISUMI'}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-2xl font-normal tracking-[0.22em] sm:text-3xl" style={{ color: 'var(--uika-text)' }}>
                三角 初華
              </h2>
              <span className="uika-font-en text-sm tracking-[0.22em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                MISUMI UIKA
              </span>
              <span
                className="border-l pl-3.5 text-xs tracking-[0.14em]"
                style={{ borderColor: 'var(--uika-accent-dim)', color: 'var(--uika-text-muted)' }}
              >
                {pickI18n(moenotesProfile.voiceActor, lang)}
              </span>
            </div>
          </div>

          {/* Historical Crimson-to-Velvet Quote Box */}
          <div className="hero-quote-box">
            <div className="text-base font-semibold tracking-[0.1em] sm:text-lg" style={{ color: 'var(--uika-accent-strong)' }}>
              {activeDossier.quote.ja}
            </div>
            {lang !== 'ja' && (
              <div className="mt-1.5 text-xs tracking-[0.06em] sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
                {pickI18n(activeDossier.quote, lang)}
              </div>
            )}
          </div>

          <p className="text-justify text-sm leading-[1.9] tracking-[0.04em]" style={{ color: 'var(--uika-text-soft)' }}>
            {pickI18n(activeDossier.summary, lang)}
          </p>

          {/* Sharp Gothic CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button type="button" onClick={(e) => togglePersona(e)} className="btn-gothic primary">
              <IconSwap size={14} />
              {isDoloris ? t.home.hero.unmaskCta : t.home.hero.donMaskCta}
            </button>

            {moenotesProfile.band.bgmAudioUrl && (
              <button
                type="button"
                onClick={() => player.play(bandBgmId, moenotesProfile.band.bgmAudioUrl)}
                className="btn-gothic secondary"
                style={{
                  borderColor: isBgmPlaying ? 'var(--uika-accent)' : undefined,
                  color: isBgmPlaying ? 'var(--uika-accent-strong)' : undefined,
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
                  <IconVolume size={14} />
                )}
                {t.home.hero.playMotifBgm}
              </button>
            )}

            <Link to="/chronicle" className="btn-gothic secondary">
              <IconCalendar size={14} />
              {t.home.hero.chronicleCta}
            </Link>
          </div>
        </div>

        {/* Right: Double Gold-Framed Portrait Exhibition Stage */}
        <div className="persona-stage-item persona-stage-delay-1 flex flex-col items-center gap-3 lg:col-span-5">
          {/* Portrait Stage Toolbar */}
          <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex border p-0.5"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              {(
                [
                  ['persona', t.home.hero.portraitModes.persona],
                  ['stage', t.home.hero.portraitModes.stage],
                  ['casual', t.home.hero.portraitModes.casual],
                  ['card', t.home.hero.portraitModes.card],
                  ['illust', t.home.hero.portraitModes.illust],
                ] as [PortraitViewMode, string][]
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPortraitMode(m)}
                  className="cursor-pointer px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors"
                  style={{
                    backgroundColor: portraitMode === m ? 'var(--uika-accent)' : 'transparent',
                    color: portraitMode === m ? '#07050a' : 'var(--uika-text-muted)',
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => togglePersona(e)}
              className="uika-font-en cursor-pointer border px-3 py-1 text-[10.5px] tracking-[0.14em] uppercase transition-colors hover:bg-[var(--uika-accent)] hover:text-[#07050a]"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-card)', color: 'var(--uika-accent)' }}
            >
              {isDoloris ? 'SIDE B · MASKED' : 'SIDE A · DAYLIGHT'}
            </button>
          </div>

          {/* Double-Bordered Portrait Stage with 3D Tilt & Specular Spotlight */}
          <div
            ref={portraitStageRef}
            className="portrait-stage"
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortraitTilt}
          >
            <div
              ref={portraitSpotlightRef}
              className="portrait-spotlight"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${
                  isDoloris ? 'rgba(212, 175, 106, 0.24)' : 'rgba(255, 240, 200, 0.42)'
                } 0%, transparent 56%)`,
              }}
            />
            <div className="portrait-inner-frame">
              {heroBg && (
                <img
                  src={heroBg}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 transition-opacity duration-500"
                />
              )}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isDoloris
                    ? 'linear-gradient(180deg, rgba(7,5,10,0.45) 0%, rgba(7,5,10,0.08) 45%, rgba(7,5,10,0.88) 100%)'
                    : 'linear-gradient(180deg, rgba(247,244,236,0.4) 0%, rgba(247,244,236,0.05) 45%, rgba(247,244,236,0.88) 100%)',
                }}
              />

              {/* Top Roman Overlay */}
              <div
                className="uika-font-en relative z-10 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase"
                style={{ color: 'var(--uika-accent)' }}
              >
                <span>NO. 06 // CHARACTER</span>
                <span>{isDoloris ? 'DOLORIS' : 'MISUMI UIKA'}</span>
              </div>

              {/* Center Official Full-Body Sprite OR Symbolic Vector Illustration */}
              {portraitMode === 'illust' ? (
                <div className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center p-4">
                  {isDoloris ? (
                    <svg className="h-full w-full" viewBox="0 0 400 540" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <radialGradient id="moonGlow" cx="50%" cy="28%" r="42%">
                          <stop offset="0%" stopColor="#f5df9e" stopOpacity="0.45" />
                          <stop offset="55%" stopColor="#9e7432" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#09060e" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f3dc99" />
                          <stop offset="50%" stopColor="#d4af6a" />
                          <stop offset="100%" stopColor="#6e5225" />
                        </linearGradient>
                      </defs>
                      <circle cx="200" cy="155" r="115" fill="url(#moonGlow)" />
                      <circle cx="200" cy="155" r="88" fill="none" stroke="url(#goldStroke)" strokeWidth="1" strokeDasharray="4 4" />
                      <path d="M 60 500 L 60 190 Q 60 45 200 30 Q 340 45 340 190 L 340 500" fill="none" stroke="url(#goldStroke)" strokeWidth="1.5" opacity="0.6" />
                      <g stroke="#d4af6a" strokeWidth="0.8" opacity="0.45" fill="none">
                        <polygon points="200,58 278,198 122,198" />
                        <polygon points="200,242 278,102 122,102" />
                      </g>
                      <path d="M 145 140 Q 110 210 95 310 Q 130 290 150 245 Z" fill="#b8924f" opacity="0.45" />
                      <path d="M 255 140 Q 290 210 305 310 Q 270 290 250 245 Z" fill="#b8924f" opacity="0.45" />
                      <circle cx="200" cy="148" r="36" fill="#1b1426" stroke="url(#goldStroke)" strokeWidth="2" />
                      <path d="M 155 120 Q 200 98 245 120 L 235 104 Q 200 88 165 104 Z" fill="#7b182c" stroke="#d4af6a" strokeWidth="1.2" />
                      <path d="M 158 143 Q 180 130 200 144 Q 220 130 242 143 Q 236 164 214 160 Q 200 153 186 160 Q 164 164 158 143 Z" fill="#0d0814" stroke="#f3dc99" strokeWidth="1.5" />
                      <circle cx="186" cy="150" r="4.5" fill="#d4af6a" />
                      <circle cx="214" cy="150" r="4.5" fill="#d4af6a" />
                      <path d="M 172 190 L 228 190 L 218 265 L 182 265 Z" fill="#171022" stroke="url(#goldStroke)" strokeWidth="1.5" />
                      <path d="M 182 265 L 218 265 L 295 435 L 105 435 Z" fill="#120b1c" stroke="url(#goldStroke)" strokeWidth="1.4" />
                      <g transform="rotate(-24 205 285)">
                        <path d="M 145 275 C 125 250, 125 320, 160 325 C 185 328, 195 310, 215 318 C 235 326, 255 305, 240 278 C 228 260, 200 265, 180 260 Z" fill="#231429" stroke="#f3dc99" strokeWidth="1.8" />
                        <rect x="235" y="283" width="110" height="10" fill="#110b18" stroke="#d4af6a" strokeWidth="1.2" />
                      </g>
                    </svg>
                  ) : (
                    <svg className="h-full w-full" viewBox="0 0 400 540" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <radialGradient id="uikaSunGlow" cx="50%" cy="28%" r="48%">
                          <stop offset="0%" stopColor="#f7dfa0" stopOpacity="0.7" />
                          <stop offset="55%" stopColor="#bfd2f2" stopOpacity="0.38" />
                          <stop offset="100%" stopColor="#f8f5ee" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      <circle cx="200" cy="155" r="122" fill="url(#uikaSunGlow)" />
                      <circle cx="200" cy="155" r="92" fill="none" stroke="#b57f2a" strokeWidth="1.1" strokeDasharray="6 4" />
                      <path d="M 60 500 L 60 190 Q 60 45 200 30 Q 340 45 340 190 L 340 500" fill="none" stroke="#b57f2a" strokeWidth="1.4" opacity="0.55" />
                      <g stroke="#365a96" strokeWidth="1.1" opacity="0.6">
                        <line x1="95" y1="92" x2="148" y2="74" />
                        <line x1="148" y1="74" x2="212" y2="82" />
                        <line x1="212" y1="82" x2="278" y2="64" />
                        <line x1="212" y1="82" x2="298" y2="116" />
                      </g>
                      <g fill="#b57f2a">
                        <circle cx="95" cy="92" r="4" />
                        <circle cx="148" cy="74" r="5" />
                        <circle cx="212" cy="82" r="4.5" />
                        <circle cx="278" cy="64" r="5.5" />
                        <circle cx="298" cy="116" r="4" />
                      </g>
                      <circle cx="200" cy="148" r="36" fill="#fffdf9" stroke="#b57f2a" strokeWidth="2" />
                      <circle cx="186" cy="148" r="4.2" fill="#365a96" />
                      <circle cx="214" cy="148" r="4.2" fill="#365a96" />
                      <path d="M 191 162 Q 200 170 209 162" fill="none" stroke="#b57f2a" strokeWidth="2" strokeLinecap="round" />
                      <path d="M 166 190 L 234 190 L 272 430 L 128 430 Z" fill="#eef3fb" stroke="#b57f2a" strokeWidth="1.6" />
                      <path d="M 176 190 L 200 242 L 224 190" fill="none" stroke="#365a96" strokeWidth="2.2" />
                    </svg>
                  )}
                </div>
              ) : (
                <div className="pointer-events-none absolute inset-x-3 bottom-[84px] top-10 z-[5] flex items-end justify-center">
                  <img
                    src={heroSprite}
                    alt={pickI18n(moenotesProfile.name, lang)}
                    className="l2d-float-breath max-h-full max-w-full object-contain object-bottom drop-shadow-2xl transition-opacity duration-300"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              )}

              {/* Bottom Role Pill & Cormorant Garamond Latin Motto (Cleanly Separated Footer Band) */}
              <div
                className="relative z-10 -mx-4 -mb-4 border-t px-4 py-3 text-center backdrop-blur-xs"
                style={{
                  borderColor: 'var(--uika-border)',
                  backgroundColor: isDoloris ? 'rgba(9, 7, 14, 0.86)' : 'rgba(247, 244, 236, 0.88)',
                }}
              >
                <div
                  className="uika-font-en inline-block border-b pb-0.5 text-[10.5px] tracking-[0.24em] uppercase"
                  style={{ color: 'var(--uika-accent-strong)', borderColor: 'var(--uika-accent-dim)' }}
                >
                  {isDoloris ? 'DOLORIS · VOCAL & GUITAR' : 'MISUMI UIKA · SUMIMI GT. & VO.'}
                </div>
                <div
                  className="mt-1 italic"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '14.5px', color: 'var(--uika-text-muted)' }}
                >
                  {isDoloris ? '「我、悲しみを恐れるなかれ。」' : '「詩って伝わる気がするよね」'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Column Hero Symbolic & Keyword Ribbon (v10 signature strip) */}
      <div className="persona-stage-item persona-stage-delay-2">
        <div className="symbolic-ribbon-inner">
          {[
            {
              lbl: 'PERSONA',
              val: isDoloris ? t.home.strip.identityDoloris : t.home.strip.identityUika,
            },
            {
              lbl: 'MOTIF',
              val: isDoloris ? t.home.strip.motifDoloris : t.home.strip.motifUika,
            },
            {
              lbl: 'INSTRUMENT',
              val: isDoloris ? 'SCHECTER 7-String Lead Gt.' : 'SCHECTER / Acoustic & Vocal',
            },
            {
              lbl: 'CREATIVE',
              val: isDoloris ? t.home.strip.roleDoloris : t.home.strip.roleUika,
            },
            {
              lbl: t.home.strip.affiliationLabel,
              val: t.home.strip.affiliationValue,
            },
          ].map((cell) => (
            <div key={cell.lbl} className="ribbon-cell">
              <span className="ribbon-label">{cell.lbl}</span>
              <span className="ribbon-val">{cell.val}</span>
            </div>
          ))}
        </div>
      </div>

      <GothicDivider />

      {/* =====================================================================
          ACT I — CHARACTER DOSSIER, DUALITY METERS & SIGNATURE MONOLOGUES
         ===================================================================== */}
      <section className="persona-stage-item persona-stage-delay-3">
        <div className="section-header">
          <span className="section-roman">ACT I // CHARACTER DOSSIER</span>
          <h2 className="section-title-en">PERSONA &amp; PROFILE</h2>
          <div className="section-title-jp">
            {t.home.profile.sectionTitle}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Ornate Card: Biographical Dossier & Duality Meters */}
          <div className="ornate-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
            <div>
              <div
                className="uika-font-en mb-4 flex items-center justify-between border-b pb-2.5 text-xs tracking-[0.22em] uppercase"
                style={{ color: 'var(--uika-accent)', borderColor: 'var(--uika-border)' }}
              >
                <span>BIOGRAPHICAL DOSSIER</span>
                <span>NO. 06</span>
              </div>

              {/* Official Character Header Strip */}
              <div
                className="mb-5 flex items-center gap-4 border p-3.5"
                style={{ backgroundColor: 'var(--uika-bg-subtle)', borderColor: 'var(--uika-border)' }}
              >
                <img
                  src={moenotesProfile.images.faceIcon}
                  alt={pickI18n(moenotesProfile.name, lang)}
                  className="h-14 w-14 shrink-0 rounded-full border-2 object-cover object-top"
                  style={{ borderColor: 'var(--uika-accent)' }}
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold tracking-[0.12em]" style={{ color: 'var(--uika-accent-strong)' }}>
                    {pickI18n(moenotesProfile.name, lang)}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                    {pickI18n(moenotesProfile.catchCopy, lang)}
                  </p>
                </div>
              </div>

              <dl className="profile-dl">
                {profileRows.map((row) => (
                  <React.Fragment key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </React.Fragment>
                ))}
                <dt>{t.home.profile.themeColor}</dt>
                <dd className="flex items-center gap-2">
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-full border"
                    style={{ backgroundColor: moenotesProfile.color, borderColor: 'var(--uika-accent)' }}
                  />
                  <span className="font-mono text-xs">{moenotesProfile.color}</span>
                  <span style={{ color: 'var(--uika-text-muted)' }}>·</span>
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-full border"
                    style={{ backgroundColor: moenotesProfile.subColor, borderColor: 'var(--uika-border)' }}
                  />
                  <span className="font-mono text-xs">{moenotesProfile.subColor}</span>
                </dd>
              </dl>
            </div>

            {/* Real Verified Archive Index Counts (Zero Fabricated Percentages) */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t pt-5" style={{ borderColor: 'var(--uika-border)' }}>
              {archiveStats.map((st) => (
                <Link
                  key={st.label}
                  to={st.to}
                  className="flex items-center justify-between border px-3 py-2 text-xs no-underline transition-colors hover:border-[var(--uika-accent)]"
                  style={{ borderColor: 'var(--uika-border-subtle)', backgroundColor: 'var(--uika-bg-subtle)' }}
                >
                  <span style={{ color: 'var(--uika-text-soft)' }}>{st.label}</span>
                  <strong className="font-mono text-sm tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                    {st.val}
                  </strong>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Ornate Card: Dual Persona Contrast + Interactive Voice Monologue Box */}
          <div className="ornate-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
            <div>
              <div
                className="uika-font-en mb-4 flex items-center justify-between border-b pb-2.5 text-xs tracking-[0.22em] uppercase"
                style={{ color: 'var(--uika-accent)', borderColor: 'var(--uika-border)' }}
              >
                <span>DUALITY &amp; MONOLOGUES</span>
                <button
                  type="button"
                  onClick={(e) => togglePersona(e)}
                  className="cursor-pointer text-[10.5px] tracking-[0.14em] underline"
                  style={{ color: 'var(--uika-accent-strong)' }}
                >
                  {isDoloris ? 'VIEW SIDE A' : 'VIEW SIDE B'}
                </button>
              </div>

              {/* Active vs Opposite Persona Summary Rows */}
              <div className="space-y-2.5">
                {activeDossier.rows.map((r) => (
                  <div
                    key={r.label.ja}
                    className="border px-3.5 py-2.5"
                    style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                  >
                    <div className="text-[11px] font-semibold tracking-wider" style={{ color: 'var(--uika-accent)' }}>
                      {pickI18n(r.label, lang)}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(r.value, lang)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Historical Tabbed Signature Voice Monologue Display */}
            {currentVoice && (
              <div className="mt-5 border-t pt-5" style={{ borderColor: 'var(--uika-border)' }}>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="uika-font-en text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                    VOICE MONOLOGUE
                  </span>
                  <Link
                    to="/gallery?tab=voices"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline"
                    style={{ color: 'var(--uika-accent-strong)' }}
                  >
                    {formatMessage(t.home.voices.allVoicesLink, { count: moenotesVoices.length })}
                    <IconArrowRight size={12} />
                  </Link>
                </div>

                <div className="mb-3 flex flex-wrap gap-1.5">
                  {featuredVoices.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setActiveVoiceIdx(idx)}
                      className="cursor-pointer border px-2.5 py-1 text-[11px] transition-colors"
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

                <div
                  className="border p-4"
                  style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                >
                  <p className="text-sm font-semibold leading-relaxed" style={{ color: 'var(--uika-accent-strong)' }}>
                    “{currentVoice.text.ja}”
                  </p>
                  {lang !== 'ja' && currentVoice.text.ja !== pickI18n(currentVoice.text, lang) && (
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(currentVoice.text, lang)}
                    </p>
                  )}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px]" style={{ color: 'var(--uika-text-muted)' }}>
                      {currentVoice.cueName}
                    </span>
                    <button
                      type="button"
                      onClick={() => player.play(currentVoice.id, currentVoice.audioUrl)}
                      className="inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--uika-accent)',
                        backgroundColor: player.playingId === currentVoice.id ? 'var(--uika-accent)' : 'transparent',
                        color: player.playingId === currentVoice.id ? '#07050a' : 'var(--uika-accent-strong)',
                      }}
                    >
                      {player.playingId === currentVoice.id ? <IconStop size={12} /> : <IconVolume size={13} />}
                      {t.home.voices.playVoice}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <GothicDivider />

      {/* =====================================================================
          ACT II — AVE MUJICA ENSEMBLE & CHARACTER BONDS
         ===================================================================== */}
      <section className="below-fold-section">
        <div className="section-header">
          <span className="section-roman">ACT II // BONDS &amp; ENSEMBLE</span>
          <h2 className="section-title-en">MASQUERADE &amp; TIES</h2>
          <div className="section-title-jp">
            {t.home.bonds.sectionTitle}
          </div>
        </div>

        {/* Ave Mujica 5-Member Clickable Cast Strip */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {moenotesProfile.bandMembers.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setSelectedMember(m);
                setMemberOutfit('stage');
              }}
              className="ornate-card ornate-card-interactive flex cursor-pointer flex-col items-center p-4 text-center"
              style={{ borderColor: m.id === 6 ? 'var(--uika-accent)' : undefined }}
            >
              <img
                src={m.faceIconUrl}
                alt={pickI18n(m.name, lang)}
                className="h-14 w-14 rounded-full border-2 object-cover object-top"
                style={{ borderColor: m.color }}
                loading="lazy"
              />
              <div className="mt-2.5 text-xs font-bold tracking-wider" style={{ color: 'var(--uika-text)' }}>
                {pickI18n(m.shortName, lang)}
              </div>
              <div className="uika-font-en mt-0.5 text-[10px] tracking-[0.14em]" style={{ color: 'var(--uika-accent)' }}>
                {m.part}
              </div>
              <div className="mt-0.5 truncate text-[10.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                {m.voiceActor ? pickI18n(m.voiceActor, lang) : ''}
              </div>
            </button>
          ))}
        </div>

        {/* 6 Core Relationships Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {UIKA_BONDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBond(b)}
              className="ornate-card ornate-card-interactive group flex cursor-pointer flex-col justify-between p-5 text-left"
              style={{ borderLeftWidth: '3px', borderLeftColor: b.color }}
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <img
                    src={b.avatarUrl}
                    alt={pickI18n(b.name, lang)}
                    className="h-12 w-12 shrink-0 rounded-full border-2 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    style={{ borderColor: b.color }}
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <span
                      className="inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-wider"
                      style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                    >
                      {pickI18n(b.tag, lang)}
                    </span>
                    <h3 className="mt-1 truncate text-sm font-bold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(b.name, lang)}
                    </h3>
                    <div className="truncate text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(b.affiliation, lang)}
                    </div>
                  </div>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                  {pickI18n(b.desc, lang)}
                </p>
              </div>
              <div
                className="uika-font-en mt-3 inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.14em] uppercase opacity-75 transition-opacity group-hover:opacity-100"
                style={{ color: 'var(--uika-accent)' }}
              >
                {t.home.bonds.inspectBond}
                <IconArrowRight size={11} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <GothicDivider />

      {/* =====================================================================
          ACT III — 5 EXHIBITION HALL PORTALS
         ===================================================================== */}
      <section className="below-fold-section">
        <div className="section-header">
          <span className="section-roman">ACT III // EXHIBITION HALLS</span>
          <h2 className="section-title-en">ARCHIVE GALLERIES</h2>
          <div className="section-title-jp">{t.home.hallsTitle}</div>
        </div>

        {/* Balanced Asymmetric 2 + 3 Editorial Grid (Zero Orphan Slot) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {t.home.hallCards.map((hall, idx) => (
            <Link
              key={hall.path}
              to={hall.path}
              className={`ornate-card ornate-card-interactive group flex flex-col justify-between p-6 no-underline ${
                idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`}
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                  <span className="uika-font-en text-[10.5px] font-semibold tracking-[0.2em]" style={{ color: 'var(--uika-accent)' }}>
                    {HALL_ROMANS[hall.path] || 'ARCHIVE'}
                  </span>
                  <span style={{ color: 'var(--uika-accent-strong)' }}>{HALL_ICONS[hall.path]}</span>
                </div>
                <h3 className="text-base font-bold tracking-wider" style={{ color: 'var(--uika-text)' }}>
                  {hall.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                  {hall.desc}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                <span className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                  {hall.badge}
                </span>
                <span
                  className="uika-font-en inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-transform group-hover:translate-x-1"
                  style={{ color: 'var(--uika-accent-strong)' }}
                >
                  {t.home.enterHall}
                  <IconArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Band Member Standing Sprite Preview Modal */}
      <Modal
        open={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        title={selectedMember ? pickI18n(selectedMember.name, lang) : ''}
        maxWidthClass="max-w-xl"
      >
        {selectedMember && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                {selectedMember.part}
                {selectedMember.voiceActor ? ` · ${pickI18n(selectedMember.voiceActor, lang)}` : ''}
                {selectedMember.birthday ? ` · ${selectedMember.birthday.month}/${selectedMember.birthday.day}` : ''}
              </div>
              {selectedMember.casualSpriteUrl && (
                <div className="flex gap-1.5">
                  {(
                    [
                      ['stage', t.home.bonds.stageOutfit],
                      ['casual', t.home.bonds.casualOutfit],
                    ] as const
                  ).map(([key, lbl]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMemberOutfit(key)}
                      className="cursor-pointer border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        borderColor: memberOutfit === key ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor: memberOutfit === key ? 'var(--uika-accent)' : 'transparent',
                        color: memberOutfit === key ? '#07050a' : 'var(--uika-text)',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative flex h-96 items-end justify-center overflow-hidden border p-4"
              style={{ borderColor: 'var(--uika-border)', background: 'var(--uika-portrait-bg)' }}
            >
              <img
                src={
                  memberOutfit === 'stage'
                    ? moenotesProfile.band.images.stageBackground
                    : moenotesProfile.band.images.roomBackground
                }
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <img
                src={
                  memberOutfit === 'casual' && selectedMember.casualSpriteUrl
                    ? selectedMember.casualSpriteUrl
                    : selectedMember.spriteUrl || selectedMember.thumbnailUrl || ''
                }
                alt={pickI18n(selectedMember.name, lang)}
                className="relative z-10 max-h-full w-auto object-contain drop-shadow-lg"
              />
            </div>
          </div>
        )}
      </Modal>
      {/* Character Bond Detail & Jump Modal */}
      <Modal
        open={Boolean(selectedBond)}
        onClose={() => setSelectedBond(null)}
        title={selectedBond ? pickI18n(selectedBond.name, lang) : ''}
        maxWidthClass="max-w-lg"
      >
        {selectedBond && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 border p-4" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
              <img
                src={selectedBond.avatarUrl}
                alt={pickI18n(selectedBond.name, lang)}
                className="h-16 w-16 shrink-0 rounded-full border-2 object-cover object-top"
                style={{ borderColor: selectedBond.color }}
              />
              <div>
                <span
                  className="inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-wider"
                  style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                >
                  {pickI18n(selectedBond.tag, lang)}
                </span>
                <div className="mt-1 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                  {pickI18n(selectedBond.affiliation, lang)}
                </div>
              </div>
            </div>
            <p className="text-sm leading-7" style={{ color: 'var(--uika-text-soft)' }}>
              {pickI18n(selectedBond.desc, lang)}
            </p>
            <div className="flex flex-wrap gap-2.5 border-t pt-4" style={{ borderColor: 'var(--uika-border)' }}>
              <Link
                to="/game?section=stories"
                onClick={() => setSelectedBond(null)}
                className="btn-gothic primary text-xs"
              >
                {t.home.bonds.readBondStories}
              </Link>
              <Link
                to="/gallery?tab=voices"
                onClick={() => setSelectedBond(null)}
                className="btn-gothic secondary text-xs"
              >
                {t.home.bonds.pairVoiceLines}
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

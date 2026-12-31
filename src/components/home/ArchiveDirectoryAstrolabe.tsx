import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp, usePersona } from '../../context/AppContext';
import { formatMessage } from '../../i18n/messages';
import { moenotesExtras, moenotesMusic, moenotesVoices } from '../../data/moenotes';
import { DISCOGRAPHY_RELEASES } from '../../data/extra';
import { COLLABORATIONS_ARCHIVE } from '../../data/collaborations';
import { LIVES_ARCHIVE } from '../../data/lives';
import goodsDb from '../../data/goods.json';
import {
  IconArrowRight,
  IconBag,
  IconCalendar,
  IconCrest,
  IconGamepad,
  IconImage,
  IconMusic,
  IconUser,
} from '../shared/Icons';

const HALL_ICONS: Record<string, React.ReactNode> = {
  '/profile': <IconUser size={16} />,
  '/goods': <IconBag size={16} />,
  '/music': <IconMusic size={16} />,
  '/chronicle': <IconCalendar size={16} />,
  '/gallery': <IconImage size={16} />,
  '/game': <IconGamepad size={16} />,
};

const STAR_ANGLES = [-90, -30, 30, 90, 150, 210];
const ROMAN_NUMS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export const ArchiveDirectoryAstrolabe: React.FC = () => {
  const { t } = useApp();
  const { persona } = usePersona();
  const navigate = useNavigate();

  const [activeIdx, setActiveIdx] = useState(0);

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
      goods: goodsDb.length,
      collabs: COLLABORATIONS_ARCHIVE.length,
      stories: totalStoryEps,
      degrees: moenotesExtras.degrees.length,
    }),
    [totalStoryEps]
  );

  const halls = t.home.hallCards.slice(0, 6);
  const pointerAngle = STAR_ANGLES[activeIdx] ?? -90;
  const activeHall = halls[activeIdx] || halls[0]!;

  return (
    <section className="below-fold-section py-2" aria-label="Archive Astrolabe Compass">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* LEFT (6 cols): Sculptural Logo-Centered Interactive Brass Celestial Astrolabe */}
        <div className="flex flex-col items-center justify-center lg:col-span-6">
          <div className="relative aspect-square w-full max-w-[400px]">
            {/* Center Concentric Logo Medallion (Bespoke SVG Crest — Zero Photo) */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border"
              style={{
                borderColor: 'var(--uika-accent)',
                background:
                  persona === 'doloris'
                    ? 'radial-gradient(circle, rgba(28, 19, 44, 0.94) 0%, rgba(10, 7, 17, 0.96) 100%)'
                    : 'radial-gradient(circle, rgba(255, 253, 249, 0.98) 0%, rgba(242, 236, 222, 0.96) 100%)',
                boxShadow: '0 0 36px var(--uika-gold-glow), inset 0 0 18px var(--uika-accent-soft)',
              }}
            >
              <IconCrest size={76} persona={persona} />
              <span
                className="uika-font-display mt-1 text-[9.5px] tracking-[0.26em] uppercase"
                style={{ color: 'var(--uika-accent-strong)' }}
              >
                UIKA.CC
              </span>
            </div>

            {/* SVG Brass Astrolabe Dial */}
            <svg viewBox="0 0 420 420" className="relative z-20 h-full w-full" fill="none">
              <defs>
                <radialGradient id="dirAstroGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="46%" stopColor="var(--uika-accent)" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="210" cy="210" r="196" fill="url(#dirAstroGlow)" />

              <g className="opera-ring-spin" style={{ transformOrigin: '210px 210px' }}>
                <circle cx="210" cy="210" r="188" stroke="var(--uika-accent)" strokeWidth="0.9" strokeDasharray="2 6" opacity="0.55" />
                <circle cx="210" cy="210" r="174" stroke="var(--uika-accent-dim)" strokeWidth="0.6" opacity="0.4" />
              </g>

              <circle cx="210" cy="210" r="158" stroke="var(--uika-accent)" strokeWidth="1.15" opacity="0.72" />
              <circle cx="210" cy="210" r="122" stroke="var(--uika-accent-dim)" strokeWidth="0.75" strokeDasharray="8 4 2 4" opacity="0.55" />

              {/* Rotating Alidade Pointer Needle Synchronized with Active Hall */}
              <g
                style={{
                  transform: `rotate(${pointerAngle + 90}deg)`,
                  transformOrigin: '210px 210px',
                  transition: 'transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <line x1="210" y1="54" x2="210" y2="112" stroke="var(--uika-accent-strong)" strokeWidth="1.75" />
                <polygon points="210,44 215,58 210,54 205,58" fill="var(--uika-accent-strong)" />
                <line x1="210" y1="308" x2="210" y2="362" stroke="var(--uika-accent)" strokeWidth="0.9" opacity="0.5" />
              </g>
            </svg>

            {/* 6 Interactive Constellation Star Nodes */}
            {halls.map((hall, idx) => {
              const deg = STAR_ANGLES[idx]!;
              const rad = (deg * Math.PI) / 180;
              const leftPct = 50 + (158 / 420) * 100 * Math.cos(rad);
              const topPct = 50 + (158 / 420) * 100 * Math.sin(rad);
              const isSelected = idx === activeIdx;
              const shortLabel = hall.title.split('·')[0]?.trim() || hall.code;

              return (
                <button
                  key={hall.path}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => {
                    if (isSelected) {
                      navigate(hall.path);
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  className={`celestial-star-node ${isSelected ? 'is-active' : ''}`}
                  style={{ left: `${leftPct.toFixed(2)}%`, top: `${topPct.toFixed(2)}%` }}
                  title={hall.title}
                >
                  <span className="uika-font-en text-[10px] font-bold tracking-[0.12em]">{ROMAN_NUMS[idx]}</span>
                  <span className="celestial-star-label">{shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT (6 cols): Single Serene Borderless Active Hall Dossier (Zero 6-Card Clutter!) */}
        <div className="lg:col-span-6">
          <div className="space-y-6 border-l pl-6 sm:pl-9" style={{ borderColor: 'var(--uika-border)' }}>
            {/* Section Eyebrow */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span style={{ color: 'var(--uika-accent-strong)' }}>{HALL_ICONS[activeHall.path]}</span>
                <span className="uika-font-en text-[11px] font-semibold tracking-[0.3em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                  {activeHall.code} / VI
                </span>
              </div>
              <span className="uika-font-en text-[10px] tracking-[0.26em] uppercase" style={{ color: 'var(--uika-text-muted)' }}>
                ARCHIVE COMPASS
              </span>
            </div>

            {/* Active Hall Title & Live Metric */}
            <div>
              <h2 className="text-2xl font-semibold tracking-[0.06em] sm:text-[28px]" style={{ color: 'var(--uika-text)' }}>
                {activeHall.title}
              </h2>
              <div className="mt-2 text-xs font-medium tracking-[0.12em] tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                ✦ {formatMessage(activeHall.badge, hallCounts)}
              </div>
            </div>

            {/* Calm Editorial Synopsis (Balanced Line Lengths — Zero Mid-Word Orphans) */}
            <p className="max-w-[30rem] text-sm leading-[1.95] tracking-[0.02em]" style={{ color: 'var(--uika-text-soft)', textWrap: 'balance' }}>
              {formatMessage(activeHall.desc, hallCounts)}
            </p>

            {/* Clean Inline Text Sub-Links (No Boxy Tag Clutter) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
              {activeHall.subLinks.map((sub, i) => (
                <React.Fragment key={sub.to}>
                  {i > 0 && <span aria-hidden="true" style={{ color: 'var(--uika-border)' }}>·</span>}
                  <Link
                    to={sub.to}
                    className="border-b border-transparent pb-0.5 no-underline transition-colors hover:border-[var(--uika-accent)] hover:text-[var(--uika-accent-strong)]"
                    style={{ color: 'var(--uika-text-soft)' }}
                  >
                    {sub.label}
                  </Link>
                </React.Fragment>
              ))}
            </div>

            {/* Action & Subtle Roman Selector */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
              <Link to={activeHall.path} className="btn-filigree-primary">
                <span className="filigree-diamond" aria-hidden="true">◆</span>
                <span>{t.common.details}</span>
                <IconArrowRight size={13} />
              </Link>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Archive halls">
                {halls.map((h, i) => (
                  <button
                    key={h.path}
                    type="button"
                    role="tab"
                    aria-selected={i === activeIdx}
                    onClick={() => setActiveIdx(i)}
                    className="uika-font-en cursor-pointer px-1.5 py-1 text-[10.5px] tracking-[0.12em] transition-colors"
                    style={{
                      color: i === activeIdx ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                      borderBottom: i === activeIdx ? '1.5px solid var(--uika-accent)' : '1.5px solid transparent',
                      fontWeight: i === activeIdx ? 700 : 400,
                    }}
                  >
                    {ROMAN_NUMS[i]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

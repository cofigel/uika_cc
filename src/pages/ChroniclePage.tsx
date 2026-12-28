import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import { pickI18n } from '../data/moenotes';
import { ANIME_EPISODES, MULTIMEDIA_CHRONICLE } from '../data/extra';
import {
  COLLABORATIONS_ARCHIVE,
  resolveCollabStatus,
  type CollabCategory,
  type CollabLifecycle,
  type CollabRegion,
} from '../data/collaborations';
import { PageHeader } from '../components/shared/PageHeader';
import { SafeImage } from '../components/shared/SafeImage';
import { IconArrowRight, IconExternal } from '../components/shared/Icons';

type ChronicleTab = 'timeline' | 'anime' | 'collabs';

export const ChroniclePage: React.FC = () => {
  const { lang, t } = useApp();
  const c = t.chronicle;
  const col = c.collabs;
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') as ChronicleTab | null;
  const [tab, setTab] = useState<ChronicleTab>(
    rawTab && ['timeline', 'anime', 'collabs'].includes(rawTab) ? rawTab : 'timeline'
  );
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [collabCat, setCollabCat] = useState<'all' | CollabCategory>('all');
  const [collabStatus, setCollabStatus] = useState<'all' | CollabLifecycle>('all');
  const [collabRegion, setCollabRegion] = useState<'all' | CollabRegion>('all');

  const switchTab = (next: ChronicleTab) => {
    setTab(next);
    setSearchParams(next === 'timeline' ? {} : { tab: next });
  };

  const filteredTimeline =
    eraFilter === 'all' ? MULTIMEDIA_CHRONICLE : MULTIMEDIA_CHRONICLE.filter((m) => m.era === eraFilter);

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
    <div className="space-y-6">
      <PageHeader
        roman="HALL I // MULTIMEDIA CHRONICLE & ANIME ARC"
        enTitle="CHRONICLE"
        title={c.title}
        subtitle={c.subtitle}
        tabs={[
          {
            id: 'timeline',
            label: formatMessage(c.tabTimeline, { count: MULTIMEDIA_CHRONICLE.length }),
          },
          {
            id: 'anime',
            label: formatMessage(c.tabAnime, { count: ANIME_EPISODES.length }),
          },
          {
            id: 'collabs',
            label: formatMessage(c.tabCollabs, { count: COLLABORATIONS_ARCHIVE.length }),
          },
        ]}
        activeTab={tab}
        onTabChange={(id) => switchTab(id as ChronicleTab)}
      />

      {tab === 'timeline' && (
        <div className="flex flex-wrap justify-end gap-1.5">
          {[
            ['all', c.allEras],
            ['2023-2024', '2023–2024'],
            ['2025', '2025'],
            ['2026', '2026–2027'],
          ].map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setEraFilter(id)}
              className="cursor-pointer border px-3 py-1 text-xs font-semibold transition-colors"
              style={{
                borderColor: eraFilter === id ? 'var(--uika-accent)' : 'var(--uika-border)',
                backgroundColor: eraFilter === id ? 'var(--uika-accent-soft)' : 'transparent',
                color: eraFilter === id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: Unified Multimedia & Real-World Live Chronicle (Vertical Spine) */}
      {tab === 'timeline' && (
        <div className="relative space-y-5 pl-6 sm:pl-9">
          <div
            className="pointer-events-none absolute bottom-4 left-2 top-4 w-px sm:left-3"
            style={{ background: 'linear-gradient(180deg, transparent, var(--uika-accent), var(--uika-border), transparent)' }}
            aria-hidden="true"
          />
          {filteredTimeline.map((item, idx) => (
            <div key={item.id} className="relative">
              <span
                className="pointer-events-none absolute -left-[21px] top-6 h-2.5 w-2.5 rotate-45 border sm:-left-[29px]"
                style={{
                  borderColor: 'var(--uika-accent-strong)',
                  backgroundColor: 'var(--uika-accent)',
                  boxShadow: '0 0 10px var(--uika-gold-glow)',
                }}
                aria-hidden="true"
              />
              <article className="ornate-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="uika-font-en border px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.16em]"
                      style={{
                        borderColor: 'var(--uika-border)',
                        backgroundColor: 'var(--uika-accent-soft)',
                        color: 'var(--uika-accent-strong)',
                      }}
                    >
                      CHAPTER {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-xs font-semibold" style={{ color: 'var(--uika-text)' }}>
                      {item.date}
                    </span>
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(item.venueOrMedia, lang)}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold sm:text-lg" style={{ color: 'var(--uika-text)' }}>
                  {pickI18n(item.title, lang)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
                  {pickI18n(item.desc, lang)}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t pt-3 text-xs" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                  <Link
                    to={`/goods?era=${encodeURIComponent(item.goodsEra)}`}
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: 'var(--uika-accent-strong)' }}
                  >
                    {c.viewEraGoods}
                    <IconArrowRight size={12} />
                  </Link>
                  <Link
                    to="/music"
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: 'var(--uika-text-soft)' }}
                  >
                    {c.exploreDiscography}
                    <IconArrowRight size={12} />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: TV Anime (MyGO -> Ave Mujica Ep.1-13) & Theatrical Film Character Arc */}
      {tab === 'anime' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ANIME_EPISODES.map((ep) => (
              <article
                key={ep.id}
                className={`ornate-card flex flex-col justify-between p-5 sm:p-6 ${ep.work === 'movie' ? 'md:col-span-2' : ''}`}
                style={{ borderColor: ep.uikaFocus ? 'var(--uika-accent)' : undefined }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="uika-font-en px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em]"
                        style={{
                          backgroundColor: ep.work === 'movie' ? 'var(--uika-accent)' : 'var(--uika-accent-soft)',
                          color: ep.work === 'movie' ? '#07050a' : 'var(--uika-accent-strong)',
                        }}
                      >
                        {ep.epCode}
                      </span>
                      <span
                        className="text-base font-bold italic"
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '18px', color: 'var(--uika-text)' }}
                      >
                        {ep.latinTitle}
                      </span>
                    </div>
                    {ep.uikaFocus && (
                      <span
                        className="border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider"
                        style={{ borderColor: 'var(--uika-accent)', color: 'var(--uika-accent-strong)' }}
                      >
                        {c.uikaCoreFocus}
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 text-xs font-semibold" style={{ color: 'var(--uika-accent)' }}>
                    {pickI18n(ep.meaning, lang)}
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
                    {pickI18n(ep.summary, lang)}
                  </p>
                </div>

                <blockquote
                  className="mt-4 border-l-2 pl-3 text-xs italic"
                  style={{ borderColor: 'var(--uika-accent)', color: 'var(--uika-text-muted)' }}
                >
                  {pickI18n(ep.keyMoment, lang)}
                </blockquote>
              </article>
            ))}
          </div>

          <div className="uika-surface flex flex-wrap items-center justify-between gap-3 p-4 text-xs">
            <span style={{ color: 'var(--uika-text-muted)' }}>
              {c.gameStoriesHint}
            </span>
            <Link
              to="/game?section=stories"
              className="inline-flex items-center gap-1 font-semibold"
              style={{ color: 'var(--uika-accent-strong)' }}
            >
              {c.openScriptReader}
              <IconArrowRight size={12} />
            </Link>
          </div>
        </div>
      )}

      {/* TAB 3: Dedicated Official Collaborations & Tie-Ins Column (Past / Present / Future) */}
      {tab === 'collabs' && (
        <div className="space-y-5">
          {/* Archive Intro & Multi-Axis Filter Panel */}
          <div className="ornate-card space-y-3.5 p-4 sm:p-5">
            <p className="text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
              {col.introBanner}
            </p>

            {/* Row 1: Category Sub-Columns */}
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

            {/* Row 2: Lifecycle Status & Region Filters */}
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

          {/* Collaborations Grid */}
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
                return (
                  <article
                    key={item.id}
                    className="ornate-card group flex flex-col justify-between overflow-hidden"
                    style={{ borderColor: status !== 'archived' ? 'var(--uika-accent)' : undefined }}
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
                            loading="lazy"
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
                            {!item.imageUrl && (
                              <span
                                className="px-2 py-0.5 text-[10.5px] font-bold tracking-wider"
                                style={{ backgroundColor: badge.bg, color: badge.color }}
                              >
                                {badge.label}
                              </span>
                            )}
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
                            <span
                              className="px-1.5 py-0.5 text-[10.5px] font-medium"
                              style={{ color: 'var(--uika-text-muted)' }}
                            >
                              {regionLabel(item.region)}
                            </span>
                          </div>
                          {!item.imageUrl && (
                            <span className="font-mono text-[11px] font-semibold tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                              {item.periodDisplay}
                            </span>
                          )}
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
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

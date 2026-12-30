import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import { pickI18n } from '../data/moenotes';
import { MULTIMEDIA_CHRONICLE } from '../data/extra';
import { LIVES_ARCHIVE, resolveLiveStatus, type LiveKind, type LiveStatus } from '../data/lives';
import { getUpcomingSchedule, type UpcomingKind } from '../utils/upcoming';
import { copyDeepLink } from '../utils/deepLink';
import { PageHeader } from '../components/shared/PageHeader';
import { IconArrowRight, IconCheck, IconExternal, IconLink } from '../components/shared/Icons';

type ChronicleTab = 'upcoming' | 'lives' | 'timeline';

export const ChroniclePage: React.FC = () => {
  const { lang, t } = useApp();
  const c = t.chronicle;
  const [searchParams, setSearchParams] = useSearchParams();

  const rawTab = searchParams.get('tab');
  const focusLiveId = searchParams.get('live');

  const upcomingList = useMemo(() => getUpcomingSchedule(), []);
  const defaultTab: ChronicleTab = focusLiveId ? 'lives' : upcomingList.length > 0 ? 'upcoming' : 'lives';
  const tab: ChronicleTab =
    rawTab && ['upcoming', 'lives', 'timeline'].includes(rawTab) ? (rawTab as ChronicleTab) : defaultTab;

  const [liveKind, setLiveKind] = useState<'all' | LiveKind>('all');
  const [eraFilter, setEraFilter] = useState<string>('all');
  const [timelineOrder, setTimelineOrder] = useState<'newest' | 'oldest'>('newest');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const switchTab = (next: ChronicleTab) => {
    setSearchParams(next === defaultTab ? {} : { tab: next });
  };

  useEffect(() => {
    if (tab === 'lives' && focusLiveId) {
      const el = document.getElementById(`live-${focusLiveId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [tab, focusLiveId]);

  const handleCopy = async (id: string, route: string) => {
    if (await copyDeepLink(route)) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const ongoingUpcoming = useMemo(() => upcomingList.filter((u) => u.status === 'ongoing'), [upcomingList]);
  const futureUpcoming = useMemo(() => upcomingList.filter((u) => u.status === 'upcoming'), [upcomingList]);

  const filteredLives = useMemo(() => {
    return LIVES_ARCHIVE.filter((l) => liveKind === 'all' || l.kind === liveKind);
  }, [liveKind]);

  const filteredTimeline = useMemo(() => {
    const base = eraFilter === 'all' ? MULTIMEDIA_CHRONICLE : MULTIMEDIA_CHRONICLE.filter((m) => m.era === eraFilter);
    return timelineOrder === 'newest' ? [...base].reverse() : base;
  }, [eraFilter, timelineOrder]);

  const upcomingKindLabel = (kind: UpcomingKind): string => {
    if (kind === 'live') return t.home.upcoming.kindLive;
    if (kind === 'release') return t.home.upcoming.kindRelease;
    if (kind === 'collab') return t.home.upcoming.kindCollab;
    return t.home.upcoming.kindAnime;
  };

  const liveKindLabel = (kind: LiveKind): string => {
    if (kind === 'solo') return c.lives.kindSolo;
    if (kind === 'tour') return c.lives.kindTour;
    if (kind === 'joint') return c.lives.kindJoint;
    return c.lives.kindGuest;
  };

  const liveStatusBadge = (status: LiveStatus) => {
    if (status === 'upcoming') {
      return { label: c.lives.statusUpcoming, bg: 'var(--uika-status-warn-bg)', color: 'var(--uika-status-warn-text)' };
    }
    if (status === 'ongoing') {
      return { label: c.lives.statusOngoing, bg: 'var(--uika-status-ok-bg)', color: 'var(--uika-status-ok-text)' };
    }
    return { label: c.lives.statusPast, bg: 'var(--uika-status-info-bg)', color: 'var(--uika-status-info-text)' };
  };

  // Legacy query-param redirects placed after all hooks so React hook order stays invariant
  if (rawTab === 'anime') {
    const ep = searchParams.get('ep');
    return <Navigate to={ep ? `/profile?tab=anime&ep=${encodeURIComponent(ep)}` : '/profile?tab=anime'} replace />;
  }
  if (rawTab === 'collabs') {
    const item = searchParams.get('item');
    return <Navigate to={item ? `/goods?tab=collabs&item=${encodeURIComponent(item)}` : '/goods?tab=collabs'} replace />;
  }

  return (
    <div className="uika-fade-in space-y-6">
      <PageHeader
        roman="HALL III // UPCOMING SCHEDULE, LIVE STAGES & TIMELINE"
        enTitle="CHRONICLE"
        title={c.title}
        subtitle={c.subtitle}
        tabs={[
          { id: 'upcoming', label: formatMessage(c.tabUpcoming, { count: upcomingList.length }) },
          { id: 'lives', label: formatMessage(c.tabLives, { count: LIVES_ARCHIVE.length }) },
          { id: 'timeline', label: formatMessage(c.tabTimeline, { count: MULTIMEDIA_CHRONICLE.length }) },
        ]}
        activeTab={tab}
        onTabChange={(id) => switchTab(id as ChronicleTab)}
      />

      {/* TAB 1: Auto-Aggregated Ongoing & Upcoming Schedule */}
      {tab === 'upcoming' && (
        <div className="space-y-6">
          <div className="ornate-card p-4 text-xs leading-relaxed sm:p-5" style={{ color: 'var(--uika-text-soft)' }}>
            {c.upcomingIntro}
          </div>

          {upcomingList.length === 0 ? (
            <div className="ornate-card py-12 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
              {t.home.upcoming.empty}
            </div>
          ) : (
            <>
              {[
                { key: 'ongoing', heading: c.upcomingOngoingSection, items: ongoingUpcoming },
                { key: 'upcoming', heading: c.upcomingFutureSection, items: futureUpcoming },
              ]
                .filter((grp) => grp.items.length > 0)
                .map((grp) => (
                  <section key={grp.key} className="space-y-3">
                    <h2
                      className="uika-font-en border-b pb-2 text-xs font-bold tracking-[0.2em] uppercase"
                      style={{ color: 'var(--uika-accent)', borderColor: 'var(--uika-border)' }}
                    >
                      {grp.heading} ({grp.items.length})
                    </h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {grp.items.map((item) => {
                        const isOngoing = item.status === 'ongoing';
                        return (
                          <article
                            key={item.id}
                            className="ornate-card flex flex-col justify-between p-5"
                            style={{ borderColor: isOngoing ? 'var(--uika-accent)' : undefined }}
                          >
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className="px-2 py-0.5 text-[10.5px] font-bold tracking-wider"
                                    style={{
                                      backgroundColor: isOngoing ? 'var(--uika-status-ok-bg)' : 'var(--uika-status-warn-bg)',
                                      color: isOngoing ? 'var(--uika-status-ok-text)' : 'var(--uika-status-warn-text)',
                                    }}
                                  >
                                    {isOngoing ? t.home.upcoming.ongoingBadge : t.home.upcoming.upcomingBadge}
                                  </span>
                                  <span
                                    className="border px-2 py-0.5 text-[10.5px] font-semibold"
                                    style={{
                                      borderColor: 'var(--uika-border-subtle)',
                                      backgroundColor: 'var(--uika-bg-subtle)',
                                      color: 'var(--uika-accent)',
                                    }}
                                  >
                                    {upcomingKindLabel(item.kind)} · {item.badge}
                                  </span>
                                </div>
                                <span className="font-mono text-xs font-semibold tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                                  {item.dateDisplay}
                                </span>
                              </div>
                              <h3 className="mt-2.5 text-base font-bold leading-snug" style={{ color: 'var(--uika-text)' }}>
                                {pickI18n(item.title, lang)}
                              </h3>
                              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text-soft)' }}>
                                {pickI18n(item.subtitle, lang)}
                              </p>
                            </div>

                            <div
                              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs"
                              style={{ borderColor: 'var(--uika-border-subtle)' }}
                            >
                              <Link
                                to={item.to}
                                className="inline-flex items-center gap-1 font-semibold hover:underline"
                                style={{ color: 'var(--uika-accent-strong)' }}
                              >
                                {t.common.details}
                                <IconArrowRight size={12} />
                              </Link>
                              {item.officialUrl && (
                                <a
                                  href={item.officialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold hover:underline"
                                  style={{ color: 'var(--uika-accent)' }}
                                >
                                  {t.common.officialLink}
                                  <IconExternal size={12} />
                                </a>
                              )}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
            </>
          )}
        </div>
      )}

      {/* TAB 2: Structured Per-Concert Live Archive (0th–8th LIVE, Tours, Joint, Guest) */}
      {tab === 'lives' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `${c.lives.kindAll} (${LIVES_ARCHIVE.length})`],
                ['solo', c.lives.kindSolo],
                ['tour', c.lives.kindTour],
                ['joint', c.lives.kindJoint],
                ['guest', c.lives.kindGuest],
              ] as ['all' | LiveKind, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLiveKind(k)}
                className="cursor-pointer border px-3 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: liveKind === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                  backgroundColor: liveKind === k ? 'var(--uika-accent)' : 'transparent',
                  color: liveKind === k ? '#07050a' : 'var(--uika-text-soft)',
                }}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredLives.map((live) => {
              const status = resolveLiveStatus(live);
              const badge = liveStatusBadge(status);
              const highlighted = focusLiveId === live.id;
              const deepRoute = `/chronicle?tab=lives&live=${encodeURIComponent(live.id)}`;

              return (
                <article
                  key={live.id}
                  id={`live-${live.id}`}
                  className="ornate-card flex flex-col justify-between p-5 sm:p-6"
                  style={{
                    borderColor: highlighted || status !== 'past' ? 'var(--uika-accent)' : undefined,
                    boxShadow: highlighted ? '0 0 0 2px var(--uika-accent)' : undefined,
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="uika-font-en px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]"
                          style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                        >
                          {live.code}
                        </span>
                        <span
                          className="px-2 py-0.5 text-[10.5px] font-bold"
                          style={{ backgroundColor: badge.bg, color: badge.color }}
                        >
                          {badge.label}
                        </span>
                        <span
                          className="border px-1.5 py-0.5 text-[10px]"
                          style={{ borderColor: 'var(--uika-border-subtle)', color: 'var(--uika-text-muted)' }}
                        >
                          {liveKindLabel(live.kind)}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums" style={{ color: 'var(--uika-accent-strong)' }}>
                        {live.dateDisplay}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(live.title, lang)}
                    </h3>
                    <div className="mt-1 text-xs" style={{ color: 'var(--uika-accent)' }}>
                      {pickI18n(live.venue, lang)} · <span style={{ color: 'var(--uika-text-muted)' }}>{pickI18n(live.city, lang)}</span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--uika-text-soft)' }}>
                      {pickI18n(live.highlights, lang)}
                    </p>
                  </div>

                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
                    style={{ borderColor: 'var(--uika-border-subtle)' }}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      {live.relatedDiscId && (
                        <Link
                          to={`/music?tab=discography&disc=${encodeURIComponent(live.relatedDiscId)}`}
                          className="inline-flex items-center gap-1 font-semibold hover:underline"
                          style={{ color: 'var(--uika-accent-strong)' }}
                        >
                          {c.lives.relatedDisc}
                          <IconArrowRight size={11} />
                        </Link>
                      )}
                      {live.relatedGoodsQuery && (
                        <Link
                          to={`/goods?q=${encodeURIComponent(live.relatedGoodsQuery)}`}
                          className="inline-flex items-center gap-1 font-semibold hover:underline"
                          style={{ color: 'var(--uika-text-soft)' }}
                        >
                          {c.lives.relatedGoods}
                          <IconArrowRight size={11} />
                        </Link>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(live.id, deepRoute)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
                        style={{ color: 'var(--uika-text-muted)' }}
                      >
                        {copiedId === live.id ? <IconCheck size={12} /> : <IconLink size={12} />}
                        {copiedId === live.id ? t.common.copied : t.common.copyLink}
                      </button>
                      <a
                        href={live.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold hover:underline"
                        style={{ color: 'var(--uika-accent)' }}
                      >
                        {c.lives.officialInfo}
                        <IconExternal size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: 2023–2027 Multimedia Chronological Timeline */}
      {tab === 'timeline' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                ['all', c.allEras],
                ['2027', '2027'],
                ['2026', '2026'],
                ['2025', '2025'],
                ['2023-2024', '2023–2024'],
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

            <div className="flex gap-1.5">
              {(
                [
                  ['newest', c.orderNewest],
                  ['oldest', c.orderOldest],
                ] as const
              ).map(([ord, lbl]) => (
                <button
                  key={ord}
                  type="button"
                  onClick={() => setTimelineOrder(ord)}
                  className="cursor-pointer border px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    borderColor: timelineOrder === ord ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                    backgroundColor: timelineOrder === ord ? 'var(--uika-accent-soft)' : 'transparent',
                    color: timelineOrder === ord ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="relative space-y-5 pl-6 sm:pl-9">
            <div
              className="pointer-events-none absolute bottom-4 left-2 top-4 w-px sm:left-3"
              style={{ background: 'linear-gradient(180deg, transparent, var(--uika-accent), var(--uika-border), transparent)' }}
              aria-hidden="true"
            />
            {filteredTimeline.map((item) => {
              const chapterIdx = MULTIMEDIA_CHRONICLE.findIndex((m) => m.id === item.id) + 1;
              return (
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
                          CHAPTER {String(chapterIdx).padStart(2, '0')}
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
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

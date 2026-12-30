import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp, usePersona } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import {
  moenotesExtras,
  moenotesProfile,
  moenotesVoices,
  pickI18n,
  type CharacterSummary,
} from '../data/moenotes';
import {
  ANIME_EPISODES,
  DUAL_PERSONA_DOSSIER,
  SUMIMI_DOSSIER,
  UIKA_BONDS,
  UIKA_LORE_MOTIFS,
  type BondRelation,
} from '../data/extra';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { PageHeader } from '../components/shared/PageHeader';
import { GothicDivider } from '../components/shared/GothicDivider';
import { Modal } from '../components/shared/Modal';
import { SafeImage } from '../components/shared/SafeImage';
import { IconArrowRight, IconMusic, IconStop, IconVolume } from '../components/shared/Icons';

type ProfileTab = 'dossier' | 'bonds' | 'anime';
type AnimeFilter = 'all' | 'focus' | 'tv' | 'movie';

export const ProfilePage: React.FC = () => {
  const { lang, t } = useApp();
  const { persona } = usePersona();
  const player = useVoicePlayer();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawTab = searchParams.get('tab') as ProfileTab | null;
  const tab: ProfileTab = rawTab && ['dossier', 'bonds', 'anime'].includes(rawTab) ? rawTab : 'dossier';
  const focusEp = searchParams.get('ep');

  // Quiet inline dossier facet selector (defaults to current theme, does not force global switch)
  const [dossierFacet, setDossierFacet] = useState<'doloris' | 'uika'>(persona);
  useEffect(() => {
    setDossierFacet(persona);
  }, [persona]);

  const [activeVoiceIdx, setActiveVoiceIdx] = useState(0);
  const [selectedMember, setSelectedMember] = useState<CharacterSummary | null>(null);
  const [selectedBond, setSelectedBond] = useState<BondRelation | null>(null);
  const [memberOutfit, setMemberOutfit] = useState<'stage' | 'casual'>('stage');
  const [animeFilter, setAnimeFilter] = useState<AnimeFilter>('all');

  const activeDossier = dossierFacet === 'doloris' ? DUAL_PERSONA_DOSSIER.doloris : DUAL_PERSONA_DOSSIER.uika;

  const switchTab = (next: ProfileTab) => {
    setSearchParams(next === 'dossier' ? {} : { tab: next });
  };

  useEffect(() => {
    if (tab === 'anime' && focusEp) {
      const el = document.getElementById(`anime-${focusEp}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [tab, focusEp]);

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

  const animeCounts = useMemo(
    () => ({
      all: ANIME_EPISODES.length,
      focus: ANIME_EPISODES.filter((ep) => ep.uikaFocus).length,
      tv: ANIME_EPISODES.filter((ep) => ep.work === 'avemujica').length,
    }),
    []
  );

  const filteredEpisodes = useMemo(() => {
    if (animeFilter === 'focus') return ANIME_EPISODES.filter((ep) => ep.uikaFocus);
    if (animeFilter === 'tv') return ANIME_EPISODES.filter((ep) => ep.work === 'avemujica');
    if (animeFilter === 'movie') return ANIME_EPISODES.filter((ep) => ep.work !== 'avemujica');
    return ANIME_EPISODES;
  }, [animeFilter]);

  const profileRows = [
    { label: t.home.profile.name, value: pickI18n(moenotesProfile.name, lang) },
    { label: t.home.profile.cast, value: pickI18n(moenotesProfile.voiceActor, lang) },
    { label: t.home.profile.units, value: t.home.profile.unitsValue },
    {
      label: t.home.profile.birthday,
      value: `${moenotesProfile.birthday.month}/${moenotesProfile.birthday.day} · ${pickI18n(moenotesProfile.constellation, lang)}`,
    },
    { label: t.home.profile.height, value: pickI18n(moenotesProfile.height, lang) },
    {
      label: t.home.profile.school,
      value: `${pickI18n(moenotesProfile.school, lang)} ${pickI18n(moenotesProfile.schoolClass, lang)}`,
    },
    { label: t.home.profile.food, value: pickI18n(moenotesProfile.favoriteFood, lang) },
    { label: t.home.profile.hobby, value: pickI18n(moenotesProfile.hobby, lang) },
  ];

  return (
    <div className="uika-fade-in space-y-6">
      <PageHeader
        roman="HALL I // OFFICIAL DOSSIER, LORE, BONDS & FULL ANIME ARC"
        enTitle="PROFILE"
        title={t.profile.title}
        subtitle={t.profile.subtitle}
        tabs={[
          { id: 'dossier', label: t.profile.tabDossier },
          { id: 'bonds', label: formatMessage(t.profile.tabBonds, { count: UIKA_BONDS.length }) },
          { id: 'anime', label: formatMessage(t.profile.tabAnime, { count: ANIME_EPISODES.length }) },
        ]}
        activeTab={tab}
        onTabChange={(id) => switchTab(id as ProfileTab)}
      />

      {/* TAB 1: Official Dossier, Lore Motifs & sumimi Spotlight */}
      {tab === 'dossier' && (
        <div className="space-y-8">
          {/* Row 1: Biographical Dossier + Stage/Daily Profile Comparison & Voices */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="ornate-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
              <div>
                <div
                  className="uika-font-en mb-4 flex items-center justify-between border-b pb-2.5 text-xs tracking-[0.22em] uppercase"
                  style={{ color: 'var(--uika-accent)', borderColor: 'var(--uika-border)' }}
                >
                  <span>BIOGRAPHICAL DOSSIER</span>
                  <span>NO. 06</span>
                </div>

                <div
                  className="mb-5 flex items-center gap-4 border p-3.5"
                  style={{ backgroundColor: 'var(--uika-bg-subtle)', borderColor: 'var(--uika-border)' }}
                >
                  <SafeImage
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
            </div>

            <div className="ornate-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
              <div>
                <div
                  className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5"
                  style={{ borderColor: 'var(--uika-border)' }}
                >
                  <span className="uika-font-en text-xs tracking-[0.22em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                    STAGE &amp; DAILY RECORD
                  </span>
                  <div className="inline-flex border p-0.5" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
                    <button
                      type="button"
                      onClick={() => setDossierFacet('doloris')}
                      className="cursor-pointer px-2.5 py-1 text-[11px] font-semibold transition-colors"
                      style={{
                        backgroundColor: dossierFacet === 'doloris' ? 'var(--uika-accent)' : 'transparent',
                        color: dossierFacet === 'doloris' ? '#07050a' : 'var(--uika-text-muted)',
                      }}
                    >
                      {t.profile.dualStageTab}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDossierFacet('uika')}
                      className="cursor-pointer px-2.5 py-1 text-[11px] font-semibold transition-colors"
                      style={{
                        backgroundColor: dossierFacet === 'uika' ? 'var(--uika-accent)' : 'transparent',
                        color: dossierFacet === 'uika' ? '#07050a' : 'var(--uika-text-muted)',
                      }}
                    >
                      {t.profile.dualDailyTab}
                    </button>
                  </div>
                </div>

                <p className="editorial-prose mb-4 text-xs" style={{ color: 'var(--uika-text-soft)' }}>
                  {pickI18n(activeDossier.summary, lang)}
                </p>

                <div className="space-y-2.5">
                  {activeDossier.rows.map((r) => (
                    <div
                      key={r.label.ja}
                      className="border px-3.5 py-2.5"
                      style={{ borderColor: 'var(--uika-border-subtle)', backgroundColor: 'var(--uika-bg-subtle)' }}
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

          <GothicDivider />

          {/* Row 2: Setting Lore & Symbolic Motif Dossier (NEW in Phase 3) */}
          <section className="space-y-4">
            <div>
              <span className="uika-font-en block text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                {t.profile.loreRoman}
              </span>
              <h2 className="mt-1 text-lg font-bold tracking-wider sm:text-xl" style={{ color: 'var(--uika-accent-strong)' }}>
                {t.profile.loreTitle}
              </h2>
              <p className="mt-1 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                {t.profile.loreSub}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {UIKA_LORE_MOTIFS.map((card) => (
                <article key={card.id} className="ornate-card ornate-card-light flex flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div
                      className="uika-font-en flex items-center justify-between border-b pb-2 text-[10px] tracking-[0.22em] uppercase"
                      style={{ color: 'var(--uika-accent)', borderColor: 'var(--uika-border-subtle)' }}
                    >
                      <span>{card.roman}</span>
                      <span>{card.latinTerm}</span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(card.title, lang)}
                    </h3>
                    <p className="editorial-prose mt-2 text-xs font-medium" style={{ color: 'var(--uika-accent-strong)' }}>
                      {pickI18n(card.summary, lang)}
                    </p>
                    <p className="editorial-prose mt-2.5 text-xs" style={{ color: 'var(--uika-text-soft)' }}>
                      {pickI18n(card.detail, lang)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-3" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                    {card.relatedTerms.map((term) => (
                      <span
                        key={term}
                        className="border px-2 py-0.5 text-[10.5px]"
                        style={{
                          borderColor: 'var(--uika-border-subtle)',
                          backgroundColor: 'var(--uika-bg-subtle)',
                          color: 'var(--uika-text-muted)',
                        }}
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <GothicDivider />

          {/* Row 3: Idol Unit "sumimi" Spotlight (NEW in Phase 3) */}
          <section className="ornate-card p-6 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--uika-border)' }}>
              <div>
                <span className="uika-font-en block text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--uika-accent-dim)' }}>
                  {t.profile.sumimiRoman}
                </span>
                <h2 className="mt-1 text-lg font-bold tracking-wider sm:text-xl" style={{ color: 'var(--uika-accent-strong)' }}>
                  {t.profile.sumimiTitle}
                </h2>
                <p className="mt-1 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                  {t.profile.sumimiSub}
                </p>
              </div>
              <Link
                to="/music?tab=discography"
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold no-underline transition-colors hover:border-[var(--uika-accent)]"
                style={{
                  borderColor: 'var(--uika-border)',
                  backgroundColor: 'var(--uika-bg-subtle)',
                  color: 'var(--uika-accent-strong)',
                }}
              >
                <IconMusic size={13} />
                <span>{t.profile.sumimiDiscLink}</span>
                <IconArrowRight size={12} />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div
                  className="border p-4"
                  style={{ borderColor: 'var(--uika-border-subtle)', backgroundColor: 'var(--uika-bg-subtle)' }}
                >
                  <div className="text-xs font-bold tracking-wide" style={{ color: 'var(--uika-accent-strong)' }}>
                    {pickI18n(SUMIMI_DOSSIER.partner, lang)}
                  </div>
                  <div className="mt-1 text-[11.5px]" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(SUMIMI_DOSSIER.agency, lang)}
                  </div>
                </div>

                <p className="editorial-prose text-xs sm:text-[13px]" style={{ color: 'var(--uika-text-soft)' }}>
                  {pickI18n(SUMIMI_DOSSIER.summary, lang)}
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {SUMIMI_DOSSIER.highlights.map((h) => (
                    <div
                      key={h.label.ja}
                      className="border p-3"
                      style={{ borderColor: 'var(--uika-border-subtle)', backgroundColor: 'var(--uika-bg-subtle)' }}
                    >
                      <div className="text-[10.5px] font-semibold" style={{ color: 'var(--uika-accent)' }}>
                        {pickI18n(h.label, lang)}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(h.value, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="uika-font-en text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: 'var(--uika-accent)' }}>
                  {t.profile.sumimiTracksTitle}
                </div>
                {SUMIMI_DOSSIER.tracks.map((tr) => (
                  <Link
                    key={tr.title}
                    to={`/music?tab=discography&disc=${encodeURIComponent(tr.discId)}`}
                    className="uika-surface flex items-center justify-between gap-3 p-4 no-underline transition-colors hover:border-[var(--uika-accent)]"
                  >
                    <div className="min-w-0">
                      <div className="uika-font-en text-sm font-bold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                        {tr.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                        {pickI18n(tr.note, lang)}
                      </p>
                    </div>
                    <span className="shrink-0" style={{ color: 'var(--uika-accent)' }}>
                      <IconArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Ave Mujica 5-Member Cast Strip & 6 Core Relationships */}
      {tab === 'bonds' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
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
                <SafeImage
                  src={m.faceIconUrl}
                  alt={pickI18n(m.name, lang)}
                  className="h-14 w-14 rounded-full border-2 object-cover object-top"
                  style={{ borderColor: m.color }}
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
                    <SafeImage
                      src={b.avatarUrl}
                      alt={pickI18n(b.name, lang)}
                      className="h-12 w-12 shrink-0 rounded-full border-2 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      style={{ borderColor: b.color }}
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
                  <p className="editorial-prose mt-3.5 text-xs" style={{ color: 'var(--uika-text-soft)' }}>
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
        </div>
      )}

      {/* TAB 3: Full 13-Episode Anime, Movie prima aurora & 2027 Sequel Trajectory */}
      {tab === 'anime' && (
        <div className="space-y-5">
          {/* Episode Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', formatMessage(t.profile.animeFilterAll, { count: animeCounts.all })],
                  ['focus', formatMessage(t.profile.animeFilterFocus, { count: animeCounts.focus })],
                  ['tv', formatMessage(t.profile.animeFilterTv, { count: animeCounts.tv })],
                  ['movie', t.profile.animeFilterMovie],
                ] as [AnimeFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAnimeFilter(key)}
                  className="cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: animeFilter === key ? 'var(--uika-accent)' : 'var(--uika-border-subtle)',
                    backgroundColor: animeFilter === key ? 'var(--uika-accent-soft)' : 'var(--uika-card)',
                    color: animeFilter === key ? 'var(--uika-accent-strong)' : 'var(--uika-text-soft)',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredEpisodes.map((ep) => {
              const highlighted = focusEp === ep.id;
              return (
                <article
                  key={ep.id}
                  id={`anime-${ep.id}`}
                  className="ornate-card ornate-card-light p-5 sm:p-6"
                  style={{
                    borderLeftWidth: ep.uikaFocus ? '3px' : undefined,
                    borderLeftColor: ep.uikaFocus ? 'var(--uika-accent)' : undefined,
                    boxShadow: highlighted ? '0 0 0 2px var(--uika-accent), var(--uika-shadow)' : undefined,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="uika-font-en px-2.5 py-0.5 text-[11px] font-bold tracking-wider"
                        style={{ backgroundColor: 'var(--uika-accent)', color: '#0b0811' }}
                      >
                        {ep.epCode}
                      </span>
                      <span className="uika-font-en text-sm font-semibold italic" style={{ color: 'var(--uika-accent-strong)' }}>
                        {ep.latinTitle}
                      </span>
                      {ep.uikaFocus && (
                        <span
                          className="border px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            borderColor: 'var(--uika-accent-dim)',
                            backgroundColor: 'var(--uika-accent-soft)',
                            color: 'var(--uika-accent-strong)',
                          }}
                        >
                          {t.profile.uikaCoreFocus}
                        </span>
                      )}
                    </div>

                    {ep.featuredTrack && (
                      <Link
                        to="/music?tab=tracks"
                        className="inline-flex items-center gap-1 border px-2 py-0.5 text-[10.5px] font-medium no-underline transition-colors hover:border-[var(--uika-accent)]"
                        style={{
                          borderColor: 'var(--uika-border-subtle)',
                          backgroundColor: 'var(--uika-bg-subtle)',
                          color: 'var(--uika-accent-strong)',
                        }}
                      >
                        <IconMusic size={11} />
                        <span>{ep.featuredTrack}</span>
                      </Link>
                    )}
                  </div>

                  <p className="mt-2 text-xs font-semibold tracking-wide" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(ep.meaning, lang)}
                  </p>
                  <p className="editorial-prose mt-3 text-xs sm:text-sm" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(ep.summary, lang)}
                  </p>
                  <div
                    className="mt-3.5 max-w-[68ch] border-l-2 px-3.5 py-2 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--uika-bg-subtle)',
                      borderColor: 'var(--uika-accent)',
                      color: 'var(--uika-accent-strong)',
                    }}
                  >
                    {pickI18n(ep.keyMoment, lang)}
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="uika-surface flex flex-wrap items-center justify-between gap-3 p-4 text-xs"
            style={{ backgroundColor: 'var(--uika-bg-subtle)' }}
          >
            <span style={{ color: 'var(--uika-text-soft)' }}>
              {formatMessage(t.profile.gameStoriesHint, { count: totalStoryEps })}
            </span>
            <Link
              to="/game?section=stories"
              className="inline-flex items-center gap-1 font-semibold hover:underline"
              style={{ color: 'var(--uika-accent-strong)' }}
            >
              {t.profile.openScriptReader}
              <IconArrowRight size={13} />
            </Link>
          </div>
        </div>
      )}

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
              <SafeImage
                src={
                  memberOutfit === 'stage'
                    ? moenotesProfile.band.images.stageBackground
                    : moenotesProfile.band.images.roomBackground
                }
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <SafeImage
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
              <SafeImage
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
            <p className="editorial-prose text-sm" style={{ color: 'var(--uika-text-soft)' }}>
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

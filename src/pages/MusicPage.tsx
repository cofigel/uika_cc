import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import { moenotesMusic, pickI18n, type SongEntry } from '../data/moenotes';
import { DISCOGRAPHY_RELEASES, GUITAR_SPECS, LYRIC_MOTIFS } from '../data/extra';
import { getSongSearchHaystack, songMatchesMotif } from '../data/song-aliases';
import { copyDeepLink } from '../utils/deepLink';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { PageHeader } from '../components/shared/PageHeader';
import { SafeImage } from '../components/shared/SafeImage';
import { IconArrowRight, IconCheck, IconExternal, IconLink, IconSearch, IconStop, IconVolume } from '../components/shared/Icons';

type MusicTab = 'discography' | 'tracks' | 'gear';
type TypeFilter = 'all' | 'original' | 'cover';

export const MusicPage: React.FC = () => {
  const { lang, t } = useApp();
  const m = t.music;
  const player = useVoicePlayer();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawTab = searchParams.get('tab');
  const songParam = searchParams.get('song');
  const discParam = searchParams.get('disc');

  const normalizedTab: MusicTab =
    rawTab === 'gear'
      ? 'gear'
      : rawTab === 'tracks' || rawTab === 'lyrics_tracks' || (!!songParam && rawTab !== 'discography')
        ? 'tracks'
        : 'discography';

  const [unitFilter, setUnitFilter] = useState<'all' | 'Ave Mujica' | 'sumimi'>('all');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [activeMotifId, setActiveMotifId] = useState<string | null>(null);
  const [selectedSong, setSelectedSong] = useState<SongEntry | null>(() => {
    if (songParam) {
      const hit = moenotesMusic.find((s) => String(s.id) === songParam);
      if (hit) return hit;
    }
    return moenotesMusic[0] ?? null;
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (songParam) {
      const hit = moenotesMusic.find((s) => String(s.id) === songParam);
      if (hit) setSelectedSong(hit);
    }
  }, [songParam]);

  useEffect(() => {
    if (normalizedTab === 'discography' && discParam) {
      const el = document.getElementById(`disc-${discParam}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [normalizedTab, discParam]);

  const switchTab = (next: MusicTab) => {
    player.stop();
    setSearchParams(next === 'discography' ? {} : { tab: next });
  };

  const handleCopy = async (id: string, route: string) => {
    if (await copyDeepLink(route)) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const filteredDiscs = useMemo(
    () => (unitFilter === 'all' ? DISCOGRAPHY_RELEASES : DISCOGRAPHY_RELEASES.filter((d) => d.unit === unitFilter)),
    [unitFilter]
  );

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return moenotesMusic.filter((s) => {
      if (typeFilter !== 'all' && s.musicType !== typeFilter) return false;
      if (activeMotifId && !songMatchesMotif(s.id, activeMotifId)) return false;
      if (!q) return true;
      return [
        s.title['zh-CN'],
        s.title['zh-TW'],
        s.title.ja,
        s.title.en,
        s.title.ko || '',
        s.lyricist.ja,
        s.lyricist.ko || '',
        s.composer.ja,
        s.arranger.ja,
        getSongSearchHaystack(s.id),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, typeFilter, activeMotifId]);

  const activeMotif = useMemo(
    () => (activeMotifId ? LYRIC_MOTIFS.find((x) => x.id === activeMotifId) || null : null),
    [activeMotifId]
  );

  return (
    <div className="uika-fade-in space-y-6">
      <PageHeader
        roman="HALL II // DISCOGRAPHY · SUMIMI · LYRIC AESTHETICS & GEAR"
        enTitle="DISCOGRAPHY"
        title={m.title}
        subtitle={formatMessage(m.subtitle, { releases: DISCOGRAPHY_RELEASES.length, tracks: moenotesMusic.length })}
        tabs={[
          {
            id: 'discography',
            label: formatMessage(m.tabDiscography, { count: DISCOGRAPHY_RELEASES.length }),
          },
          {
            id: 'tracks',
            label: formatMessage(m.tabTracks, { count: moenotesMusic.length }),
          },
          {
            id: 'gear',
            label: m.tabGear,
          },
        ]}
        activeTab={normalizedTab}
        onTabChange={(id) => switchTab(id as MusicTab)}
      />

      {normalizedTab === 'discography' && (
        <div className="flex justify-end gap-1.5">
          {(['all', 'Ave Mujica', 'sumimi'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className="cursor-pointer border px-3 py-1 text-xs font-semibold transition-colors"
              style={{
                borderColor: unitFilter === u ? 'var(--uika-accent)' : 'var(--uika-border)',
                backgroundColor: unitFilter === u ? 'var(--uika-accent-soft)' : 'transparent',
                color: unitFilter === u ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {u === 'all' ? m.allUnits : u}
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: Physical Discography (Ave Mujica + sumimi) */}
      {normalizedTab === 'discography' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredDiscs.map((disc) => {
            const highlighted = discParam === disc.id;
            const deepRoute = `/music?tab=discography&disc=${encodeURIComponent(disc.id)}`;
            return (
              <article
                key={disc.id}
                id={`disc-${disc.id}`}
                className="ornate-card flex flex-col justify-between overflow-hidden p-5 sm:p-6"
                style={{
                  borderColor: highlighted || disc.unit === 'sumimi' ? 'var(--uika-accent)' : undefined,
                  boxShadow: highlighted ? '0 0 0 2px var(--uika-accent)' : undefined,
                }}
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <div
                    className="flex aspect-square h-36 w-36 shrink-0 items-center justify-center overflow-hidden border p-1.5"
                    style={{ borderColor: 'var(--uika-border)', background: 'var(--uika-stage-bg)' }}
                  >
                    <SafeImage
                      src={disc.coverUrl}
                      alt={disc.title}
                      className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded px-2 py-0.5 text-[10px] font-bold"
                        style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                      >
                        {disc.unit} · {disc.kind}
                      </span>
                      <span className="font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        {disc.releaseDate}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                      {disc.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(disc.note, lang)}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {disc.tracks.map((tr) => (
                        <span
                          key={tr}
                          className="rounded border px-2 py-0.5 text-[11px]"
                          style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)', color: 'var(--uika-text-soft)' }}
                        >
                          ♪ {tr}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs" style={{ borderColor: 'var(--uika-border)' }}>
                  <span className="font-mono" style={{ color: 'var(--uika-text-muted)' }}>
                    {disc.catalogNo}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(disc.id, deepRoute)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium hover:underline"
                      style={{ color: 'var(--uika-text-muted)' }}
                    >
                      {copiedId === disc.id ? <IconCheck size={12} /> : <IconLink size={12} />}
                      {copiedId === disc.id ? t.common.copied : t.common.copyLink}
                    </button>
                    <a
                      href={disc.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: 'var(--uika-accent-strong)' }}
                    >
                      {m.officialInfo}
                      <IconExternal size={12} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 2: Uika's Interactive Lyric Motifs & 26-Song Listening Room */}
      {normalizedTab === 'tracks' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
            <span>{m.motifFilterHint}</span>
            {activeMotif && (
              <div className="flex items-center gap-2">
                <span>
                  {m.motifFiltering}{' '}
                  <strong style={{ color: 'var(--uika-accent-strong)' }}>{pickI18n(activeMotif.title, lang)}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveMotifId(null)}
                  className="cursor-pointer border px-2 py-0.5 text-[11px] font-semibold"
                  style={{ borderColor: 'var(--uika-accent)', color: 'var(--uika-accent-strong)' }}
                >
                  {m.clearMotif}
                </button>
              </div>
            )}
          </div>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {LYRIC_MOTIFS.map((motif) => {
              const isSelected = activeMotifId === motif.id;
              return (
                <div
                  key={motif.id}
                  onClick={() => setActiveMotifId((prev) => (prev === motif.id ? null : motif.id))}
                  className="ornate-card ornate-card-interactive flex cursor-pointer flex-col justify-between p-5"
                  style={{
                    borderColor: isSelected ? 'var(--uika-accent)' : undefined,
                    backgroundColor: isSelected ? 'var(--uika-accent-soft)' : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--uika-accent)' }}>
                        {motif.subtitle}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--uika-accent-strong)' }}>
                        {motif.symbol}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(motif.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(motif.desc, lang)}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1 border-t pt-2.5" style={{ borderColor: 'var(--uika-border)' }}>
                    {motif.representativeTracks.map((tr) => (
                      <button
                        key={tr}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const found = moenotesMusic.find((s) => s.title.ja.includes(tr.split(' ')[0]!));
                          if (found) setSelectedSong(found);
                        }}
                        className="cursor-pointer rounded px-1.5 py-0.5 text-[10px] font-semibold"
                        style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Filter & Nickname Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(
                [
                  ['all', m.trackAll],
                  ['original', m.trackOriginal],
                  ['cover', m.trackCover],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTypeFilter(k)}
                  className="cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-semibold"
                  style={{
                    borderColor: typeFilter === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                    backgroundColor: typeFilter === k ? 'var(--uika-accent-soft)' : 'transparent',
                    color: typeFilter === k ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                  }}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
                style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-surface)' }}
              >
                <IconSearch size={14} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={m.searchPlaceholder}
                  className="w-52 bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
                  style={{ color: 'var(--uika-text)' }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {selectedSong && (
              <div className="uika-surface h-fit space-y-4 p-5 lg:sticky lg:top-20 lg:col-span-4">
                <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--uika-border)' }}>
                  <SafeImage
                    src={selectedSong.jacketUrl}
                    alt={pickI18n(selectedSong.title, lang)}
                    className="aspect-square w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                    {selectedSong.musicType === 'cover' ? 'Vocal Cover' : 'Ave Mujica Original'}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.title, lang)}
                    </h2>
                    {lang !== 'ja' && selectedSong.title.ja !== pickI18n(selectedSong.title, lang) && (
                      <p className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                        {selectedSong.title.ja}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`song-${selectedSong.id}`, `/music?tab=tracks&song=${selectedSong.id}`)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 border px-2 py-1 text-[11px] font-medium"
                    style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text-soft)' }}
                  >
                    {copiedId === `song-${selectedSong.id}` ? <IconCheck size={12} /> : <IconLink size={12} />}
                    {copiedId === `song-${selectedSong.id}` ? t.common.copied : t.common.copyLink}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {selectedSong.previewAudioUrl && (
                    <button
                      type="button"
                      onClick={() => player.play(`song-prev-${selectedSong.id}`, selectedSong.previewAudioUrl)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: 'var(--uika-accent)',
                        backgroundColor:
                          player.playingId === `song-prev-${selectedSong.id}` ? 'var(--uika-accent)' : 'var(--uika-accent-soft)',
                        color: player.playingId === `song-prev-${selectedSong.id}` ? '#0c0914' : 'var(--uika-accent-strong)',
                      }}
                    >
                      {player.playingId === `song-prev-${selectedSong.id}` ? <IconStop size={13} /> : <IconVolume size={14} />}
                      {m.chorusClip}
                    </button>
                  )}
                  {selectedSong.fullAudioUrl && (
                    <button
                      type="button"
                      onClick={() => player.play(`song-full-${selectedSong.id}`, selectedSong.fullAudioUrl)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
                      style={{
                        borderColor:
                          player.playingId === `song-full-${selectedSong.id}` ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor:
                          player.playingId === `song-full-${selectedSong.id}` ? 'var(--uika-accent)' : 'var(--uika-surface)',
                        color: player.playingId === `song-full-${selectedSong.id}` ? '#0c0914' : 'var(--uika-text)',
                      }}
                    >
                      {player.playingId === `song-full-${selectedSong.id}` ? <IconStop size={13} /> : <IconVolume size={14} />}
                      {m.playTrack}
                    </button>
                  )}
                </div>

                <dl className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{m.lyricsLabel}</dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.lyricist, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{m.musicLabel}</dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.composer, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{m.arrangementLabel}</dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.arranger, lang)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {filteredSongs.length === 0 ? (
                <div className="uika-surface col-span-full py-10 text-center text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                  <p className="font-semibold">{t.common.emptyTitle}</p>
                  <p className="mt-1">{t.common.emptyHint}</p>
                </div>
              ) : (
                filteredSongs.map((s) => {
                  const active = selectedSong?.id === s.id;
                  const rowPlayId = `juke-prev-${s.id}`;
                  const isPlaying = player.playingId === rowPlayId;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSelectedSong(s)}
                      className="uika-surface flex cursor-pointer items-center justify-between gap-3 p-3 transition-colors hover:border-[var(--uika-accent)]"
                      style={{
                        borderColor: active ? 'var(--uika-accent)' : undefined,
                        backgroundColor: active ? 'var(--uika-accent-soft)' : undefined,
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <SafeImage src={s.jacketUrl} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                              {pickI18n(s.title, lang)}
                            </span>
                            {s.musicType === 'cover' && (
                              <span
                                className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                                style={{ backgroundColor: 'var(--uika-bg-subtle)', color: 'var(--uika-text-muted)' }}
                              >
                                Cover
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 truncate text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                            {m.lyricsShort}: {pickI18n(s.lyricist, lang)} · {m.musicShort}: {pickI18n(s.composer, lang)}
                          </div>
                        </div>
                      </div>

                      {s.previewAudioUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSong(s);
                            player.play(rowPlayId, s.previewAudioUrl);
                          }}
                          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border"
                          style={{
                            borderColor: 'var(--uika-accent)',
                            backgroundColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-surface)',
                            color: isPlaying ? '#0c0914' : 'var(--uika-accent-strong)',
                          }}
                          aria-label="Play song clip"
                        >
                          {isPlaying ? <IconStop size={13} /> : <IconVolume size={15} />}
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCHECTER Signature 7-String Guitars (Authoritative Single Source) */}
      {normalizedTab === 'gear' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {GUITAR_SPECS.map((g) => (
            <article key={g.id} className="ornate-card flex flex-col justify-between overflow-hidden p-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: 'var(--uika-border-subtle)' }}>
                  <span className="uika-font-en text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--uika-accent)' }}>
                    {g.seriesTag}
                  </span>
                  <span className="font-mono text-sm font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                    {g.price}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold tracking-wide" style={{ color: 'var(--uika-text)' }}>
                  {g.model}
                </h3>

                <div className="guitar-photo-stage my-4 p-3">
                  <SafeImage
                    src={g.img}
                    fallbackSrc={g.fallbackImg}
                    onLoad={(e) => {
                      const el = e.currentTarget;
                      if (el.naturalHeight > el.naturalWidth * 1.15) {
                        el.classList.add('is-vertical-guitar');
                      }
                    }}
                    alt={g.model}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <p className="text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                  {pickI18n(g.desc, lang)}
                </p>

                <dl className="mt-4 space-y-2 text-xs">
                  {g.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="flex flex-col justify-between gap-1 rounded border px-3 py-2 sm:flex-row"
                      style={{ borderColor: 'var(--uika-border)' }}
                    >
                      <dt className="font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                        {sp.label}
                      </dt>
                      <dd className="font-medium sm:text-right" style={{ color: 'var(--uika-text)' }}>
                        {sp.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'var(--uika-border)' }}>
                <span style={{ color: 'var(--uika-text-muted)' }}>{pickI18n(g.footnote, lang)}</span>
                <a
                  href={g.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold"
                  style={{ color: 'var(--uika-accent-strong)' }}
                >
                  SCHECTER
                  <IconExternal size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

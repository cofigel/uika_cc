import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { moenotesMusic, pickI18n, type SongEntry } from '../data/moenotes';
import { DISCOGRAPHY_RELEASES, GUITAR_SPECS, LYRIC_MOTIFS } from '../data/extra';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { PageHeader } from '../components/shared/PageHeader';
import { IconArrowRight, IconExternal, IconSearch, IconStop, IconVolume } from '../components/shared/Icons';

type MusicTab = 'discography' | 'lyrics_tracks' | 'gear';
type TypeFilter = 'all' | 'original' | 'cover';

export const MusicPage: React.FC = () => {
  const { lang } = useApp();
  const player = useVoicePlayer();
  const [tab, setTab] = useState<MusicTab>('discography');
  const [unitFilter, setUnitFilter] = useState<'all' | 'Ave Mujica' | 'sumimi'>('all');
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [selectedSong, setSelectedSong] = useState<SongEntry | null>(moenotesMusic[0] ?? null);

  const filteredDiscs = useMemo(
    () => (unitFilter === 'all' ? DISCOGRAPHY_RELEASES : DISCOGRAPHY_RELEASES.filter((d) => d.unit === unitFilter)),
    [unitFilter]
  );

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return moenotesMusic.filter((s) => {
      if (typeFilter !== 'all' && s.musicType !== typeFilter) return false;
      if (!q) return true;
      return [
        s.title['zh-CN'],
        s.title['zh-TW'],
        s.title.ja,
        s.title.en,
        s.lyricist.ja,
        s.composer.ja,
        s.arranger.ja,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, typeFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        roman="HALL II // DISCOGRAPHY · SUMIMI · LYRIC AESTHETICS & GEAR"
        enTitle="DISCOGRAPHY"
        title={
          lang === 'ja'
            ? '音楽・ディスコグラフィ・作詞世界・使用機材'
            : lang === 'en'
            ? 'Discography, sumimi, Lyric Aesthetics & Signature Guitars'
            : '音乐 · 唱片全集、词作美学与七弦签名琴'
        }
        subtitle={
          lang === 'ja'
            ? `Ave Mujica ＆ sumimi のフィジカル盤${DISCOGRAPHY_RELEASES.length}作、初華が紡ぐ4つの作詞モチーフ、全${moenotesMusic.length}曲の原曲試聴、およびSCHECTER 7弦シグネチャーモデル`
            : lang === 'en'
            ? `${DISCOGRAPHY_RELEASES.length} physical releases across Ave Mujica & sumimi, Uika's 4 lyric motifs, ${moenotesMusic.length} playable tracks, and SCHECTER 7-string signature guitars`
            : `涵盖 Ave Mujica 与偶像组合 sumimi 共 ${DISCOGRAPHY_RELEASES.length} 部代表影音盘、初华笔下四大词作意象、全 ${moenotesMusic.length} 首曲目原声试听，以及 SCHECTER 七弦签名琴参数`
        }
        tabs={[
          {
            id: 'discography',
            label:
              lang === 'ja'
                ? `CD・BDディスコグラフィ (${DISCOGRAPHY_RELEASES.length})`
                : lang === 'en'
                ? `Discography & sumimi (${DISCOGRAPHY_RELEASES.length})`
                : `实体唱片与 sumimi (${DISCOGRAPHY_RELEASES.length})`,
          },
          {
            id: 'lyrics_tracks',
            label:
              lang === 'ja'
                ? `作詞モチーフ＆楽曲試聴 (${moenotesMusic.length})`
                : lang === 'en'
                ? `Lyric Motifs & Tracks (${moenotesMusic.length})`
                : `词作意象与曲库试听 (${moenotesMusic.length})`,
          },
          {
            id: 'gear',
            label:
              lang === 'ja' ? '使用機材 (SCHECTER 7弦)' : lang === 'en' ? 'Signature 7-String Gear' : '七弦签名吉他 (SCHECTER)',
          },
        ]}
        activeTab={tab}
        onTabChange={(id) => {
          player.stop();
          setTab(id as MusicTab);
        }}
      />

      {tab === 'discography' && (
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
              {u === 'all' ? (lang === 'ja' ? 'すべて' : lang === 'en' ? 'All Units' : '全部组合') : u}
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: Physical Discography (Ave Mujica + sumimi) */}
      {tab === 'discography' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredDiscs.map((disc) => (
            <article
              key={disc.id}
              className="ornate-card flex flex-col justify-between overflow-hidden p-5 sm:p-6"
              style={{ borderColor: disc.unit === 'sumimi' ? 'var(--uika-accent)' : undefined }}
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                <div
                  className="flex aspect-square h-36 w-36 shrink-0 items-center justify-center overflow-hidden border p-1.5"
                  style={{ borderColor: 'var(--uika-border)', background: 'var(--uika-stage-bg)' }}
                >
                  <img
                    src={disc.coverUrl}
                    alt={disc.title}
                    className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                    loading="lazy"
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

              <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'var(--uika-border)' }}>
                <span className="font-mono" style={{ color: 'var(--uika-text-muted)' }}>
                  {disc.catalogNo}
                </span>
                <a
                  href={disc.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold"
                  style={{ color: 'var(--uika-accent-strong)' }}
                >
                  {lang === 'ja' ? '公式情報' : lang === 'en' ? 'Official Info' : '官方详情'}
                  <IconExternal size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: Uika's Lyric Aesthetics & Clean 26-Song Listening Room */}
      {tab === 'lyrics_tracks' && (
        <div className="space-y-6">
          {/* 4 Core Lyric Motifs (Balanced 2x2 Editorial Grid) */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {LYRIC_MOTIFS.map((m) => (
              <div key={m.id} className="ornate-card flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--uika-accent)' }}>
                      {m.subtitle}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--uika-accent-strong)' }}>
                      {m.symbol}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(m.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(m.desc, lang)}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1 border-t pt-2.5" style={{ borderColor: 'var(--uika-border)' }}>
                  {m.representativeTracks.map((tr) => (
                    <button
                      key={tr}
                      type="button"
                      onClick={() => {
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
            ))}
          </section>

          {/* Clean Song Jukebox & Credits (No rhythm-game chart clutter) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(
                [
                  ['all', lang === 'ja' ? '全曲' : lang === 'en' ? 'All Tracks' : '全部曲目'],
                  ['original', lang === 'ja' ? 'オリジナル楽曲' : lang === 'en' ? 'Originals' : 'Ave Mujica 原创曲'],
                  ['cover', lang === 'ja' ? 'カバー歌唱曲' : lang === 'en' ? 'Covers' : 'Doloris 翻唱曲'],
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

            <div className="flex items-center gap-3">
              <Link
                to="/game?section=charts"
                className="inline-flex items-center gap-1 text-xs font-semibold"
                style={{ color: 'var(--uika-accent-strong)' }}
              >
                {lang === 'ja' ? '譜面定数・イントロクイズへ' : lang === 'en' ? 'Rhythm Charts & Song Quiz' : '音游谱面定数与猜歌挑战'}
                <IconArrowRight size={12} />
              </Link>
              <div
                className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
                style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-surface)' }}
              >
                <IconSearch size={14} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'ja' ? '曲名・作詞作曲で検索...' : lang === 'en' ? 'Search track or writer...' : '搜索曲名或词曲作者...'}
                  className="w-44 bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
                  style={{ color: 'var(--uika-text)' }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {selectedSong && (
              <div className="uika-surface h-fit space-y-4 p-5 lg:sticky lg:top-20 lg:col-span-4">
                <div className="relative overflow-hidden rounded-xl border" style={{ borderColor: 'var(--uika-border)' }}>
                  <img
                    src={selectedSong.jacketUrl}
                    alt={pickI18n(selectedSong.title, lang)}
                    className="aspect-square w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded bg-black/75 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                    {selectedSong.musicType === 'cover' ? 'Vocal Cover' : 'Ave Mujica Original'}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(selectedSong.title, lang)}
                  </h2>
                  {lang !== 'ja' && selectedSong.title.ja !== pickI18n(selectedSong.title, lang) && (
                    <p className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                      {selectedSong.title.ja}
                    </p>
                  )}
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
                      {lang === 'ja' ? 'サビ試聴' : lang === 'en' ? 'Chorus Clip' : '副歌试听'}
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
                      {lang === 'ja' ? 'フル音源再生' : lang === 'en' ? 'Play Track' : '播放音源'}
                    </button>
                  )}
                </div>

                <dl className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{lang === 'ja' ? '作詞' : lang === 'en' ? 'Lyrics' : '作词'}</dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.lyricist, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>{lang === 'ja' ? '作曲' : lang === 'en' ? 'Music' : '作曲'}</dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.composer, lang)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: 'var(--uika-text-muted)' }}>
                      {lang === 'ja' ? '編曲' : lang === 'en' ? 'Arrangement' : '编曲'}
                    </dt>
                    <dd className="text-right font-medium" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(selectedSong.arranger, lang)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {filteredSongs.map((s) => {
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
                      <img src={s.jacketUrl} alt="" className="h-14 w-14 shrink-0 rounded-lg object-cover" loading="lazy" />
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
                          {lang === 'ja' ? '作詞' : '词'}: {pickI18n(s.lyricist, lang)} · {lang === 'ja' ? '曲' : '曲'}: {pickI18n(s.composer, lang)}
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
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCHECTER Signature 7-String Guitars */}
      {tab === 'gear' && (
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
                  <img
                    src={g.img}
                    onLoad={(e) => {
                      const el = e.currentTarget;
                      if (el.naturalHeight > el.naturalWidth * 1.15) {
                        el.classList.add('is-vertical-guitar');
                      }
                    }}
                    onError={(e) => {
                      e.currentTarget.src = g.fallbackImg;
                    }}
                    alt={g.model}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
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

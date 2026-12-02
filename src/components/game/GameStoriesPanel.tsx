import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { moenotesExtras, moenotesProfile, pickI18n } from '../../data/moenotes';
import { useVoicePlayer } from '../../hooks/useVoicePlayer';
import { loadStoryScript, type LoadedStoryScript } from '../../utils/storyReader';
import { Modal } from '../shared/Modal';
import { IconArrowLeft, IconArrowRight, IconBook, IconStop, IconVolume } from '../shared/Icons';

type StoryTab = 'chapters' | 'friendship' | 'other';

interface ActiveStoryTarget {
  advId: number;
  scriptName: string;
  scriptRegion: string;
  title: string;
  subtitle: string;
  coverUrl?: string;
}

export const GameStoriesPanel: React.FC = () => {
  const { lang } = useApp();
  const player = useVoicePlayer();
  const [tab, setTab] = useState<StoryTab>('chapters');
  const [activeChapterId, setActiveChapterId] = useState<number>(moenotesExtras.storyChapters[0]?.id ?? 2);
  const [otherFilter, setOtherFilter] = useState<'all' | 'spot' | 'live_result'>('all');

  const [readingTarget, setReadingTarget] = useState<ActiveStoryTarget | null>(null);
  const [loadedScript, setLoadedScript] = useState<LoadedStoryScript | null>(null);
  const [scriptLoading, setScriptLoading] = useState(false);
  const [scriptError, setScriptError] = useState<string | null>(null);
  const [readerMode, setReaderMode] = useState<'log' | 'vn'>('log');
  const [vnIndex, setVnIndex] = useState(0);

  const activeChapter = moenotesExtras.storyChapters.find((c) => c.id === activeChapterId) || moenotesExtras.storyChapters[0];

  const filteredOtherStories = useMemo(
    () => (otherFilter === 'all' ? moenotesExtras.otherStories : moenotesExtras.otherStories.filter((s) => s.kind === otherFilter)),
    [otherFilter]
  );

  useEffect(() => {
    if (!readingTarget) return;
    let cancelled = false;
    setScriptLoading(true);
    setScriptError(null);
    setLoadedScript(null);
    setVnIndex(0);

    loadStoryScript(readingTarget.scriptName, readingTarget.scriptRegion)
      .then((res) => {
        if (!cancelled) {
          setLoadedScript(res);
          setScriptLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setScriptError(err instanceof Error ? err.message : 'Failed to load story script');
          setScriptLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [readingTarget]);

  const vnDialogues = useMemo(() => {
    if (!loadedScript) return [];
    let currentBg = readingTarget?.coverUrl || moenotesProfile.band.images.stageBackground;
    let currentStill = '';
    const steps: {
      index: number;
      kind: 'dialogue' | 'telop' | 'chat';
      speaker: string;
      text: string;
      jaText: string;
      voiceUrl?: string;
      sceneUrl: string;
    }[] = [];

    for (const item of loadedScript.items) {
      if (item.kind === 'background' && item.imageUrl) {
        currentBg = item.imageUrl;
        currentStill = '';
      } else if (item.kind === 'still' && item.imageUrl) {
        currentStill = item.imageUrl;
      } else if (item.kind === 'dialogue' || item.kind === 'telop' || item.kind === 'chat') {
        steps.push({
          index: item.index,
          kind: item.kind,
          speaker: pickI18n(item.speaker, lang),
          text: pickI18n(item.text, lang),
          jaText: item.text.ja,
          voiceUrl: item.voiceUrl,
          sceneUrl: currentStill || currentBg,
        });
      }
    }
    return steps;
  }, [loadedScript, lang, readingTarget]);

  const currentVnStep = vnDialogues[vnIndex] || null;

  return (
    <div className="space-y-5">
      <div className="uika-surface flex flex-wrap gap-2 p-3.5">
        {(
          [
            [
              'chapters',
              lang === 'ja'
                ? `本編・イベント章 (${moenotesExtras.storyChapters.length}章 / ${moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0)}話)`
                : lang === 'en'
                ? `Main & Event (${moenotesExtras.storyChapters.length} Ch / ${moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0)} Eps)`
                : `主线与活动章节 (${moenotesExtras.storyChapters.length} 章 · ${moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0)} 话)`,
            ],
            [
              'friendship',
              lang === 'ja'
                ? `初華の絆ストーリー (${moenotesExtras.friendshipEpisodes.length}話)`
                : lang === 'en'
                ? `Bond Stories (${moenotesExtras.friendshipEpisodes.length})`
                : `初华羁绊剧情 (${moenotesExtras.friendshipEpisodes.length} 话)`,
            ],
            [
              'other',
              lang === 'ja'
                ? `エリア・ライブ後会話 (${moenotesExtras.otherStories.length})`
                : lang === 'en'
                ? `Area & Live Talks (${moenotesExtras.otherStories.length})`
                : `街角区域与演出对话 (${moenotesExtras.otherStories.length})`,
            ],
          ] as [StoryTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors"
            style={{
              borderColor: tab === key ? 'var(--uika-accent)' : 'var(--uika-border)',
              backgroundColor: tab === key ? 'var(--uika-accent-soft)' : 'transparent',
              color: tab === key ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main & Event Story Chapters */}
      {tab === 'chapters' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {moenotesExtras.storyChapters.map((ch) => {
              const active = ch.id === activeChapter?.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapterId(ch.id)}
                  className="uika-surface group cursor-pointer overflow-hidden text-left transition-colors"
                  style={{
                    borderColor: active ? 'var(--uika-accent)' : undefined,
                    backgroundColor: active ? 'var(--uika-accent-soft)' : undefined,
                  }}
                >
                  {(ch.bannerUrl || ch.imageUrl) && (
                    <div className="aspect-[16/7] w-full overflow-hidden bg-black/25">
                      <img
                        src={ch.bannerUrl || ch.imageUrl}
                        alt={pickI18n(ch.name, lang)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase" style={{ color: 'var(--uika-accent-strong)' }}>
                        {ch.category === 'event' ? 'Event Story' : 'Main Story'} · Chapter #{ch.id}
                      </span>
                      <span className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        {ch.episodes.length} {lang === 'ja' ? '話' : lang === 'en' ? 'eps' : '话'} · {ch.startAt.split(' ')[0]}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(ch.name, lang)}
                    </h3>
                    {pickI18n(ch.description, lang) && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                        {pickI18n(ch.description, lang)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {activeChapter && (
            <div className="uika-surface p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                  {pickI18n(activeChapter.name, lang)} · {activeChapter.episodes.length}{' '}
                  {lang === 'ja' ? '話（クリックで台本・音声再生）' : lang === 'en' ? 'Episodes (Click to read & listen)' : '话目录（点击阅读有声剧本）'}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activeChapter.episodes.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() =>
                      ep.scriptName &&
                      setReadingTarget({
                        advId: ep.advId,
                        scriptName: ep.scriptName,
                        scriptRegion: ep.scriptRegion,
                        title: `EP ${String(ep.number).padStart(2, '0')} · ${pickI18n(ep.title, lang)}`,
                        subtitle: pickI18n(activeChapter.name, lang),
                        coverUrl: ep.imageUrl || ep.bannerUrl || activeChapter.bannerUrl,
                      })
                    }
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-colors hover:border-[var(--uika-accent)]"
                    style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                  >
                    {(ep.imageUrl || ep.bannerUrl) && (
                      <div className="relative aspect-video w-full overflow-hidden bg-black/25">
                        <img
                          src={ep.imageUrl || ep.bannerUrl}
                          alt={pickI18n(ep.title, lang)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute left-2 top-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-200">
                          EP {String(ep.number).padStart(2, '0')}
                        </span>
                        {(ep.isAnother || ep.isExtra) && (
                          <span className="absolute right-2 top-2 rounded bg-purple-900/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                            {ep.isAnother ? 'Another' : 'Extra'}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <div>
                        <div className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                          {pickI18n(ep.title, lang) || `Episode ${ep.number}`}
                        </div>
                        {pickI18n(ep.description, lang) && (
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                            {pickI18n(ep.description, lang)}
                          </p>
                        )}
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px]" style={{ color: 'var(--uika-accent-strong)' }}>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <IconBook size={12} />
                          {lang === 'ja' ? '台本・ボイスを開く' : lang === 'en' ? 'Read Voiced Script' : '阅读有声剧本'}
                        </span>
                        <span className="font-mono" style={{ color: 'var(--uika-text-muted)' }}>
                          ADV #{ep.advId}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Friendship Episodes */}
      {tab === 'friendship' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moenotesExtras.friendshipEpisodes.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() =>
                ep.scriptName &&
                setReadingTarget({
                  advId: ep.advId,
                  scriptName: ep.scriptName,
                  scriptRegion: ep.scriptRegion,
                  title: ep.title
                    ? pickI18n(ep.title, lang)
                    : `${pickI18n(ep.partner.shortName, lang)} · Ep.${ep.episodeNumber}`,
                  subtitle: `${pickI18n(ep.partner.name, lang)} · Lv.${ep.unlockLevel}`,
                  coverUrl: ep.bannerUrl,
                })
              }
              className="uika-surface group flex cursor-pointer flex-col overflow-hidden text-left transition-colors hover:border-[var(--uika-accent)]"
            >
              {ep.bannerUrl && (
                <div className="aspect-[16/7] w-full overflow-hidden bg-black/20">
                  <img
                    src={ep.bannerUrl}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex items-center gap-3.5 p-4">
                <img
                  src={ep.partner.faceIconUrl}
                  alt={pickI18n(ep.partner.name, lang)}
                  className="h-11 w-11 shrink-0 rounded-full border-2 object-cover"
                  style={{ borderColor: ep.partner.color }}
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                    {ep.title ? pickI18n(ep.title, lang) : pickI18n(ep.partner.name, lang)}
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--uika-accent-strong)' }}>
                    {pickI18n(ep.partner.name, lang)} · Ep.{ep.episodeNumber}
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                    {lang === 'ja'
                      ? `解放：絆ランク ${ep.unlockLevel} · クリックで再生`
                      : lang === 'en'
                      ? `Friendship Lv.${ep.unlockLevel} · Click to read`
                      : `解锁等级 ${ep.unlockLevel} · 点击阅读有声对话`}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Area Spot Tap Talks & After-Live Dialogues */}
      {tab === 'other' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', lang === 'ja' ? `すべて (${moenotesExtras.otherStories.length})` : lang === 'en' ? `All (${moenotesExtras.otherStories.length})` : `全部短篇对话 (${moenotesExtras.otherStories.length})`],
                [
                  'spot',
                  lang === 'ja'
                    ? `エリア会話 (${moenotesExtras.otherStories.filter((s) => s.kind === 'spot').length})`
                    : lang === 'en'
                    ? `Area Spot Talks (${moenotesExtras.otherStories.filter((s) => s.kind === 'spot').length})`
                    : `街角区域点触对话 (${moenotesExtras.otherStories.filter((s) => s.kind === 'spot').length})`,
                ],
                [
                  'live_result',
                  lang === 'ja'
                    ? `ライブ終了後会話 (${moenotesExtras.otherStories.filter((s) => s.kind === 'live_result').length})`
                    : lang === 'en'
                    ? `After-Live Talks (${moenotesExtras.otherStories.filter((s) => s.kind === 'live_result').length})`
                    : `演出结束双人对话 (${moenotesExtras.otherStories.filter((s) => s.kind === 'live_result').length})`,
                ],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setOtherFilter(k)}
                className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                style={{
                  borderColor: otherFilter === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                  backgroundColor: otherFilter === k ? 'var(--uika-accent-soft)' : 'transparent',
                  color: otherFilter === k ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                }}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredOtherStories.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() =>
                  st.scriptName &&
                  setReadingTarget({
                    advId: st.advId,
                    scriptName: st.scriptName,
                    scriptRegion: st.scriptRegion,
                    title: pickI18n(st.title, lang),
                    subtitle: `${pickI18n(st.subLabel, lang)} · ADV #${st.advId}`,
                  })
                }
                className="uika-surface flex cursor-pointer items-center justify-between gap-3 p-4 text-left transition-colors hover:border-[var(--uika-accent)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="rounded px-2 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                    >
                      {pickI18n(st.subLabel, lang)}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--uika-text-muted)' }}>
                      #{st.advId}
                    </span>
                  </div>
                  <div className="mt-1.5 truncate text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(st.title, lang)}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    {st.characters.map((ch) => (
                      <img
                        key={ch.id}
                        src={ch.faceIconUrl}
                        alt={pickI18n(ch.shortName, lang)}
                        className="h-6 w-6 rounded-full border object-cover"
                        style={{ borderColor: ch.color }}
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
                <IconArrowRight size={15} className="shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live Voiced Story Reader & VN Stage Modal */}
      <Modal
        open={Boolean(readingTarget)}
        onClose={() => {
          player.stop();
          setReadingTarget(null);
        }}
        title={readingTarget ? readingTarget.title : ''}
        maxWidthClass="max-w-4xl"
      >
        {readingTarget && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--uika-border)' }}>
              <div className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                {readingTarget.subtitle} · <code className="font-mono">{readingTarget.scriptName}</code>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {loadedScript?.bgmUrl && (
                  <button
                    type="button"
                    onClick={() => player.play(`story-bgm-${readingTarget.advId}`, loadedScript.bgmUrl)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: player.playingId === `story-bgm-${readingTarget.advId}` ? 'var(--uika-accent)' : 'var(--uika-border)',
                      color: 'var(--uika-accent-strong)',
                    }}
                  >
                    {player.playingId === `story-bgm-${readingTarget.advId}` ? <IconStop size={11} /> : <IconVolume size={12} />}
                    BGM
                  </button>
                )}

                {(
                  [
                    ['log', lang === 'ja' ? '全文ログ表示' : lang === 'en' ? 'Full Script Log' : '全剧本台词模式'],
                    ['vn', lang === 'ja' ? '劇場ノベル表示' : lang === 'en' ? 'VN Stage Mode' : '剧场背景演出模式'],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setReaderMode(m)}
                    className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: readerMode === m ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: readerMode === m ? 'var(--uika-accent)' : 'var(--uika-surface)',
                      color: readerMode === m ? '#0c0914' : 'var(--uika-text)',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {scriptLoading && (
              <div className="py-12 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
                {lang === 'ja'
                  ? 'Our Notes 公式スクリプト・音声データを読み込み中...'
                  : lang === 'en'
                  ? 'Loading official Our Notes script, stage backgrounds & voice cues...'
                  : '正在从 Our Notes 资源库实时加载官方剧本、舞台场景与原声语音...'}
              </div>
            )}

            {scriptError && (
              <div className="rounded-lg border p-6 text-center text-xs text-rose-400" style={{ borderColor: 'var(--uika-border)' }}>
                {scriptError}
              </div>
            )}

            {loadedScript && readerMode === 'log' && (
              <div className="max-h-[64vh] space-y-2.5 overflow-y-auto pr-1">
                {loadedScript.items.map((item) => {
                  if (item.kind === 'background' || item.kind === 'still') {
                    return (
                      <div key={item.index} className="my-3 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--uika-border)' }}>
                        <img
                          src={item.imageUrl}
                          alt=""
                          className="max-h-64 w-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    );
                  }
                  if (item.kind === 'telop') {
                    return (
                      <div
                        key={item.index}
                        className="my-2 rounded-lg border py-2 text-center text-xs font-semibold tracking-wide"
                        style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)', color: 'var(--uika-accent-strong)' }}
                      >
                        — {pickI18n(item.text, lang)} —
                      </div>
                    );
                  }
                  const vId = `story-line-${readingTarget.advId}-${item.index}`;
                  const isPlaying = player.playingId === vId;
                  const spk = pickI18n(item.speaker, lang);
                  return (
                    <div
                      key={item.index}
                      className="flex items-start justify-between gap-3 rounded-lg border p-3"
                      style={{
                        borderColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor: isPlaying ? 'var(--uika-accent-soft)' : 'var(--uika-surface)',
                      }}
                    >
                      <div className="min-w-0 flex-1">
                        {spk && (
                          <div className="text-xs font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                            {spk}
                            {item.kind === 'chat' ? ' [Chat]' : ''}
                          </div>
                        )}
                        <p className="mt-0.5 whitespace-pre-line text-sm leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                          {pickI18n(item.text, lang)}
                        </p>
                        {lang !== 'ja' && item.text.ja && item.text.ja !== pickI18n(item.text, lang) && (
                          <p className="mt-1 whitespace-pre-line text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                            {item.text.ja}
                          </p>
                        )}
                      </div>
                      {item.voiceUrl && (
                        <button
                          type="button"
                          onClick={() => player.play(vId, item.voiceUrl!)}
                          className="mt-0.5 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border"
                          style={{
                            borderColor: 'var(--uika-accent)',
                            backgroundColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-accent-soft)',
                            color: isPlaying ? '#0c0914' : 'var(--uika-accent-strong)',
                          }}
                          aria-label="Play voice line"
                        >
                          {isPlaying ? <IconStop size={12} /> : <IconVolume size={14} />}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {loadedScript && readerMode === 'vn' && currentVnStep && (
              <div className="space-y-3">
                <div
                  className="relative flex aspect-video w-full flex-col justify-end overflow-hidden rounded-xl border bg-black"
                  style={{ borderColor: 'var(--uika-border)' }}
                >
                  {currentVnStep.sceneUrl && (
                    <img src={currentVnStep.sceneUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-85" />
                  )}
                  <div className="relative z-10 m-3 rounded-xl border border-white/20 bg-black/80 p-4 text-white backdrop-blur-md sm:m-5 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wide text-amber-300">
                        {currentVnStep.kind === 'telop' ? 'SCENE' : currentVnStep.speaker || '—'}
                      </span>
                      <span className="font-mono text-[11px] text-white/60">
                        {vnIndex + 1} / {vnDialogues.length}
                      </span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed sm:text-base">{currentVnStep.text}</p>
                    {lang !== 'ja' && currentVnStep.jaText && currentVnStep.jaText !== currentVnStep.text && (
                      <p className="mt-1 text-xs text-white/65">{currentVnStep.jaText}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={vnIndex === 0}
                    onClick={() => setVnIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
                    style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text)' }}
                  >
                    <IconArrowLeft size={13} />
                    {lang === 'ja' ? '前の台詞' : lang === 'en' ? 'Previous' : '上一句'}
                  </button>

                  {currentVnStep.voiceUrl && (
                    <button
                      type="button"
                      onClick={() => player.play(`vn-voice-${currentVnStep.index}`, currentVnStep.voiceUrl!)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                      style={{ backgroundColor: 'var(--uika-accent)', color: '#0c0914' }}
                    >
                      {player.playingId === `vn-voice-${currentVnStep.index}` ? <IconStop size={13} /> : <IconVolume size={14} />}
                      {lang === 'ja' ? 'ボイス再生' : lang === 'en' ? 'Play Voice' : '播放本句语音'}
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={vnIndex >= vnDialogues.length - 1}
                    onClick={() => setVnIndex((i) => Math.min(vnDialogues.length - 1, i + 1))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
                    style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text)' }}
                  >
                    {lang === 'ja' ? '次の台詞' : lang === 'en' ? 'Next' : '下一句'}
                    <IconArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

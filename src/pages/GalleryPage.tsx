import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  moenotesCards,
  moenotesExtras,
  moenotesProfile,
  moenotesVoices,
  pickI18n,
  type BackgroundEntry,
  type VoiceEntry,
} from '../data/moenotes';
import { useVoicePlayer } from '../hooks/useVoicePlayer';
import { PageHeader } from '../components/shared/PageHeader';
import { Modal } from '../components/shared/Modal';
import { IconSearch, IconStop, IconVolume } from '../components/shared/Icons';

type GalleryTab = 'artworks' | 'diaries' | 'voices' | 'stamps_scenes';
type VoiceFilter = 'all' | VoiceEntry['category'];

const VOICE_CATEGORIES: { id: VoiceFilter; label: { 'zh-CN': string; 'zh-TW': string; ja: string; en: string } }[] = [
  { id: 'all', label: { 'zh-CN': '全部台词', 'zh-TW': '全部台詞', ja: 'すべて', en: 'All Lines' } },
  { id: 'home_talk', label: { 'zh-CN': '日常问候与生日', 'zh-TW': '日常問候與生日', ja: '日常・季節・誕生日', en: 'Daily & Birthday' } },
  { id: 'live_pair', label: { 'zh-CN': '成员双人对话', 'zh-TW': '成員雙人對話', ja: 'メンバー掛け合い', en: 'Member Dialogues' } },
  { id: 'gacha', label: { 'zh-CN': '印象独白', 'zh-TW': '印象獨白', ja: '印象モノローグ', en: 'Key Monologues' } },
  { id: 'live_start', label: { 'zh-CN': '登台开场', 'zh-TW': '登台開場', ja: 'ステージ開幕', en: 'Stage Entrance' } },
  { id: 'gekisou', label: { 'zh-CN': '高潮呼喊', 'zh-TW': '高潮呼喊', ja: 'クライマックス', en: 'Stage Climax' } },
  { id: 'live_skill', label: { 'zh-CN': '舞台演出句', 'zh-TW': '舞台演出句', ja: 'ステージボイス', en: 'Stage Call' } },
  { id: 'live_combo', label: { 'zh-CN': '现场应答', 'zh-TW': '現場應答', ja: 'コール応答', en: 'Live Call' } },
  { id: 'system', label: { 'zh-CN': '角色成长语', 'zh-TW': '角色成長語', ja: '成長・挨拶', en: 'Character Lines' } },
];

interface CleanArtwork {
  id: string;
  kind: 'Member Art' | 'Memory Snap';
  title: string;
  sub: string;
  fullUrl: string;
  cutoutUrl?: string;
  bgUrl?: string;
  voiceText?: string;
  voiceUrl?: string;
}

export const GalleryPage: React.FC = () => {
  const { lang } = useApp();
  const player = useVoicePlayer();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as GalleryTab) || 'artworks';
  const [tab, setTab] = useState<GalleryTab>(
    ['artworks', 'diaries', 'voices', 'stamps_scenes'].includes(initialTab) ? initialTab : 'artworks'
  );

  // Standing outfit stage state
  const stageSprites = useMemo(() => {
    const list: { id: string; label: string; url: string }[] = [
      {
        id: 'uika-casual',
        label: lang === 'ja' ? '三角初華 · 私服' : lang === 'en' ? 'Uika Misumi · Casual' : '三角初华 · 日常私服',
        url: moenotesProfile.images.casualSprite,
      },
      {
        id: 'uika-stage',
        label: lang === 'ja' ? 'ドロリス · ステージ衣装' : lang === 'en' ? 'Doloris · Stage Outfit' : 'Doloris · 舞台演出服',
        url: moenotesProfile.images.sprite,
      },
    ];
    for (const c of moenotesCards.memberCards) {
      if (c.images.character) {
        list.push({
          id: `cut-${c.id}`,
          label: pickI18n(c.subtitle, lang),
          url: c.images.character,
        });
      }
    }
    return list;
  }, [lang]);

  const [activeSpriteId, setActiveSpriteId] = useState<string>('uika-casual');
  const [stageBgUrl, setStageBgUrl] = useState<string>(moenotesProfile.band.images.roomBackground);

  // Stat-free pure illustration gallery
  const artworks = useMemo<CleanArtwork[]>(() => {
    const list: CleanArtwork[] = [];
    for (const c of moenotesCards.memberCards) {
      list.push({
        id: `m-${c.id}`,
        kind: 'Member Art',
        title: pickI18n(c.subtitle, lang),
        sub: pickI18n(c.name, lang),
        fullUrl: c.images.full,
        cutoutUrl: c.images.character,
        bgUrl: c.images.background,
        voiceText: c.gachaVoice ? pickI18n(c.gachaVoice.text, lang) : undefined,
        voiceUrl: c.gachaVoice?.audioUrl,
      });
    }
    for (const s of moenotesCards.supportCards) {
      list.push({
        id: `s-${s.id}`,
        kind: 'Memory Snap',
        title: pickI18n(s.subtitle, lang),
        sub: pickI18n(s.name, lang),
        fullUrl: s.images.full,
      });
    }
    return list;
  }, [lang]);

  const [selectedArt, setSelectedArt] = useState<CleanArtwork | null>(null);
  const [artLayer, setArtLayer] = useState<'full' | 'cutout' | 'bg'>('full');

  // Voices state
  const [voiceCat, setVoiceCat] = useState<VoiceFilter>('all');
  const [voiceQuery, setVoiceQuery] = useState('');
  const [selectedBg, setSelectedBg] = useState<BackgroundEntry | null>(null);

  const diaryCards = useMemo(() => moenotesCards.bandSupportCards.filter((c) => c.diary), []);

  const filteredVoices = useMemo(() => {
    const q = voiceQuery.trim().toLowerCase();
    return moenotesVoices.filter((v) => {
      if (voiceCat !== 'all' && v.category !== voiceCat) return false;
      if (!q) return true;
      return [
        v.text['zh-CN'],
        v.text['zh-TW'],
        v.text.ja,
        v.text.en,
        v.subLabel['zh-CN'],
        v.partner?.text['zh-CN'] || '',
        v.partner?.name['zh-CN'] || '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [voiceCat, voiceQuery]);

  const activeSprite = stageSprites.find((s) => s.id === activeSpriteId) || stageSprites[0]!;

  const switchTab = (next: GalleryTab) => {
    setTab(next);
    setSearchParams(next === 'artworks' ? {} : { tab: next });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        roman="HALL III // VISUAL GALLERY · POETIC SNAP DIARIES & VOICE ROOM"
        enTitle="GALLERY"
        title={
          lang === 'ja'
            ? '画廊・ビジュアル原画・詩篇手記・ボイス室'
            : lang === 'en'
            ? 'Visual Gallery, Poetic Snap Diaries & Voice Room'
            : '画廊 · 视觉原画、留影诗篇手记与原声语音室'
        }
        subtitle={
          lang === 'ja'
            ? `ゲーム数値を排した純粋なイラストギャラリー（${artworks.length}点）＆衣装立ち絵、公式スナップ手記全文（${diaryCards.length}篇・BGM付）、全${moenotesVoices.length}種のボイス試聴室、1コマ漫画・スタンプ・風景画`
            : lang === 'en'
            ? `Stat-free illustration gallery (${artworks.length} artworks) & outfit stage, ${diaryCards.length} poetic diaries with BGM, ${moenotesVoices.length}-line voice listening room, comics, stamps & scenes`
            : `剥离游戏数值干扰的纯净视觉画廊（${artworks.length} 幅高清插画与全身立绘）、${diaryCards.length} 篇留影诗篇手记（附配乐）、${moenotesVoices.length} 条原声语音试听室及一格漫画贴纸场景集`
        }
        tabs={[
          {
            id: 'artworks',
            label:
              lang === 'ja'
                ? `立ち絵・イラスト原画 (${artworks.length})`
                : lang === 'en'
                ? `Outfits & Art (${artworks.length})`
                : `全身立绘与原画 (${artworks.length})`,
          },
          {
            id: 'diaries',
            label:
              lang === 'ja'
                ? `留影手記 (${diaryCards.length}篇)`
                : lang === 'en'
                ? `Snap Diaries (${diaryCards.length})`
                : `留影手记 (${diaryCards.length} 篇)`,
          },
          {
            id: 'voices',
            label:
              lang === 'ja'
                ? `ボイス試聴室 (${moenotesVoices.length})`
                : lang === 'en'
                ? `Voice Room (${moenotesVoices.length})`
                : `原声语音室 (${moenotesVoices.length})`,
          },
          {
            id: 'stamps_scenes',
            label:
              lang === 'ja'
                ? '1コマ漫画・スタンプ・風景'
                : lang === 'en'
                ? 'Comics, Stamps & Scenes'
                : '一格漫画 · 贴纸与场景',
          },
        ]}
        activeTab={tab}
        onTabChange={(id) => switchTab(id as GalleryTab)}
      />

      {/* TAB 1: Outfit Stage + Stat-Free HD Artworks */}
      {tab === 'artworks' && (
        <div className="space-y-8">
          {/* Interactive Standing Costume Stage */}
          <div className="ornate-card grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12">
            <div
              className="relative flex h-96 items-end justify-center overflow-hidden rounded-xl border p-4 lg:col-span-6"
              style={{ borderColor: 'var(--uika-border)' }}
            >
              <img src={stageBgUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              <img
                src={activeSprite.url}
                alt={activeSprite.label}
                className="relative z-10 max-h-full w-auto object-contain drop-shadow-2xl"
              />
              <span className="absolute left-3 top-3 z-20 rounded bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
                {activeSprite.label}
              </span>
            </div>

            <div className="flex flex-col justify-between space-y-4 lg:col-span-6">
              <div>
                <h3 className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                  {lang === 'ja' ? '衣装・立ち絵切替' : lang === 'en' ? 'Switch Standing Outfits' : '切换初华 / Doloris 全身立绘造型'}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {stageSprites.map((sp) => {
                    const active = sp.id === activeSprite.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setActiveSpriteId(sp.id)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg border p-2 text-left transition-colors"
                        style={{
                          borderColor: active ? 'var(--uika-accent)' : 'var(--uika-border)',
                          backgroundColor: active ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                        }}
                      >
                        <img src={sp.url} alt="" className="h-10 w-10 shrink-0 rounded object-contain object-top bg-black/15" />
                        <span className="truncate text-xs font-semibold" style={{ color: 'var(--uika-text)' }}>
                          {sp.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--uika-border)' }}>
                <span className="text-xs font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                  {lang === 'ja' ? '背景シーン:' : lang === 'en' ? 'Backdrop:' : '切换背景空间:'}
                </span>
                {[
                  [lang === 'ja' ? 'ルーム' : lang === 'en' ? 'Room' : '日常空间', moenotesProfile.band.images.roomBackground],
                  [lang === 'ja' ? 'ステージ' : lang === 'en' ? 'Stage' : '假面舞台', moenotesProfile.band.images.stageBackground],
                  [lang === 'ja' ? 'スタジオ' : lang === 'en' ? 'Studio' : '排练录音室', moenotesProfile.band.images.studioBackground],
                ].map(([lbl, url]) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setStageBgUrl(url)}
                    className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: stageBgUrl === url ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: stageBgUrl === url ? 'var(--uika-accent-soft)' : 'transparent',
                      color: stageBgUrl === url ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pure Illustration Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {artworks.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  setSelectedArt(art);
                  setArtLayer('full');
                }}
                className="uika-surface group flex cursor-pointer flex-col overflow-hidden text-left transition-colors hover:border-[var(--uika-accent)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/25">
                  <img
                    src={art.fullUrl}
                    alt={art.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                      {art.title}
                    </div>
                    <div className="truncate text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                      {art.sub}
                    </div>
                  </div>
                  <span
                    className="shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold"
                    style={{ backgroundColor: 'var(--uika-bg-subtle)', color: 'var(--uika-accent-strong)' }}
                  >
                    {art.kind}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Literary Snap Diaries Reading Room */}
      {tab === 'diaries' && (
        <div className="space-y-5">
          {diaryCards.map((card) => {
            const playId = `gallery-diary-${card.id}`;
            const isPlaying = player.playingId === playId;
            return (
              <article key={card.id} className="uika-surface overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <img
                      src={card.images.full}
                      alt={pickI18n(card.subtitle, lang)}
                      className="h-full max-h-80 w-full object-cover lg:max-h-none"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span
                            className="rounded px-2 py-0.5 text-[11px] font-semibold"
                            style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                          >
                            {pickI18n(card.name, lang)}
                          </span>
                          <h3 className="mt-1.5 text-lg font-bold" style={{ color: 'var(--uika-text)' }}>
                            {pickI18n(card.subtitle, lang)}
                          </h3>
                        </div>

                        {card.diaryAudioUrl && (
                          <button
                            type="button"
                            onClick={() => player.play(playId, card.diaryAudioUrl)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold"
                            style={{
                              borderColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                              backgroundColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-bg-subtle)',
                              color: isPlaying ? '#0c0914' : 'var(--uika-accent-strong)',
                            }}
                          >
                            {isPlaying ? <IconStop size={12} /> : <IconVolume size={13} />}
                            {lang === 'ja' ? '手記BGMを聴く' : lang === 'en' ? 'Play Diary BGM' : '播放手记配乐'}
                          </button>
                        )}
                      </div>

                      <div
                        className="mt-4 whitespace-pre-line border-l-2 pl-4 text-sm leading-7"
                        style={{
                          borderColor: 'var(--uika-accent)',
                          fontFamily: 'var(--uika-font-serif)',
                          color: 'var(--uika-text)',
                        }}
                      >
                        {pickI18n(card.diary, lang)}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 3: 75-Voice Listening Room */}
      {tab === 'voices' && (
        <div className="space-y-4">
          <div className="uika-surface flex flex-col gap-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {VOICE_CATEGORIES.map((cat) => {
                  const count =
                    cat.id === 'all'
                      ? moenotesVoices.length
                      : moenotesVoices.filter((v) => v.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setVoiceCat(cat.id)}
                      className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                      style={{
                        borderColor: voiceCat === cat.id ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor: voiceCat === cat.id ? 'var(--uika-accent-soft)' : 'transparent',
                        color: voiceCat === cat.id ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                      }}
                    >
                      {pickI18n(cat.label, lang)} ({count})
                    </button>
                  );
                })}
              </div>

              <div
                className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
                style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
              >
                <IconSearch size={14} />
                <input
                  type="search"
                  value={voiceQuery}
                  onChange={(e) => setVoiceQuery(e.target.value)}
                  placeholder={lang === 'ja' ? '台詞・会話相手で検索...' : lang === 'en' ? 'Search voice line...' : '搜索台词或对话同伴...'}
                  className="w-48 bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
                  style={{ color: 'var(--uika-text)' }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredVoices.map((v) => {
              const isPlaying = player.playingId === v.id;
              const partnerPlayId = `${v.id}-partner`;
              const isPartnerPlaying = player.playingId === partnerPlayId;

              return (
                <div
                  key={v.id}
                  className="uika-surface flex flex-col justify-between gap-3 p-4 transition-colors"
                  style={{ borderColor: isPlaying ? 'var(--uika-accent)' : undefined }}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => player.play(v.id, v.audioUrl)}
                      className="mt-0.5 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors"
                      style={{
                        borderColor: 'var(--uika-accent)',
                        backgroundColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-accent-soft)',
                        color: isPlaying ? '#0c0914' : 'var(--uika-accent-strong)',
                      }}
                      aria-label={isPlaying ? 'Stop' : 'Play'}
                    >
                      {isPlaying ? <IconStop size={14} /> : <IconVolume size={16} />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <span
                        className="inline-block rounded px-2 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                      >
                        {pickI18n(v.subLabel, lang)}
                      </span>
                      <p className="mt-2 text-sm font-medium leading-relaxed" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(v.text, lang)}
                      </p>
                      {lang !== 'ja' && v.text.ja && v.text.ja !== pickI18n(v.text, lang) && (
                        <p className="mt-1 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                          {v.text.ja}
                        </p>
                      )}
                    </div>
                  </div>

                  {v.partner && (
                    <div
                      className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2"
                      style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={v.partner.faceIconUrl}
                          alt={pickI18n(v.partner.name, lang)}
                          className="h-7 w-7 shrink-0 rounded-full object-cover"
                          loading="lazy"
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold" style={{ color: 'var(--uika-text-muted)' }}>
                            {pickI18n(v.partner.name, lang)}
                          </div>
                          <div className="truncate text-xs" style={{ color: 'var(--uika-text)' }}>
                            {pickI18n(v.partner.text, lang)}
                          </div>
                        </div>
                      </div>
                      {v.partner.audioUrl && (
                        <button
                          type="button"
                          onClick={() => player.play(partnerPlayId, v.partner!.audioUrl)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border px-2 py-1 text-[11px] font-semibold"
                          style={{
                            borderColor: isPartnerPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                            color: 'var(--uika-accent-strong)',
                          }}
                        >
                          {isPartnerPlaying ? <IconStop size={11} /> : <IconVolume size={12} />}
                          {lang === 'ja' ? '相手' : lang === 'en' ? 'Partner' : '同伴'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Comics, Stamps & Scenic Backgrounds */}
      {tab === 'stamps_scenes' && (
        <div className="space-y-6">
          {moenotesExtras.comics.length > 0 && (
            <section className="uika-surface p-5">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
                {lang === 'ja' ? '公式1コマ漫画ギャラリー' : lang === 'en' ? 'Official 1-Panel Comics' : '官方日常一格漫画'}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {moenotesExtras.comics.map((cm) => (
                  <div
                    key={cm.id}
                    className="overflow-hidden rounded-xl border"
                    style={{ borderColor: cm.includesUika ? 'var(--uika-accent)' : 'var(--uika-border)' }}
                  >
                    <img src={cm.imageUrl} alt={cm.asset} className="w-full object-contain bg-black/20" loading="lazy" />
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="uika-surface p-5">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {lang === 'ja' ? '表情スタンプコレクション' : lang === 'en' ? 'Expression Stickers' : '角色表情贴纸集'}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
              {moenotesExtras.stamps.map((st) => (
                <div
                  key={st.id}
                  className="flex flex-col items-center rounded-xl border p-3 text-center"
                  style={{
                    borderColor: st.includesUika ? 'var(--uika-accent)' : 'var(--uika-border)',
                    backgroundColor: 'var(--uika-bg-subtle)',
                  }}
                >
                  <img src={st.imageUrl} alt={pickI18n(st.name, lang)} className="h-20 w-20 object-contain" loading="lazy" />
                  <div className="mt-2 text-xs font-semibold" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(st.name, lang)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {lang === 'ja' ? '舞台・街角背景美術ギャラリー' : lang === 'en' ? 'Stage & Street Scenic Art' : '舞台与街角场景美术画廊'}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moenotesExtras.backgrounds.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => setSelectedBg(bg)}
                  className="uika-surface group cursor-pointer overflow-hidden text-left transition-colors hover:border-[var(--uika-accent)]"
                >
                  <div className="aspect-video w-full overflow-hidden bg-black/20">
                    <img
                      src={bg.imageUrl}
                      alt={pickI18n(bg.name, lang)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3">
                    <div className="text-sm font-semibold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(bg.name, lang)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Clean Artwork Lightbox Modal */}
      <Modal
        open={Boolean(selectedArt)}
        onClose={() => setSelectedArt(null)}
        title={selectedArt ? `${selectedArt.title} · ${selectedArt.sub}` : ''}
        maxWidthClass="max-w-4xl"
      >
        {selectedArt && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {(
                  [
                    ['full', lang === 'ja' ? 'フル原画' : lang === 'en' ? 'Full Illustration' : '完整原画', selectedArt.fullUrl],
                    ['cutout', lang === 'ja' ? '人物のみ' : lang === 'en' ? 'Character Cutout' : '人物透明立绘', selectedArt.cutoutUrl],
                    ['bg', lang === 'ja' ? '背景美術' : lang === 'en' ? 'Pure Background' : '纯背景美术', selectedArt.bgUrl],
                  ] as const
                )
                  .filter(([, , u]) => Boolean(u))
                  .map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setArtLayer(k)}
                      className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        borderColor: artLayer === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor: artLayer === k ? 'var(--uika-accent)' : 'var(--uika-surface)',
                        color: artLayer === k ? '#0c0914' : 'var(--uika-text)',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
              </div>

              <a
                href={
                  artLayer === 'cutout' && selectedArt.cutoutUrl
                    ? selectedArt.cutoutUrl
                    : artLayer === 'bg' && selectedArt.bgUrl
                    ? selectedArt.bgUrl
                    : selectedArt.fullUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold underline"
                style={{ color: 'var(--uika-accent-strong)' }}
              >
                {lang === 'ja' ? '原寸画像を開く' : lang === 'en' ? 'Open Full Resolution' : '新窗口查看原尺寸大图'}
              </a>
            </div>

            <div
              className="flex max-h-[62vh] items-center justify-center overflow-hidden rounded-xl border p-2"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              <img
                src={
                  artLayer === 'cutout' && selectedArt.cutoutUrl
                    ? selectedArt.cutoutUrl
                    : artLayer === 'bg' && selectedArt.bgUrl
                    ? selectedArt.bgUrl
                    : selectedArt.fullUrl
                }
                alt={selectedArt.title}
                className="max-h-[58vh] w-auto rounded-lg object-contain"
              />
            </div>

            {selectedArt.voiceText && selectedArt.voiceUrl && (
              <div
                className="flex items-center justify-between gap-3 rounded-lg border p-3.5"
                style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-accent-soft)' }}
              >
                <p className="text-sm font-medium italic" style={{ color: 'var(--uika-text)' }}>
                  “{selectedArt.voiceText}”
                </p>
                <button
                  type="button"
                  onClick={() => player.play(`art-voice-${selectedArt.id}`, selectedArt.voiceUrl!)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--uika-accent)', color: '#0c0914' }}
                >
                  {player.playingId === `art-voice-${selectedArt.id}` ? <IconStop size={13} /> : <IconVolume size={14} />}
                  {lang === 'ja' ? '再生' : lang === 'en' ? 'Play' : '试听独白'}
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(selectedBg)}
        onClose={() => setSelectedBg(null)}
        title={selectedBg ? pickI18n(selectedBg.name, lang) : ''}
        maxWidthClass="max-w-4xl"
      >
        {selectedBg && (
          <div className="space-y-3">
            <img src={selectedBg.imageUrl} alt={pickI18n(selectedBg.name, lang)} className="w-full rounded-xl" />
            <p className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
              {pickI18n(selectedBg.description, lang)}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

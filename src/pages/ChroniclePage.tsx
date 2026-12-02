import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { pickI18n } from '../data/moenotes';
import { ANIME_EPISODES, MULTIMEDIA_CHRONICLE } from '../data/extra';
import { PageHeader } from '../components/shared/PageHeader';
import { IconArrowRight } from '../components/shared/Icons';

type ChronicleTab = 'timeline' | 'anime';

export const ChroniclePage: React.FC = () => {
  const { lang } = useApp();
  const [tab, setTab] = useState<ChronicleTab>('timeline');
  const [eraFilter, setEraFilter] = useState<string>('all');

  const filteredTimeline =
    eraFilter === 'all' ? MULTIMEDIA_CHRONICLE : MULTIMEDIA_CHRONICLE.filter((m) => m.era === eraFilter);

  return (
    <div className="space-y-6">
      <PageHeader
        roman="HALL I // MULTIMEDIA CHRONICLE & ANIME ARC"
        enTitle="CHRONICLE"
        title={
          lang === 'ja'
            ? '紀事・アニメ軌跡・リアルライブ年表'
            : lang === 'en'
            ? 'Multimedia Chronicle, Anime Arc & Live Stages'
            : '纪事 · 动画轨迹与现实公演编年史'
        }
        subtitle={
          lang === 'ja'
            ? '2023年0th LIVE＆『It\'s MyGO!!!!!』初登場から、TVアニメ『Ave Mujica』全13話、2026年映画『prima aurora』＆7th LIVE「Virtus」までの歩み'
            : lang === 'en'
            ? 'From her 2023 secret debut & "It\'s MyGO!!!!!" appearances through TV Anime "Ave Mujica" Ep.1–13, theatrical film "prima aurora", and 7th LIVE "Virtus"'
            : '完整记录三角初华 / Doloris 自 2023 年首演与《It\'s MyGO!!!!!》登场，经 TV 动画《Ave Mujica》全 13 话，至 2026 剧场版《prima aurora》与 7th LIVE《Virtus》的跨媒体足迹'
        }
        tabs={[
          {
            id: 'timeline',
            label:
              lang === 'ja'
                ? `2023–2027 総合年表 (${MULTIMEDIA_CHRONICLE.length})`
                : lang === 'en'
                ? `2023–2027 Chronicle (${MULTIMEDIA_CHRONICLE.length})`
                : `2023–2027 跨媒体总年表 (${MULTIMEDIA_CHRONICLE.length})`,
          },
          {
            id: 'anime',
            label:
              lang === 'ja'
                ? `アニメ全13話・劇場版 (${ANIME_EPISODES.length})`
                : lang === 'en'
                ? `Anime & Movie Arc (${ANIME_EPISODES.length})`
                : `TV动画全13话与剧场版 (${ANIME_EPISODES.length})`,
          },
        ]}
        activeTab={tab}
        onTabChange={(id) => setTab(id as ChronicleTab)}
      />

      {tab === 'timeline' && (
        <div className="flex flex-wrap justify-end gap-1.5">
          {[
            ['all', lang === 'ja' ? '全年代' : lang === 'en' ? 'All Eras' : '全部时期'],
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
                    {lang === 'ja' ? 'この時期の公式グッズを見る' : lang === 'en' ? 'View Era Merchandise' : '查看同期官方周边'}
                    <IconArrowRight size={12} />
                  </Link>
                  <Link
                    to="/music"
                    className="inline-flex items-center gap-1 font-semibold hover:underline"
                    style={{ color: 'var(--uika-text-soft)' }}
                  >
                    {lang === 'ja' ? '関連ディスコグラフィへ' : lang === 'en' ? 'Explore Discography' : '查阅同期唱片与曲目'}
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
                        {lang === 'ja' ? '初華 重要エピソード' : lang === 'en' ? 'Uika Core Focus' : '初华核心人物回'}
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
              {lang === 'ja'
                ? 'ゲーム『Our Notes』収録のメインストーリー・絆ストーリー（全90話フルボイス台本）はゲーム収録室で閲覧できます。'
                : lang === 'en'
                ? 'Looking for the 90 voiced in-game ADV scripts? Open the Our Notes Game Annex.'
                : '如需阅读并播放《Our Notes》游戏内的 90 篇全语音剧本，可前往独立游戏资料专区。'}
            </span>
            <Link
              to="/game?section=stories"
              className="inline-flex items-center gap-1 font-semibold"
              style={{ color: 'var(--uika-accent-strong)' }}
            >
              {lang === 'ja' ? 'ゲーム内ストーリーリーダーへ' : lang === 'en' ? 'Open Voiced Script Reader' : '打开游戏有声剧本阅读器'}
              <IconArrowRight size={12} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

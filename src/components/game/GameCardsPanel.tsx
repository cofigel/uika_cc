import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  moenotesCards,
  moenotesExtras,
  pickI18n,
  type MemberCard,
  type SkillInfo,
  type SupportCard,
} from '../../data/moenotes';
import { useVoicePlayer } from '../../hooks/useVoicePlayer';
import { Modal } from '../shared/Modal';
import { IconSearch, IconStop, IconVolume } from '../shared/Icons';

type CardTab = 'member' | 'support' | 'gear' | 'degrees';
type ArtLayer = 'full' | 'character' | 'background' | 'skill';

export const GameCardsPanel: React.FC = () => {
  const { lang } = useApp();
  const player = useVoicePlayer();
  const [tab, setTab] = useState<CardTab>('member');
  const [rarityFilter, setRarityFilter] = useState<string>('ALL');
  const [scopeBand, setScopeBand] = useState<boolean>(false);
  const [degreeUikaOnly, setDegreeUikaOnly] = useState<boolean>(false);
  const [degreeQuery, setDegreeQuery] = useState<string>('');
  const [selectedMember, setSelectedMember] = useState<MemberCard | null>(null);
  const [memberLayer, setMemberLayer] = useState<ArtLayer>('full');
  const [selectedSupport, setSelectedSupport] = useState<SupportCard | null>(null);
  const [supportLayer, setSupportLayer] = useState<'full' | 'skill'>('full');

  const sourceMembers = scopeBand ? moenotesCards.bandMemberCards : moenotesCards.memberCards;
  const sourceSupports = scopeBand ? moenotesCards.bandSupportCards : moenotesCards.supportCards;

  const filteredMembers = useMemo(
    () => (rarityFilter === 'ALL' ? sourceMembers : sourceMembers.filter((c) => c.rarity === rarityFilter)),
    [sourceMembers, rarityFilter]
  );

  const filteredSupports = useMemo(
    () => (rarityFilter === 'ALL' ? sourceSupports : sourceSupports.filter((c) => c.rarity === rarityFilter)),
    [sourceSupports, rarityFilter]
  );

  const filteredDegrees = useMemo(() => {
    const q = degreeQuery.trim().toLowerCase();
    return moenotesExtras.degrees.filter((d) => {
      if (degreeUikaOnly && !d.includesUika) return false;
      if (!q) return true;
      return [d.name['zh-CN'], d.name['zh-TW'], d.name.ja, d.name.en, d.description['zh-CN'], d.description.ja]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [degreeUikaOnly, degreeQuery]);

  const renderSkillBox = (label: string, skill: SkillInfo | null) => {
    if (!skill) return null;
    return (
      <div className="rounded-lg border p-3" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-accent-strong)' }}>
            {label}
          </span>
          <span className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
            Max Lv.{skill.maxLevel}
          </span>
        </div>
        <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--uika-text)' }}>
          {pickI18n(skill.name, lang)}
        </div>
        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
          {pickI18n(skill.description, lang)}
        </p>
      </div>
    );
  };

  const activeMemberArt = useMemo(() => {
    if (!selectedMember) return '';
    if (memberLayer === 'character' && selectedMember.images.character) return selectedMember.images.character;
    if (memberLayer === 'background' && selectedMember.images.background) return selectedMember.images.background;
    if (memberLayer === 'skill' && selectedMember.images.skillSprite) return selectedMember.images.skillSprite;
    return selectedMember.images.full;
  }, [selectedMember, memberLayer]);

  return (
    <div className="space-y-5">
      {/* Sub-tabs & Filters */}
      <div className="uika-surface flex flex-wrap items-center justify-between gap-3 p-3.5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              [
                'member',
                lang === 'ja'
                  ? `メンバーカード (${sourceMembers.length})`
                  : lang === 'en'
                  ? `Member Cards (${sourceMembers.length})`
                  : `成员卡 (${sourceMembers.length})`,
              ],
              [
                'support',
                lang === 'ja'
                  ? `留影スナップ (${sourceSupports.length})`
                  : lang === 'en'
                  ? `Support Snaps (${sourceSupports.length})`
                  : `支援留影卡 (${sourceSupports.length})`,
              ],
              [
                'gear',
                lang === 'ja'
                  ? `楽器・育成素材 (${moenotesCards.bandItems.length + moenotesCards.gameItems.length})`
                  : lang === 'en'
                  ? `Band Gear & Items (${moenotesCards.bandItems.length + moenotesCards.gameItems.length})`
                  : `乐队乐器与道具 (${moenotesCards.bandItems.length + moenotesCards.gameItems.length})`,
              ],
              [
                'degrees',
                lang === 'ja'
                  ? `称号・ステッカー (${moenotesExtras.degrees.length})`
                  : lang === 'en'
                  ? `Degrees (${moenotesExtras.degrees.length})`
                  : `称号与贴纸 (${moenotesExtras.degrees.length})`,
              ],
            ] as [CardTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setTab(key);
                setRarityFilter('ALL');
              }}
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

        {(tab === 'member' || tab === 'support') && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setScopeBand((v) => !v)}
              className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors"
              style={{
                borderColor: scopeBand ? 'var(--uika-accent)' : 'var(--uika-border)',
                backgroundColor: scopeBand ? 'var(--uika-accent-soft)' : 'transparent',
                color: scopeBand ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
              }}
            >
              {scopeBand
                ? lang === 'ja'
                  ? '表示中: Ave Mujica 全員'
                  : lang === 'en'
                  ? 'Scope: All Ave Mujica'
                  : '当前：Ave Mujica 全员'
                : lang === 'ja'
                ? '表示中: 初華/ドロリスのみ'
                : lang === 'en'
                ? 'Scope: Uika / Doloris Only'
                : '当前：仅初华 / Doloris'}
            </button>

            <div className="flex flex-wrap gap-1.5">
              {(tab === 'member' ? ['ALL', 'SSR', 'SR', 'R'] : ['ALL', 'SSR', 'SR', 'R', 'EX']).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRarityFilter(r)}
                  className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors"
                  style={{
                    borderColor: rarityFilter === r ? 'var(--uika-accent)' : 'var(--uika-border)',
                    backgroundColor: rarityFilter === r ? 'var(--uika-accent-soft)' : 'transparent',
                    color: rarityFilter === r ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Member Cards Grid */}
      {tab === 'member' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((card) => {
            const voiceId = `card-gacha-${card.id}`;
            const isPlaying = player.playingId === voiceId;
            return (
              <article
                key={card.id}
                className="uika-surface flex flex-col overflow-hidden transition-colors hover:border-[var(--uika-accent)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMember(card);
                    setMemberLayer('full');
                  }}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-black/25"
                >
                  <img
                    src={card.images.full}
                    alt={pickI18n(card.subtitle, lang)}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-md bg-black/65 px-2 py-1 backdrop-blur-xs">
                    <img src={card.rarityIconUrl} alt={card.rarity} className="h-4 w-auto object-contain" />
                    <img src={card.cardType.iconUrl} alt={card.cardType.code} className="h-4 w-4 object-contain" />
                    <span className="text-[11px] font-semibold text-white">{pickI18n(card.cardType.label, lang)}</span>
                  </div>
                  <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[11px] text-white">
                    #{card.id}
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={card.character.faceIconUrl}
                          alt={pickI18n(card.name, lang)}
                          className="h-8 w-8 shrink-0 rounded-full border object-cover"
                          style={{ borderColor: card.character.color }}
                          loading="lazy"
                        />
                        <div>
                          <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--uika-text)' }}>
                            {pickI18n(card.subtitle, lang)}
                          </h3>
                          <p className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                            {pickI18n(card.name, lang)} · {card.startAt.split(' ')[0]}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="text-[10px] uppercase" style={{ color: 'var(--uika-text-muted)' }}>
                          Max Lv.{card.maxStats.maxLevel}
                        </div>
                        <div className="font-mono text-sm font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                          {card.maxStats.total.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px]">
                      <div className="rounded py-1" style={{ backgroundColor: 'var(--uika-bg-subtle)' }}>
                        <span style={{ color: 'var(--uika-text-muted)' }}>PF </span>
                        <strong style={{ color: 'var(--uika-text)' }}>{card.maxStats.pf.toLocaleString()}</strong>
                      </div>
                      <div className="rounded py-1" style={{ backgroundColor: 'var(--uika-bg-subtle)' }}>
                        <span style={{ color: 'var(--uika-text-muted)' }}>TC </span>
                        <strong style={{ color: 'var(--uika-text)' }}>{card.maxStats.tc.toLocaleString()}</strong>
                      </div>
                      <div className="rounded py-1" style={{ backgroundColor: 'var(--uika-bg-subtle)' }}>
                        <span style={{ color: 'var(--uika-text-muted)' }}>VI </span>
                        <strong style={{ color: 'var(--uika-text)' }}>{card.maxStats.vi.toLocaleString()}</strong>
                      </div>
                    </div>

                    {card.skills.live && (
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                        <strong style={{ color: 'var(--uika-text)' }}>{pickI18n(card.skills.live.name, lang)}:</strong>{' '}
                        {pickI18n(card.skills.live.description, lang)}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--uika-border)' }}>
                    {card.gachaVoice ? (
                      <button
                        type="button"
                        onClick={() => player.play(voiceId, card.gachaVoice!.audioUrl)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: isPlaying ? 'var(--uika-accent)' : 'var(--uika-border)',
                          backgroundColor: isPlaying ? 'var(--uika-accent-soft)' : 'transparent',
                          color: 'var(--uika-accent-strong)',
                        }}
                      >
                        {isPlaying ? <IconStop size={12} /> : <IconVolume size={13} />}
                        {lang === 'ja' ? 'ガチャボイス' : lang === 'en' ? 'Gacha Voice' : '抽卡语音'}
                      </button>
                    ) : (
                      <span className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        Base {card.baseStats.total.toLocaleString()}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMember(card);
                        setMemberLayer('full');
                      }}
                      className="cursor-pointer text-xs font-semibold"
                      style={{ color: 'var(--uika-accent-strong)' }}
                    >
                      {lang === 'ja' ? '素材・レイヤー詳細' : lang === 'en' ? 'Layers & Materials' : '图层与突破素材'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Support Cards Grid */}
      {tab === 'support' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredSupports.map((card) => (
            <article
              key={card.id}
              className="uika-surface flex flex-col overflow-hidden transition-colors hover:border-[var(--uika-accent)]"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedSupport(card);
                  setSupportLayer('full');
                }}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-black/25"
              >
                <img
                  src={card.images.full}
                  alt={pickI18n(card.subtitle, lang)}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-md bg-black/65 px-2 py-1 backdrop-blur-xs">
                  <img src={card.rarityIconUrl} alt={card.rarity} className="h-4 w-auto object-contain" />
                  <img src={card.cardType.iconUrl} alt={card.cardType.code} className="h-4 w-4 object-contain" />
                  <span className="text-[11px] font-semibold text-white">{pickI18n(card.cardType.label, lang)}</span>
                </div>
                {card.diary && (
                  <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                    {lang === 'ja' ? '公式手記・BGM付' : lang === 'en' ? 'Snap Diary + BGM' : '含官方留影手记'}
                  </span>
                )}
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[11px] text-white">
                  #{card.id}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(card.subtitle, lang)}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                        {pickI18n(card.name, lang)} · Max Lv.{card.maxLevel}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                      {card.baseStats.total.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    {card.characters.map((ch) => (
                      <img
                        key={ch.id}
                        src={ch.faceIconUrl}
                        alt={pickI18n(ch.name, lang)}
                        title={pickI18n(ch.name, lang)}
                        className="h-7 w-7 rounded-full border object-cover"
                        style={{ borderColor: ch.color }}
                        loading="lazy"
                      />
                    ))}
                  </div>

                  {card.skills.support1 && (
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                      <strong style={{ color: 'var(--uika-text)' }}>{pickI18n(card.skills.support1.name, lang)}:</strong>{' '}
                      {pickI18n(card.skills.support1.description, lang)}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex justify-end border-t pt-3" style={{ borderColor: 'var(--uika-border)' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSupport(card);
                      setSupportLayer('full');
                    }}
                    className="cursor-pointer text-xs font-semibold"
                    style={{ color: 'var(--uika-accent-strong)' }}
                  >
                    {card.diary
                      ? lang === 'ja'
                        ? '手記・スキルを見る'
                        : lang === 'en'
                        ? 'Read Diary & Skills'
                        : '阅读手记与技能'
                      : lang === 'ja'
                      ? '詳細を見る'
                      : lang === 'en'
                      ? 'Details'
                      : '查看详情'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Band Gear & Authentic Game Items */}
      {tab === 'gear' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {lang === 'ja'
                ? 'Ave Mujica 公式バンドアイテム・楽器 (MasterBandItem #201–#205)'
                : lang === 'en'
                ? 'Ave Mujica Official Band Gear (MasterBandItem #201–#205)'
                : 'Ave Mujica 乐队专属乐器装备 (MasterBandItem #201–#205)'}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {moenotesCards.bandItems.map((gear) => (
                <article
                  key={gear.id}
                  className="uika-surface flex flex-col justify-between p-4"
                  style={{ borderColor: gear.isUikaGear ? 'var(--uika-accent)' : undefined }}
                >
                  <div>
                    <div
                      className="flex h-48 items-center justify-center overflow-hidden rounded-xl border p-3"
                      style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                    >
                      <img
                        src={gear.imageUrl}
                        alt={pickI18n(gear.name, lang)}
                        className="max-h-full max-w-full object-contain drop-shadow"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <img
                        src={gear.character.faceIconUrl}
                        alt=""
                        className="h-6 w-6 rounded-full border object-cover"
                        style={{ borderColor: gear.character.color }}
                      />
                      <span className="font-mono text-[11px]" style={{ color: 'var(--uika-accent-strong)' }}>
                        #{gear.id} · Max Lv.{gear.maxLevel}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                      {pickI18n(gear.name, lang)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(gear.description, lang)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
              {lang === 'ja'
                ? `Our Notes ゲーム内育成素材・チケット・記念アイテム (${moenotesCards.gameItems.length}種)`
                : lang === 'en'
                ? `In-Game Growth Materials, Tickets & Keepsakes (${moenotesCards.gameItems.length})`
                : `Our Notes 游戏内养成素材、招募券与纪念持有物 (${moenotesCards.gameItems.length} 种)`}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {moenotesCards.gameItems.map((it) => (
                <div
                  key={it.id}
                  className="uika-surface flex items-center gap-3.5 p-3.5"
                  style={{ borderColor: it.isMujicaSpecific ? 'var(--uika-accent)' : undefined }}
                >
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border p-1.5"
                    style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                  >
                    <img src={it.imageUrl} alt={pickI18n(it.name, lang)} className="max-h-full max-w-full object-contain" loading="lazy" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-bold" style={{ color: 'var(--uika-text)' }}>
                        {pickI18n(it.name, lang)}
                      </span>
                      {it.isMujicaSpecific && (
                        <span
                          className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                          style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                        >
                          Mujica
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                      {pickI18n(it.description, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Degrees / Stickers Grid */}
      {tab === 'degrees' && (
        <div className="space-y-4">
          <div className="uika-surface flex flex-wrap items-center justify-between gap-3 p-3.5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDegreeUikaOnly(false)}
                className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                style={{
                  borderColor: !degreeUikaOnly ? 'var(--uika-accent)' : 'var(--uika-border)',
                  backgroundColor: !degreeUikaOnly ? 'var(--uika-accent-soft)' : 'transparent',
                  color: !degreeUikaOnly ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                }}
              >
                {lang === 'ja'
                  ? `Ave Mujica・イベント関連すべて (${moenotesExtras.degrees.length})`
                  : lang === 'en'
                  ? `All Ave Mujica & Uika (${moenotesExtras.degrees.length})`
                  : `Ave Mujica 与初华全部相关 (${moenotesExtras.degrees.length})`}
              </button>
              <button
                type="button"
                onClick={() => setDegreeUikaOnly(true)}
                className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                style={{
                  borderColor: degreeUikaOnly ? 'var(--uika-accent)' : 'var(--uika-border)',
                  backgroundColor: degreeUikaOnly ? 'var(--uika-accent-soft)' : 'transparent',
                  color: degreeUikaOnly ? 'var(--uika-accent-strong)' : 'var(--uika-text-muted)',
                }}
              >
                {lang === 'ja' ? '初華 / ドロリス専用のみ' : lang === 'en' ? 'Uika / Doloris Exclusive' : '仅看初华 / Doloris 专属'}
              </button>
            </div>

            <div
              className="flex items-center gap-2 rounded-lg border px-3 py-1.5"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              <IconSearch size={14} />
              <input
                type="search"
                value={degreeQuery}
                onChange={(e) => setDegreeQuery(e.target.value)}
                placeholder={lang === 'ja' ? '称号名・獲得条件で検索...' : lang === 'en' ? 'Search degrees...' : '搜索称号或获得条件...'}
                className="w-48 bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-xs"
                style={{ color: 'var(--uika-text)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDegrees.map((deg) => (
              <div
                key={deg.id}
                className="uika-surface flex items-center gap-3.5 p-4"
                style={{ borderColor: deg.includesUika ? 'var(--uika-accent)' : undefined }}
              >
                <div
                  className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border p-1.5"
                  style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
                >
                  {deg.imageUrl ? (
                    <img
                      src={deg.imageUrl}
                      alt={pickI18n(deg.name, lang)}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-mono text-[10px]" style={{ color: 'var(--uika-text-muted)' }}>
                      #{deg.id}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold" style={{ color: 'var(--uika-text)' }}>
                    {pickI18n(deg.name, lang)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--uika-text-muted)' }}>
                    {pickI18n(deg.description, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Member Card Detail Modal */}
      <Modal
        open={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        title={selectedMember ? `${selectedMember.rarity} · ${pickI18n(selectedMember.subtitle, lang)}` : ''}
        maxWidthClass="max-w-3xl"
      >
        {selectedMember && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['full', lang === 'ja' ? 'フルイラスト' : lang === 'en' ? 'Full Card Art' : '完整卡面 (member_full)', selectedMember.images.full],
                    ['character', lang === 'ja' ? '透過立ち絵' : lang === 'en' ? 'Character Cutout' : '角色透明立绘 (character)', selectedMember.images.character],
                    ['background', lang === 'ja' ? '背景のみ' : lang === 'en' ? 'Pure Background' : '纯卡面背景 (background)', selectedMember.images.background],
                    ['skill', lang === 'ja' ? 'スキルカットイン' : lang === 'en' ? 'Skill Cut-in' : '技能特写 (skill_sprite)', selectedMember.images.skillSprite],
                  ] as const
                )
                  .filter(([, , url]) => Boolean(url))
                  .map(([key, lbl]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMemberLayer(key)}
                      className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        borderColor: memberLayer === key ? 'var(--uika-accent)' : 'var(--uika-border)',
                        backgroundColor: memberLayer === key ? 'var(--uika-accent)' : 'var(--uika-surface)',
                        color: memberLayer === key ? '#0c0914' : 'var(--uika-text)',
                      }}
                    >
                      {lbl}
                    </button>
                  ))}
              </div>
              <a
                href={activeMemberArt}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold underline"
                style={{ color: 'var(--uika-accent-strong)' }}
              >
                {lang === 'ja' ? '原寸WebPを開く' : lang === 'en' ? 'Open Raw WebP' : '查看原图 WebP'}
              </a>
            </div>

            <div
              className="flex max-h-[440px] min-h-[260px] items-center justify-center overflow-hidden rounded-xl border p-2"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              <img
                src={activeMemberArt}
                alt={pickI18n(selectedMember.subtitle, lang)}
                className="max-h-[420px] w-auto rounded-lg object-contain"
              />
            </div>

            {selectedMember.gachaVoice && (
              <div
                className="flex items-center justify-between gap-3 rounded-lg border p-3.5"
                style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-accent-soft)' }}
              >
                <p className="text-sm font-medium italic" style={{ color: 'var(--uika-text)' }}>
                  “{pickI18n(selectedMember.gachaVoice.text, lang)}”
                </p>
                <button
                  type="button"
                  onClick={() => player.play(`modal-gacha-${selectedMember.id}`, selectedMember.gachaVoice!.audioUrl)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: 'var(--uika-accent)', color: '#0c0914' }}
                >
                  {player.playingId === `modal-gacha-${selectedMember.id}` ? <IconStop size={13} /> : <IconVolume size={14} />}
                  {lang === 'ja' ? '再生' : lang === 'en' ? 'Play' : '播放原声'}
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div className="rounded-lg border p-2.5 text-center" style={{ borderColor: 'var(--uika-border)' }}>
                <div style={{ color: 'var(--uika-text-muted)' }}>Max Total (Lv.{selectedMember.maxStats.maxLevel})</div>
                <div className="mt-0.5 font-mono text-base font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                  {selectedMember.maxStats.total.toLocaleString()}
                </div>
              </div>
              <div className="rounded-lg border p-2.5 text-center" style={{ borderColor: 'var(--uika-border)' }}>
                <div style={{ color: 'var(--uika-text-muted)' }}>Performance</div>
                <div className="mt-0.5 font-mono text-base font-bold">{selectedMember.maxStats.pf.toLocaleString()}</div>
              </div>
              <div className="rounded-lg border p-2.5 text-center" style={{ borderColor: 'var(--uika-border)' }}>
                <div style={{ color: 'var(--uika-text-muted)' }}>Technic</div>
                <div className="mt-0.5 font-mono text-base font-bold">{selectedMember.maxStats.tc.toLocaleString()}</div>
              </div>
              <div className="rounded-lg border p-2.5 text-center" style={{ borderColor: 'var(--uika-border)' }}>
                <div style={{ color: 'var(--uika-text-muted)' }}>Visual</div>
                <div className="mt-0.5 font-mono text-base font-bold">{selectedMember.maxStats.vi.toLocaleString()}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {renderSkillBox(lang === 'ja' ? 'リーダースキル' : lang === 'en' ? 'Leader Skill' : '队长技能', selectedMember.skills.leader)}
              {renderSkillBox(lang === 'ja' ? 'ライブスキル' : lang === 'en' ? 'Live Skill' : '演出技能', selectedMember.skills.live)}
              {renderSkillBox(lang === 'ja' ? '撃奏スキル' : lang === 'en' ? 'Gekisou Skill' : '激奏技能', selectedMember.skills.gekisou)}
            </div>

            {selectedMember.awakeMaterials.length > 0 && (
              <div className="rounded-lg border p-3.5" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
                  {lang === 'ja' ? '覚醒（特訓）必要素材合計' : lang === 'en' ? 'Awakening Material Cost' : '卡面觉醒所需真实素材合计'}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {selectedMember.awakeMaterials.map((mat) => (
                    <div
                      key={mat.id}
                      className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs"
                      style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-surface)' }}
                    >
                      {mat.imageUrl && <img src={mat.imageUrl} alt="" className="h-6 w-6 object-contain" />}
                      <span style={{ color: 'var(--uika-text)' }}>{pickI18n(mat.name, lang)}</span>
                      <strong className="font-mono" style={{ color: 'var(--uika-accent-strong)' }}>
                        ×{mat.count.toLocaleString()}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Support Card Detail Modal */}
      <Modal
        open={Boolean(selectedSupport)}
        onClose={() => setSelectedSupport(null)}
        title={selectedSupport ? `${selectedSupport.rarity} · ${pickI18n(selectedSupport.subtitle, lang)}` : ''}
        maxWidthClass="max-w-3xl"
      >
        {selectedSupport && (
          <div className="space-y-4">
            {selectedSupport.images.skillSprite && (
              <div className="flex gap-1.5">
                {(
                  [
                    ['full', lang === 'ja' ? 'フルスナップ' : lang === 'en' ? 'Full Snap Art' : '完整留影插画 (snap_full)'],
                    ['skill', lang === 'ja' ? 'スキルカットイン' : lang === 'en' ? 'Skill Sprite' : '支援技能特写 (skill_sprite)'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSupportLayer(k)}
                    className="cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      borderColor: supportLayer === k ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: supportLayer === k ? 'var(--uika-accent)' : 'var(--uika-surface)',
                      color: supportLayer === k ? '#0c0914' : 'var(--uika-text)',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            )}

            <img
              src={supportLayer === 'skill' && selectedSupport.images.skillSprite ? selectedSupport.images.skillSprite : selectedSupport.images.full}
              alt={pickI18n(selectedSupport.subtitle, lang)}
              className="w-full rounded-xl border object-contain"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            />

            {selectedSupport.diary && (
              <div className="rounded-xl border p-4" style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-bg-subtle)' }}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--uika-accent-strong)' }}>
                    {lang === 'ja' ? '公式スナップ手記' : lang === 'en' ? 'Official Snap Diary' : '官方支援留影手记'}
                  </span>
                  {selectedSupport.diaryAudioUrl && (
                    <button
                      type="button"
                      onClick={() => player.play(`diary-${selectedSupport.id}`, selectedSupport.diaryAudioUrl)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold"
                      style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-accent-strong)' }}
                    >
                      {player.playingId === `diary-${selectedSupport.id}` ? <IconStop size={12} /> : <IconVolume size={13} />}
                      BGM
                    </button>
                  )}
                </div>
                <p
                  className="whitespace-pre-line text-sm leading-7"
                  style={{ fontFamily: 'var(--uika-font-serif)', color: 'var(--uika-text)' }}
                >
                  {pickI18n(selectedSupport.diary, lang)}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3">
              {renderSkillBox(lang === 'ja' ? 'サポートスキル 1' : lang === 'en' ? 'Support Skill 1' : '支援技能 1', selectedSupport.skills.support1)}
              {renderSkillBox(lang === 'ja' ? 'サポートスキル 2' : lang === 'en' ? 'Support Skill 2' : '支援技能 2', selectedSupport.skills.support2)}
              {renderSkillBox(lang === 'ja' ? '撃奏サポート 1' : lang === 'en' ? 'Gekisou Support 1' : '激奏支援 1', selectedSupport.skills.gekisouSupport1)}
              {renderSkillBox(lang === 'ja' ? '撃奏サポート 2' : lang === 'en' ? 'Gekisou Support 2' : '激奏支援 2', selectedSupport.skills.gekisouSupport2)}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

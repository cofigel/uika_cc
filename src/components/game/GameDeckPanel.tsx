import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { moenotesCards, moenotesProfile, pickI18n } from '../../data/moenotes';

export const GameDeckPanel: React.FC = () => {
  const { lang } = useApp();

  const [deckMemberIds, setDeckMemberIds] = useState<number[]>(() => {
    const defaults: number[] = [];
    for (const cid of [6, 7, 8, 9, 10]) {
      const best = moenotesCards.bandMemberCards.find((c) => c.characterId === cid);
      if (best) defaults.push(best.id);
    }
    return defaults;
  });
  const [selectedSupportIds, setSelectedSupportIds] = useState<number[]>(
    moenotesCards.bandSupportCards.slice(0, 3).map((s) => s.id)
  );
  const [useMaxStats, setUseMaxStats] = useState(true);
  const [bandGearLevel, setBandGearLevel] = useState<number>(50);

  const toggleDeckMember = (id: number) => {
    setDeckMemberIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 5 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const toggleSupport = (id: number) => {
    setSelectedSupportIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    );
  };

  const deckTotals = useMemo(() => {
    const members = moenotesCards.bandMemberCards.filter((c) => deckMemberIds.includes(c.id));
    const sups = moenotesCards.bandSupportCards.filter((s) => selectedSupportIds.includes(s.id));
    const gearMultiplier = 1 + (bandGearLevel * 0.5) / 100;

    const rawMemberPf = members.reduce((n, c) => n + (useMaxStats ? c.maxStats.pf : c.baseStats.pf), 0);
    const rawMemberTc = members.reduce((n, c) => n + (useMaxStats ? c.maxStats.tc : c.baseStats.tc), 0);
    const rawMemberVi = members.reduce((n, c) => n + (useMaxStats ? c.maxStats.vi : c.baseStats.vi), 0);

    const pf = Math.floor(rawMemberPf * gearMultiplier) + sups.reduce((n, s) => n + s.baseStats.pf, 0);
    const tc = Math.floor(rawMemberTc * gearMultiplier) + sups.reduce((n, s) => n + s.baseStats.tc, 0);
    const vi = Math.floor(rawMemberVi * gearMultiplier) + sups.reduce((n, s) => n + s.baseStats.vi, 0);
    const leaderCard = members[0] || null;
    return { pf, tc, vi, total: pf + tc + vi, members, sups, leaderCard, gearBonusPct: (bandGearLevel * 0.5).toFixed(1) };
  }, [deckMemberIds, selectedSupportIds, useMaxStats, bandGearLevel]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="uika-surface space-y-5 p-5 lg:col-span-7">
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
                {lang === 'ja'
                  ? `1. メンバーカードを選択 (${deckMemberIds.length}/5 枠)`
                  : lang === 'en'
                  ? `1. Select Band Member Cards (${deckMemberIds.length}/5 Slots)`
                  : `1. 选择乐队编队成员卡 (${deckMemberIds.length}/5 槽位)`}
              </h3>
              <label className="flex cursor-pointer items-center gap-1.5 text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                <input type="checkbox" checked={useMaxStats} onChange={(e) => setUseMaxStats(e.target.checked)} />
                {lang === 'ja' ? '最大育成値 (Max Lv)' : lang === 'en' ? 'Use Max Lv Stats' : '使用满级满破数值'}
              </label>
            </div>
            <div className="grid max-h-72 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {moenotesCards.bandMemberCards.map((c) => {
                const active = deckMemberIds.includes(c.id);
                const statTotal = useMaxStats ? c.maxStats.total : c.baseStats.total;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleDeckMember(c.id)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-2 text-left transition-colors"
                    style={{
                      borderColor: active ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: active ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                    }}
                  >
                    <img src={c.images.thumbnail} alt="" className="h-11 w-11 shrink-0 rounded-md object-cover" loading="lazy" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold" style={{ color: 'var(--uika-text)' }}>
                        [{c.rarity}] {pickI18n(c.subtitle, lang)}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span style={{ color: 'var(--uika-text-muted)' }}>{pickI18n(c.name, lang)}</span>
                        <span className="font-mono font-semibold" style={{ color: 'var(--uika-accent-strong)' }}>
                          {statTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold" style={{ color: 'var(--uika-text)' }}>
              {lang === 'ja'
                ? `2. 留影サポートカードを選択 (${selectedSupportIds.length}/3 枠)`
                : lang === 'en'
                ? `2. Select Support Snaps (${selectedSupportIds.length}/3 Slots)`
                : `2. 选择支援留影卡 (${selectedSupportIds.length}/3 槽位)`}
            </h3>
            <div className="grid max-h-64 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
              {moenotesCards.bandSupportCards.map((s) => {
                const active = selectedSupportIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleSupport(s.id)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-2 text-left transition-colors"
                    style={{
                      borderColor: active ? 'var(--uika-accent)' : 'var(--uika-border)',
                      backgroundColor: active ? 'var(--uika-accent-soft)' : 'var(--uika-bg-subtle)',
                    }}
                  >
                    <img src={s.images.thumbnail} alt="" className="h-11 w-11 shrink-0 rounded-md object-cover" loading="lazy" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold" style={{ color: 'var(--uika-text)' }}>
                        [{s.rarity}] {pickI18n(s.subtitle, lang)}
                      </div>
                      <div className="font-mono text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                        +{s.baseStats.total.toLocaleString()}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-bold" style={{ color: 'var(--uika-text)' }}>
                {lang === 'ja'
                  ? '3. Ave Mujica バンド楽器レベル (5種合計)'
                  : lang === 'en'
                  ? '3. Ave Mujica Band Gear Level (All 5 Instruments)'
                  : '3. Ave Mujica 5 件乐队乐器等级加成'}
              </span>
              <span className="font-mono font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
                Lv.{bandGearLevel} (+{deckTotals.gearBonusPct}%)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              value={bandGearLevel}
              onChange={(e) => setBandGearLevel(Number(e.target.value))}
              className="w-full accent-[var(--uika-accent)]"
            />
          </div>
        </div>

        <div className="uika-surface space-y-4 p-5 lg:col-span-5">
          <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
            {lang === 'ja' ? '編成合計バンド総合力' : lang === 'en' ? 'Total Band Power' : '当前乐队编队综合实力'}
          </h3>
          <div
            className="rounded-xl border p-5 text-center"
            style={{ borderColor: 'var(--uika-accent)', backgroundColor: 'var(--uika-accent-soft)' }}
          >
            <div className="text-xs font-semibold uppercase" style={{ color: 'var(--uika-text-muted)' }}>
              Total Band Power
            </div>
            <div className="mt-1 font-mono text-3xl font-bold" style={{ color: 'var(--uika-accent-strong)' }}>
              {deckTotals.total.toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {deckTotals.members.map((m) => (
              <div key={m.id} className="overflow-hidden rounded-lg border text-center" style={{ borderColor: 'var(--uika-border)' }}>
                <img src={m.images.thumbnail} alt="" className="aspect-square w-full object-cover" />
                <div className="truncate py-0.5 text-[10px] font-semibold" style={{ backgroundColor: 'var(--uika-bg-subtle)' }}>
                  {m.rarity}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-lg border p-3" style={{ borderColor: 'var(--uika-border)' }}>
              <div className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                PF
              </div>
              <div className="mt-1 font-mono text-sm font-bold">{deckTotals.pf.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border p-3" style={{ borderColor: 'var(--uika-border)' }}>
              <div className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                TC
              </div>
              <div className="mt-1 font-mono text-sm font-bold">{deckTotals.tc.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border p-3" style={{ borderColor: 'var(--uika-border)' }}>
              <div className="text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                VI
              </div>
              <div className="mt-1 font-mono text-sm font-bold">{deckTotals.vi.toLocaleString()}</div>
            </div>
          </div>

          {deckTotals.leaderCard?.skills.leader && (
            <div className="rounded-lg border p-3 text-xs" style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}>
              <div className="font-semibold" style={{ color: 'var(--uika-accent-strong)' }}>
                Leader · {pickI18n(deckTotals.leaderCard.skills.leader.name, lang)}
              </div>
              <p className="mt-1 whitespace-pre-line" style={{ color: 'var(--uika-text-muted)' }}>
                {pickI18n(deckTotals.leaderCard.skills.leader.description, lang)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* MasterCharacterCostume Live2D Model Registry */}
      <section className="uika-surface p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
          {lang === 'ja'
            ? `初華 Live2D 衣装モデル定義 (MasterCharacterCostume · ${moenotesProfile.costumes.length}件)`
            : lang === 'en'
            ? `Uika Live2D Model Registry (MasterCharacterCostume · ${moenotesProfile.costumes.length})`
            : `初华游戏内 Live2D 服装模型定义表 (MasterCharacterCostume · ${moenotesProfile.costumes.length} 项)`}
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {moenotesProfile.costumes.map((cos) => (
            <div
              key={cos.id}
              className="flex items-center gap-3 rounded-lg border px-3.5 py-2.5"
              style={{ borderColor: 'var(--uika-border)', backgroundColor: 'var(--uika-bg-subtle)' }}
            >
              <img src={cos.iconUrl} alt="" className="h-10 w-10 shrink-0 rounded object-contain" loading="lazy" />
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold" style={{ color: 'var(--uika-text)' }}>
                  {pickI18n(cos.name, lang)}
                </div>
                <div className="truncate font-mono text-[10px]" style={{ color: 'var(--uika-text-muted)' }}>
                  #{cos.id} · {cos.costumeType} · {cos.live2dModelId}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

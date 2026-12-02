import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { moenotesCards, moenotesExtras, moenotesMusic } from '../data/moenotes';
import { PageHeader } from '../components/shared/PageHeader';
import { GameCardsPanel } from '../components/game/GameCardsPanel';
import { GameStoriesPanel } from '../components/game/GameStoriesPanel';
import { GameChartsQuizPanel } from '../components/game/GameChartsQuizPanel';
import { GameEventsPanel } from '../components/game/GameEventsPanel';
import { GameDeckPanel } from '../components/game/GameDeckPanel';

type GameSection = 'cards' | 'stories' | 'charts' | 'events' | 'deck';
const VALID_SECTIONS: GameSection[] = ['cards', 'stories', 'charts', 'events', 'deck'];

export const GamePage: React.FC = () => {
  const { lang } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSection = searchParams.get('section') as GameSection | null;
  const section: GameSection = rawSection && VALID_SECTIONS.includes(rawSection) ? rawSection : 'cards';

  const selectSection = (next: GameSection) => {
    setSearchParams(next === 'cards' ? {} : { section: next });
  };

  const totalStoryEps =
    moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0) +
    moenotesExtras.friendshipEpisodes.length +
    moenotesExtras.otherStories.length;

  return (
    <div className="space-y-6">
      <PageHeader
        roman="HALL V // BANG DREAM! OUR NOTES · IN-GAME ARCHIVE"
        enTitle="OUR NOTES"
        title={
          lang === 'ja'
            ? 'ゲーム専区 · BanG Dream! Our Notes 実データアーカイブ'
            : lang === 'en'
            ? 'Game Annex · BanG Dream! Our Notes Archive'
            : '游戏专区 · BanG Dream! Our Notes 实装全图鉴'
        }
        subtitle={
          lang === 'ja'
            ? 'カード育成数値・特訓素材・4言語フルボイスADV台本リーダー・譜面ノーツ定数＆曲当て・イベント/ガチャ履歴・5人バンド総合力計算を独立収録'
            : lang === 'en'
            ? 'Self-contained in-game mechanics annex: card stats & awakening recipes, 90-episode voiced ADV reader, EZ–EX chart constants & audio quiz, event/gacha banners, and 5-member deck calculator'
            : '将全部游戏数值、养成突破素材、90 篇实时四语有声剧本阅读器、EZ–EX 谱面物量表与猜歌挑战、活动卡池及 5 人编队综合力计算器独立收纳于本馆'
        }
        tabs={[
          {
            id: 'cards',
            label:
              lang === 'ja'
                ? `カード・楽器・称号 (${moenotesCards.bandMemberCards.length + moenotesCards.bandSupportCards.length})`
                : lang === 'en'
                ? `Cards, Gear & Degrees (${moenotesCards.bandMemberCards.length + moenotesCards.bandSupportCards.length})`
                : `卡牌 · 乐器 · 称号 (${moenotesCards.bandMemberCards.length + moenotesCards.bandSupportCards.length})`,
          },
          {
            id: 'stories',
            label:
              lang === 'ja'
                ? `有声ADV台本 (${totalStoryEps})`
                : lang === 'en'
                ? `Voiced ADV (${totalStoryEps})`
                : `有声剧本 (${totalStoryEps})`,
          },
          {
            id: 'charts',
            label:
              lang === 'ja'
                ? `譜面・曲当て (${moenotesMusic.length})`
                : lang === 'en'
                ? `Charts & Quiz (${moenotesMusic.length})`
                : `谱面与猜曲 (${moenotesMusic.length})`,
          },
          {
            id: 'events',
            label:
              lang === 'ja'
                ? `イベント・ガチャ (${moenotesExtras.events.length + moenotesExtras.gachas.length})`
                : lang === 'en'
                ? `Events & Gachas (${moenotesExtras.events.length + moenotesExtras.gachas.length})`
                : `活动与卡池 (${moenotesExtras.events.length + moenotesExtras.gachas.length})`,
          },
          {
            id: 'deck',
            label: lang === 'ja' ? '5人編成試算' : lang === 'en' ? 'Deck Calc' : '5人编队试算',
          },
        ]}
        activeTab={section}
        onTabChange={(id) => selectSection(id as GameSection)}
      />

      {section === 'cards' && <GameCardsPanel />}
      {section === 'stories' && <GameStoriesPanel />}
      {section === 'charts' && <GameChartsQuizPanel />}
      {section === 'events' && <GameEventsPanel />}
      {section === 'deck' && <GameDeckPanel />}
    </div>
  );
};

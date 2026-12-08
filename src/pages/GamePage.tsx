import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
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
  const { t } = useApp();
  const g = t.game;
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
        title={g.title}
        subtitle={g.subtitle}
        tabs={[
          {
            id: 'cards',
            label: formatMessage(g.tabCards, {
              count: moenotesCards.bandMemberCards.length + moenotesCards.bandSupportCards.length,
            }),
          },
          {
            id: 'stories',
            label: formatMessage(g.tabStories, { count: totalStoryEps }),
          },
          {
            id: 'charts',
            label: formatMessage(g.tabCharts, { count: moenotesMusic.length }),
          },
          {
            id: 'events',
            label: formatMessage(g.tabEvents, {
              count: moenotesExtras.events.length + moenotesExtras.gachas.length,
            }),
          },
          {
            id: 'deck',
            label: g.tabDeck,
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

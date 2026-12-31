import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatMessage } from '../i18n/messages';
import { moenotesCards, moenotesExtras } from '../data/moenotes';
import { PageHeader } from '../components/shared/PageHeader';
import { GameCardsPanel } from '../components/game/GameCardsPanel';
import { GameStoriesPanel } from '../components/game/GameStoriesPanel';
import { GameEventsPanel } from '../components/game/GameEventsPanel';

type GameSection = 'cards' | 'stories' | 'events';
const VALID_SECTIONS: GameSection[] = ['cards', 'stories', 'events'];

export const GamePage: React.FC = () => {
  const { t } = useApp();
  const g = t.game;
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSection = searchParams.get('section') as GameSection | null;
  // Legacy ?section=charts / ?section=deck smoothly fall back to 'cards'
  const section: GameSection = rawSection && VALID_SECTIONS.includes(rawSection) ? rawSection : 'cards';

  const selectSection = (next: GameSection) => {
    setSearchParams(next === 'cards' ? {} : { section: next });
  };

  const totalStoryEps =
    moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0) +
    moenotesExtras.friendshipEpisodes.length +
    moenotesExtras.otherStories.length;

  return (
    <div className="uika-fade-in space-y-6">
      <PageHeader
        roman="HALL VI // BANG DREAM! OUR NOTES · IN-GAME ARCHIVE"
        enTitle="OUR NOTES"
        title={g.title}
        subtitle={formatMessage(g.subtitle, { stories: totalStoryEps })}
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
            id: 'events',
            label: formatMessage(g.tabEvents, {
              count: moenotesExtras.events.length + moenotesExtras.gachas.length,
            }),
          },
        ]}
        activeTab={section}
        onTabChange={(id) => selectSection(id as GameSection)}
      />

      {section === 'cards' && <GameCardsPanel />}
      {section === 'stories' && <GameStoriesPanel />}
      {section === 'events' && <GameEventsPanel />}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { formatMessage } from '../../i18n/messages';
import {
  moenotesCards,
  moenotesExtras,
  moenotesMusic,
  moenotesVoices,
  pickI18n,
} from '../../data/moenotes';
import {
  ANIME_EPISODES,
  DISCOGRAPHY_RELEASES,
  MULTIMEDIA_CHRONICLE,
  UIKA_BONDS,
} from '../../data/extra';
import { COLLABORATIONS_ARCHIVE } from '../../data/collaborations';
import { LIVES_ARCHIVE } from '../../data/lives';
import { EXTRA_DISC_ALIASES, getSongSearchHaystack } from '../../data/song-aliases';
import goodsDb from '../../data/goods.json';
import type { GoodsItem } from '../../data/types';
import { Modal } from '../shared/Modal';
import { SafeImage } from '../shared/SafeImage';
import { IconArrowRight, IconSearch } from '../shared/Icons';

interface SearchHit {
  id: string;
  category: string;
  title: string;
  sub: string;
  aliases?: string;
  thumb?: string;
  to: string;
}

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen } = useApp();
  if (!searchOpen) return null;
  return <GlobalSearchModalContent />;
};

const GlobalSearchModalContent: React.FC = () => {
  const { searchOpen, setSearchOpen, t, lang } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const totalStoryEps = useMemo(
    () =>
      moenotesExtras.storyChapters.reduce((n, c) => n + c.episodes.length, 0) +
      moenotesExtras.friendshipEpisodes.length +
      moenotesExtras.otherStories.length,
    []
  );

  const hallCounts = useMemo(
    () => ({
      releases: DISCOGRAPHY_RELEASES.length,
      tracks: moenotesMusic.length,
      lives: LIVES_ARCHIVE.length,
      voices: moenotesVoices.length,
      goods: goodsDb.length,
      collabs: COLLABORATIONS_ARCHIVE.length,
      stories: totalStoryEps,
      degrees: moenotesExtras.degrees.length,
    }),
    [totalStoryEps]
  );

  const allEntries = useMemo<SearchHit[]>(() => {
    const list: SearchHit[] = [];

    // 1. Character Relationships & Anime Episodes -> Profile
    UIKA_BONDS.forEach((b) => {
      list.push({
        id: `bond-${b.id}`,
        category: t.nav.profile,
        title: `${pickI18n(b.name, lang)} · ${pickI18n(b.tag, lang)}`,
        sub: pickI18n(b.desc, lang),
        thumb: b.avatarUrl || undefined,
        to: '/profile?tab=bonds',
      });
    });

    ANIME_EPISODES.forEach((ep) => {
      list.push({
        id: `anime-${ep.id}`,
        category: t.nav.profile,
        title: `${ep.epCode} · ${ep.latinTitle}`,
        sub: `${pickI18n(ep.meaning, lang)} — ${pickI18n(ep.summary, lang)}`,
        to: `/profile?tab=anime&ep=${encodeURIComponent(ep.id)}`,
      });
    });

    // 2. Official Merchandise & Collaborations -> Goods
    (goodsDb as GoodsItem[]).forEach((g) => {
      list.push({
        id: `goods-${g.id}`,
        category: t.nav.goods,
        title: g.title,
        sub: `${g.priceText} · ${g.releaseDate}`,
        aliases: `${g.badge} ${g.itemTypeLabel} ${g.searchAliases || ''}`,
        thumb: g.imageUrl,
        to: `/goods?item=${encodeURIComponent(g.id)}`,
      });
    });

    COLLABORATIONS_ARCHIVE.forEach((col) => {
      list.push({
        id: `collab-${col.id}`,
        category: t.nav.goods,
        title: `[${col.partner}] ${pickI18n(col.title, lang)}`,
        sub: `${col.periodDisplay} · ${pickI18n(col.venue, lang)} · ${pickI18n(col.uikaHighlights, lang)}`,
        aliases: `${col.title.ja} ${col.title['zh-CN']} ${col.title.en} ${col.partner}`,
        thumb: col.imageUrl,
        to: `/goods?tab=collabs&item=${encodeURIComponent(col.id)}`,
      });
    });

    // 3. Discography & Tracks (with Nickname Aliases) -> Music
    DISCOGRAPHY_RELEASES.forEach((d) => {
      list.push({
        id: `disc-${d.id}`,
        category: t.nav.music,
        title: `[${d.unit}] ${d.title}`,
        sub: `${d.kind} · ${d.releaseDate} · ${d.tracks.join(' / ')}`,
        aliases: (EXTRA_DISC_ALIASES[d.id] || []).join(' '),
        thumb: d.coverUrl,
        to: `/music?tab=discography&disc=${encodeURIComponent(d.id)}`,
      });
    });

    moenotesMusic.forEach((m) => {
      list.push({
        id: `song-${m.id}`,
        category: t.nav.music,
        title: pickI18n(m.title, lang),
        sub: `${pickI18n(m.lyricist, lang)} / ${pickI18n(m.composer, lang)}`,
        aliases: `${m.title.ja} ${m.title['zh-CN']} ${m.title.en} ${m.title.ko || ''} ${getSongSearchHaystack(m.id)}`,
        thumb: m.jacketUrl,
        to: `/music?tab=tracks&song=${m.id}`,
      });
    });

    // 4. Structured Live Stages & Timeline -> Chronicle
    LIVES_ARCHIVE.forEach((live) => {
      list.push({
        id: `live-${live.id}`,
        category: t.nav.chronicle,
        title: `[${live.code}] ${pickI18n(live.title, lang)}`,
        sub: `${live.dateDisplay} · ${pickI18n(live.venue, lang)}`,
        aliases: `${live.title.ja} ${live.title.en} ${live.title['zh-CN']} ${pickI18n(live.city, lang)}`,
        to: `/chronicle?tab=lives&live=${encodeURIComponent(live.id)}`,
      });
    });

    MULTIMEDIA_CHRONICLE.forEach((c) => {
      list.push({
        id: `chron-${c.id}`,
        category: t.nav.chronicle,
        title: pickI18n(c.title, lang),
        sub: `${c.date} · ${pickI18n(c.venueOrMedia, lang)}`,
        to: '/chronicle?tab=timeline',
      });
    });

    // 5. Voices & Snap Diaries -> Gallery
    moenotesVoices.forEach((v) => {
      list.push({
        id: `voice-${v.id}`,
        category: t.nav.gallery,
        title: pickI18n(v.text, lang),
        sub: `${pickI18n(v.subLabel, lang)} · ${v.cueName}`,
        to: '/gallery?tab=voices',
      });
    });

    moenotesCards.bandSupportCards
      .filter((c) => c.diary)
      .forEach((c) => {
        list.push({
          id: `diary-${c.id}`,
          category: t.nav.gallery,
          title: pickI18n(c.subtitle, lang),
          sub: pickI18n(c.diary, lang),
          thumb: c.images.thumbnail,
          to: '/gallery?tab=diaries',
        });
      });

    // 6. Our Notes Game Annex -> Game
    moenotesCards.bandMemberCards.forEach((c) => {
      list.push({
        id: `mcard-${c.id}`,
        category: t.nav.game,
        title: `[${c.rarity}] ${pickI18n(c.subtitle, lang)}`,
        sub: `${pickI18n(c.name, lang)} · Max ${c.maxStats.total.toLocaleString()}`,
        thumb: c.images.thumbnail,
        to: '/game?section=cards',
      });
    });

    moenotesCards.bandSupportCards.forEach((c) => {
      list.push({
        id: `scard-${c.id}`,
        category: t.nav.game,
        title: `[${c.rarity} Snap] ${pickI18n(c.subtitle, lang)}`,
        sub: pickI18n(c.name, lang),
        thumb: c.images.thumbnail,
        to: '/game?section=cards',
      });
    });

    moenotesCards.bandItems.forEach((b) => {
      list.push({
        id: `bitem-${b.id}`,
        category: t.nav.game,
        title: pickI18n(b.name, lang),
        sub: pickI18n(b.description, lang),
        thumb: b.imageUrl,
        to: '/game?section=cards',
      });
    });

    moenotesExtras.storyChapters.forEach((ch) => {
      list.push({
        id: `chapter-${ch.id}`,
        category: t.nav.game,
        title: pickI18n(ch.name, lang),
        sub: `${ch.episodes.length} episodes`,
        thumb: ch.bannerUrl,
        to: '/game?section=stories',
      });
    });

    moenotesExtras.events.forEach((ev) => {
      list.push({
        id: `event-${ev.id}`,
        category: t.nav.game,
        title: pickI18n(ev.name, lang),
        sub: `${ev.startAt} — ${ev.endAt}`,
        thumb: ev.bannerUrl,
        to: '/game?section=events',
      });
    });

    moenotesExtras.gachas.forEach((g) => {
      list.push({
        id: `gacha-${g.id}`,
        category: t.nav.game,
        title: pickI18n(g.name, lang),
        sub: pickI18n(g.description, lang),
        thumb: g.bannerUrl,
        to: '/game?section=events',
      });
    });

    return list;
  }, [lang, t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.aliases ? item.aliases.toLowerCase().includes(q) : false)
      )
      .slice(0, 32);
  }, [allEntries, query]);

  const go = (to: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <Modal open={searchOpen} onClose={() => setSearchOpen(false)} title={t.header.searchBtn} maxWidthClass="max-w-2xl">
      <div
        className="mb-4 flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5"
        style={{ backgroundColor: 'var(--uika-surface)', borderColor: 'var(--uika-border)' }}
      >
        <IconSearch size={16} />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.header.searchPlaceholder}
          className="w-full bg-transparent text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--uika-accent)] sm:text-sm"
          style={{ color: 'var(--uika-text)' }}
        />
      </div>

      {!query.trim() ? (
        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--uika-text-muted)' }}>
            {t.home.hallsTitle}
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {t.home.hallCards.map((hall) => (
              <button
                key={hall.path}
                type="button"
                onClick={() => go(hall.path)}
                className="uika-surface flex cursor-pointer items-center justify-between p-3 text-left transition-colors hover:border-[var(--uika-accent)]"
              >
                <div className="min-w-0 pr-2">
                  <div className="truncate text-xs font-semibold" style={{ color: 'var(--uika-text)' }}>
                    {hall.title}
                  </div>
                  <div className="truncate text-[11px]" style={{ color: 'var(--uika-text-muted)' }}>
                    {formatMessage(hall.badge, hallCounts)}
                  </div>
                </div>
                <IconArrowRight size={14} className="shrink-0" />
              </button>
            ))}
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="py-8 text-center text-sm" style={{ color: 'var(--uika-text-muted)' }}>
          <p className="font-semibold">{t.common.emptyTitle}</p>
          <p className="mt-1 text-xs">{t.common.emptyHint}</p>
        </div>
      ) : (
        <div className="flex max-h-[52vh] flex-col gap-2 overflow-y-auto">
          {results.map((hit) => (
            <button
              key={hit.id}
              type="button"
              onClick={() => go(hit.to)}
              className="uika-surface flex cursor-pointer items-center justify-between gap-3 p-3 text-left transition-colors hover:border-[var(--uika-accent)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                {hit.thumb && (
                  <SafeImage src={hit.thumb} alt="" className="h-10 w-10 shrink-0 rounded object-cover" loading="lazy" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: 'var(--uika-accent-soft)', color: 'var(--uika-accent-strong)' }}
                    >
                      {hit.category}
                    </span>
                    <span className="truncate text-sm font-medium" style={{ color: 'var(--uika-text)' }}>
                      {hit.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs" style={{ color: 'var(--uika-text-muted)' }}>
                    {hit.sub}
                  </p>
                </div>
              </div>
              <IconArrowRight size={14} className="shrink-0" />
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
};

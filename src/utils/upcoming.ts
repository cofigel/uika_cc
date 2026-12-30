import type { I18nMap } from '../data/moenotes';
import { DISCOGRAPHY_RELEASES } from '../data/extra';
import { COLLABORATIONS_ARCHIVE, getTokyoDateIso, resolveCollabStatus } from '../data/collaborations';
import { LIVES_ARCHIVE, resolveLiveStatus } from '../data/lives';

export type UpcomingKind = 'live' | 'release' | 'collab' | 'anime';
export type UpcomingStatus = 'ongoing' | 'upcoming';

export interface UpcomingItem {
  id: string;
  kind: UpcomingKind;
  status: UpcomingStatus;
  /** ISO YYYY-MM-DD used for chronological sorting */
  sortDate: string;
  dateDisplay: string;
  badge: string;
  title: I18nMap;
  subtitle: I18nMap;
  to: string;
  officialUrl?: string;
}

function normalizeSlashDate(raw: string): string | null {
  const m = raw.match(/^(\d{4})\/(\d{2})\/(\d{2})$/);
  if (!m) return null;
  return `${m[1]}-${m[2]}-${m[3]}`;
}

/**
 * Automatically aggregates ongoing & upcoming events across:
 * 1. LIVES_ARCHIVE (concerts / release lives / tours)
 * 2. DISCOGRAPHY_RELEASES (upcoming physical CD / Blu-ray releases)
 * 3. COLLABORATIONS_ARCHIVE (ongoing & upcoming official tie-ins)
 * 4. Upcoming sequel anime milestone
 *
 * Uses Asia/Tokyo wall-clock date so schedules roll over accurately with Japan releases.
 */
export function getUpcomingSchedule(now: Date = new Date()): UpcomingItem[] {
  const today = getTokyoDateIso(now);
  const items: UpcomingItem[] = [];

  // 1. Live stages (upcoming or currently happening)
  for (const live of LIVES_ARCHIVE) {
    const st = resolveLiveStatus(live, now);
    if (st === 'past') continue;
    items.push({
      id: `up-${live.id}`,
      kind: 'live',
      status: st,
      sortDate: live.date,
      dateDisplay: live.dateDisplay,
      badge: live.code,
      title: live.title,
      subtitle: live.venue,
      to: `/chronicle?tab=lives&live=${encodeURIComponent(live.id)}`,
      officialUrl: live.officialUrl,
    });
  }

  // 2. Upcoming physical CD / Blu-ray releases
  for (const disc of DISCOGRAPHY_RELEASES) {
    const iso = normalizeSlashDate(disc.releaseDate);
    if (!iso || iso < today) continue;
    items.push({
      id: `up-${disc.id}`,
      kind: 'release',
      status: iso === today ? 'ongoing' : 'upcoming',
      sortDate: iso,
      dateDisplay: disc.releaseDate,
      badge: `${disc.unit} · ${disc.kind}`,
      title: {
        'zh-CN': disc.title,
        'zh-TW': disc.title,
        ja: disc.title,
        en: disc.title,
        ko: disc.title,
      },
      subtitle: disc.note,
      to: `/music?tab=discography&disc=${encodeURIComponent(disc.id)}`,
      officialUrl: disc.officialUrl,
    });
  }

  // 3. Ongoing & upcoming official collaborations (exclude open-ended permanent lines from top schedule clutter)
  for (const col of COLLABORATIONS_ARCHIVE) {
    if (col.statusOverride === 'ongoing' && !col.endDate) continue;
    const st = resolveCollabStatus(col, now);
    if (st === 'archived') continue;
    items.push({
      id: `up-${col.id}`,
      kind: 'collab',
      status: st,
      sortDate: col.startDate,
      dateDisplay: col.periodDisplay,
      badge: col.partner,
      title: col.title,
      subtitle: col.venue,
      to: `/goods?tab=collabs&item=${encodeURIComponent(col.id)}`,
      officialUrl: col.officialUrl,
    });
  }

  // 4. Sequel TV Anime 2027 milestone (show while before 2027-06-30)
  if (today <= '2027-06-30') {
    items.push({
      id: 'up-tv-mygo-avemujica-2027',
      kind: 'anime',
      status: today >= '2027-01-01' ? 'ongoing' : 'upcoming',
      sortDate: '2027-01-01',
      dateDisplay: '2027/01 放送予定',
      badge: 'TV ANIME',
      title: {
        'zh-CN': '续篇 TV 动画《BanG Dream! MyGO!!!!! // Ave Mujica》',
        'zh-TW': '續篇 TV 動畫《BanG Dream! MyGO!!!!! // Ave Mujica》',
        ja: '続編TVアニメ『BanG Dream! MyGO!!!!! // Ave Mujica』',
        en: 'Sequel TV Anime "BanG Dream! MyGO!!!!! // Ave Mujica"',
        ko: '속편 TV 애니메이션 『BanG Dream! MyGO!!!!! // Ave Mujica』',
      },
      subtitle: {
        'zh-CN': 'Ave Mujica 4th Single《Vertigo》担任 OP 主题曲，延续剧场版《prima aurora》后的新章。',
        'zh-TW': 'Ave Mujica 4th Single《Vertigo》擔任 OP 主題曲，延續劇場版《prima aurora》後的新章。',
        ja: 'Ave Mujica 4th Single『Vertigo』がOP主題歌に決定。劇場版『prima aurora』の先へ。',
        en: 'Opening theme "Vertigo" by Ave Mujica; continues the story after theatrical film "prima aurora".',
        ko: 'Ave Mujica 4th Single 『Vertigo』가 OP 테마로 확정. 극장판 『prima aurora』 이후의 신장.',
      },
      to: '/profile?tab=anime&ep=tv-mygo-avemujica-2027',
      officialUrl: 'https://bang-dream.com/',
    });
  }

  // Sort: ongoing first (by end/start date), then upcoming ascending by sortDate
  return items.sort((a, b) => {
    if (a.status !== b.status) return a.status === 'ongoing' ? -1 : 1;
    return a.sortDate.localeCompare(b.sortDate);
  });
}

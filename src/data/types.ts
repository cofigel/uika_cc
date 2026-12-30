export type Lang = 'zh-CN' | 'zh-TW' | 'ja' | 'en' | 'ko';
export type PersonaMode = 'doloris' | 'uika';
export type ServerRegion = 'TW' | 'JP' | 'KR' | 'EN';

export const LANG_FALLBACK_ORDER: Record<Lang, readonly Lang[]> = {
  'zh-CN': ['zh-CN', 'zh-TW', 'ja', 'en', 'ko'],
  'zh-TW': ['zh-TW', 'zh-CN', 'ja', 'en', 'ko'],
  ja: ['ja', 'en', 'zh-CN', 'zh-TW', 'ko'],
  en: ['en', 'ja', 'zh-CN', 'zh-TW', 'ko'],
  ko: ['ko', 'en', 'ja', 'zh-TW', 'zh-CN'],
};

export function detectBrowserLang(): Lang {
  if (typeof navigator === 'undefined') return 'ja';
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : navigator.language
        ? [navigator.language]
        : [];
  for (const raw of candidates) {
    const tag = String(raw || '').trim().toLowerCase().replace(/_/g, '-');
    if (!tag) continue;
    if (tag === 'ko' || tag.startsWith('ko-')) return 'ko';
    if (tag === 'ja' || tag.startsWith('ja-')) return 'ja';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
    if (tag === 'zh' || tag.startsWith('zh-')) {
      if (tag.includes('hant') || tag.includes('-tw') || tag.includes('-hk') || tag.includes('-mo')) {
        return 'zh-TW';
      }
      return 'zh-CN';
    }
  }
  return 'ja';
}

export type LocalizedText = Partial<Record<Lang, string>>;

export function pickText(val: string | LocalizedText | undefined | null, lang: Lang): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  for (const code of LANG_FALLBACK_ORDER[lang]) {
    const hit = val[code];
    if (hit) return hit;
  }
  return Object.values(val).find(Boolean) || '';
}

export interface GoodsItem {
  id: string;
  sortOrder: number;
  era: string;
  category: string;
  itemType: string;
  itemTypeLabel: string;
  badge: string;
  charTag: string;
  title: string;
  priceText: string;
  priceNum: number;
  types: string;
  size: string;
  releaseDate: string;
  officialUrl: string;
  imageUrl: string;
  desc: string;
  /** Optional 5-language search keywords (CN/TW/JA/EN/KO) for instant cross-locale lookup */
  searchAliases?: string;
}

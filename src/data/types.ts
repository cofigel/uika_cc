export type Lang = 'zh-CN' | 'zh-TW' | 'ja' | 'en';
export type PersonaMode = 'doloris' | 'uika';
export type ServerRegion = 'TW' | 'JP' | 'KR' | 'EN';

export type LocalizedText = Partial<Record<Lang, string>> & { 'zh-CN'?: string; ja?: string; en?: string };

export function pickText(val: string | LocalizedText | undefined | null, lang: Lang): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val['zh-CN'] || val.ja || val.en || Object.values(val)[0] || '';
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
}

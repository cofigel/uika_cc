import type { Lang } from '../../data/types';
import type { UiMessages } from './schema';
import { zhCN } from './zh-CN';
import { zhTW } from './zh-TW';
import { ja } from './ja';
import { en } from './en';
import { ko } from './ko';

export type { UiMessages } from './schema';

export const LANG_OPTIONS: { value: Lang; label: string }[] = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'ja', label: '日本語' },
  { value: 'en', label: 'English' },
  { value: 'ko', label: '한국어' },
];

export const UI_MESSAGES: Record<Lang, UiMessages> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  en,
  ko,
};

export function formatMessage(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  );
}

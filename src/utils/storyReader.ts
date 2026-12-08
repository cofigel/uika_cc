import type { I18nMap } from '../data/moenotes';

const ASSET_HOST = 'https://assets.bdon.moe';

const BLANK_STAGES = new Set(['adv_bkg_stage_000217', 'adv_bkg_stage_000218', 'adv_bkg_stage_000333']);

export interface ParsedStoryItem {
  index: number;
  kind: 'dialogue' | 'telop' | 'background' | 'still' | 'chat';
  speaker: I18nMap;
  speakerModel?: string;
  text: I18nMap;
  voiceUrl?: string;
  imageUrl?: string;
}

export interface LoadedStoryScript {
  scriptName: string;
  region: string;
  items: ParsedStoryItem[];
  backgrounds: string[];
  stills: string[];
  bgmUrl: string;
}

const scriptCache = new Map<string, Promise<LoadedStoryScript>>();

function encodeSegs(str: string): string {
  return str
    .split('/')
    .filter(Boolean)
    .map((s) => encodeURIComponent(s))
    .join('/');
}

function buildAssetUrl(key: string, fileName: string, region: string): string {
  const reg = region ? `/${encodeURIComponent(region)}` : '';
  return `${ASSET_HOST}${reg}/ja/${encodeSegs(key)}/${encodeURIComponent(fileName)}`;
}

function stripRichTags(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<ruby=([^>]+)>([^<]*)<\/ruby>/gi, '$2($1)')
    .replace(/<\/?[^>]+>/g, '')
    .replace(/\u00a0/g, ' ')
    .trim();
}

interface RawTextRow {
  _id?: string;
  _japanese?: string;
  _english?: string;
  _traditionalChinese?: string;
  _simplifiedChinese?: string;
  _korean?: string;
}

interface RawEpisodeRow {
  _index?: number;
  _command?: number;
  _targetName?: string;
  _targetAssetName?: string;
  _targetTextIDs?: string[];
  _advTextID?: string;
  _voiceIDs?: Array<string | number>;
  _bgmID?: string | number;
}

interface RawSoundRow {
  _id?: string | number;
  _soundCueSheetID?: string | number;
  _cueName?: string;
}

interface RawCueSheetRow {
  _id?: string | number;
  _cueSheetName?: string;
}

function rowToI18n(row: RawTextRow | undefined): I18nMap {
  if (!row) return { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' };
  const ja = stripRichTags(row._japanese);
  const zhCN = stripRichTags(row._simplifiedChinese) || ja;
  const zhTW = stripRichTags(row._traditionalChinese) || zhCN || ja;
  const en = stripRichTags(row._english) || ja;
  const ko = stripRichTags(row._korean) || en || ja;
  return { 'zh-CN': zhCN, 'zh-TW': zhTW, ja, en, ko };
}

async function fetchStoryTableWithFallback<T>(
  scriptName: string,
  table: 'Episode' | 'Text' | 'Sound' | 'SoundCueSheet',
  preferredRegion: string
): Promise<{ rows: T[]; resolvedRegion: string }> {
  const name = `${scriptName}-${table}`;
  const key = `Adv/Episode/${scriptName}/${name}`;
  const file = `${name}.json`;
  const regionsToTry = preferredRegion === 'jp' ? ['jp', ''] : ['', 'jp'];

  let lastErr: unknown = null;
  for (const reg of regionsToTry) {
    try {
      const res = await fetch(buildAssetUrl(key, file, reg));
      if (res.ok) {
        const data = (await res.json()) as { _allData?: T[] };
        return { rows: Array.isArray(data._allData) ? data._allData : [], resolvedRegion: reg };
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error(`Story table unavailable: ${scriptName}-${table}`);
}

export function loadStoryScript(scriptName: string, preferredRegion = ''): Promise<LoadedStoryScript> {
  const cacheKey = `${preferredRegion}:${scriptName}`;
  const existing = scriptCache.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    const epRes = await fetchStoryTableWithFallback<RawEpisodeRow>(scriptName, 'Episode', preferredRegion);
    const region = epRes.resolvedRegion;
    const [txtRes, sndRes, sheetRes] = await Promise.all([
      fetchStoryTableWithFallback<RawTextRow>(scriptName, 'Text', region),
      fetchStoryTableWithFallback<RawSoundRow>(scriptName, 'Sound', region).catch(() => ({ rows: [] as RawSoundRow[], resolvedRegion: region })),
      fetchStoryTableWithFallback<RawCueSheetRow>(scriptName, 'SoundCueSheet', region).catch(() => ({
        rows: [] as RawCueSheetRow[],
        resolvedRegion: region,
      })),
    ]);

    const textMap = new Map(txtRes.rows.map((r) => [String(r._id || ''), r]));
    const soundMap = new Map(sndRes.rows.map((r) => [String(r._id || ''), r]));
    const sheetMap = new Map(sheetRes.rows.map((r) => [String(r._id || ''), r]));

    // Map model targetName -> speaker text IDs
    const modelSpeakers = new Map<string, string[]>();
    for (const r of epRes.rows) {
      if (r._command === 2 && r._targetName && r._targetTextIDs?.length && !modelSpeakers.has(r._targetName)) {
        modelSpeakers.set(r._targetName, r._targetTextIDs);
      }
    }

    const joinTextIds = (ids: string[] | undefined): I18nMap => {
      if (!ids || ids.length === 0) return { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' };
      const maps = ids.map((id) => rowToI18n(textMap.get(id)));
      return {
        'zh-CN': maps.map((m) => m['zh-CN']).filter(Boolean).join(' · '),
        'zh-TW': maps.map((m) => m['zh-TW']).filter(Boolean).join(' · '),
        ja: maps.map((m) => m.ja).filter(Boolean).join('・'),
        en: maps.map((m) => m.en).filter(Boolean).join(' & '),
        ko: maps.map((m) => m.ko || m.en || m.ja).filter(Boolean).join(' · '),
      };
    };

    const items: ParsedStoryItem[] = [];
    const backgrounds = new Set<string>();
    const stills = new Set<string>();
    let bgmUrl = '';
    let shownStill = '';

    for (const [idx, row] of epRes.rows.entries()) {
      if (!bgmUrl && row._bgmID) {
        const sheet = sheetMap.get(String(row._bgmID));
        if (sheet?._cueSheetName) {
          bgmUrl = buildAssetUrl(`Cri/Sound/${sheet._cueSheetName}`, `${sheet._cueSheetName}.m4a`, region);
        }
      }

      const cmd = row._command;
      if (cmd === 25 && row._targetAssetName) {
        const stageName = row._targetAssetName.split('/').filter(Boolean).pop() || '';
        if (stageName && !BLANK_STAGES.has(stageName)) {
          const url = buildAssetUrl(`Adv/Stage/${stageName}/data/${stageName}`, `${stageName}.webp`, region);
          backgrounds.add(url);
          items.push({
            index: idx,
            kind: 'background',
            speaker: { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' },
            text: { 'zh-CN': stageName, 'zh-TW': stageName, ja: stageName, en: stageName, ko: stageName },
            imageUrl: url,
          });
        }
      } else if (cmd === 30 && row._targetAssetName) {
        if (row._targetAssetName === shownStill) {
          shownStill = '';
          continue;
        }
        shownStill = row._targetAssetName;
        const clean = row._targetAssetName.replace(/^\/+|\/+$/g, '').replace(/\.png$/i, '');
        const parts = clean.split('/').filter(Boolean);
        const assetName = parts.at(-1) || '';
        const dir = parts.slice(0, -1).join('/');
        if (assetName && dir) {
          const url = buildAssetUrl(`Adv/Still/${dir}/data/${assetName}`, `${assetName}.webp`, region);
          stills.add(url);
          items.push({
            index: idx,
            kind: 'still',
            speaker: { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' },
            text: { 'zh-CN': assetName, 'zh-TW': assetName, ja: assetName, en: assetName, ko: assetName },
            imageUrl: url,
          });
        }
      } else if (cmd === 20 && row._advTextID) {
        const text = rowToI18n(textMap.get(row._advTextID));
        if (text.ja || text['zh-CN']) {
          items.push({
            index: idx,
            kind: 'telop',
            speaker: { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' },
            text,
          });
        }
      } else if ((cmd === 2 || cmd === 28 || cmd === 37 || cmd === 65) && row._advTextID) {
        const text = rowToI18n(textMap.get(row._advTextID));
        if (!text.ja && !text['zh-CN']) continue;
        const spkIds = row._targetTextIDs?.length ? row._targetTextIDs : modelSpeakers.get(row._targetName || '');
        const speaker = joinTextIds(spkIds);

        let voiceUrl = '';
        if (row._voiceIDs && row._voiceIDs.length > 0) {
          const snd = soundMap.get(String(row._voiceIDs[0]));
          const sh = snd ? sheetMap.get(String(snd._soundCueSheetID)) : undefined;
          if (snd?._cueName && sh?._cueSheetName) {
            voiceUrl = buildAssetUrl(`Cri/Sound/${sh._cueSheetName}`, `${snd._cueName}.m4a`, region);
          }
        }

        items.push({
          index: idx,
          kind: cmd === 37 || cmd === 65 ? 'chat' : 'dialogue',
          speaker,
          speakerModel: row._targetName || '',
          text,
          voiceUrl,
        });
      }
    }

    return {
      scriptName,
      region,
      items,
      backgrounds: [...backgrounds],
      stills: [...stills],
      bgmUrl,
    };
  })();

  scriptCache.set(cacheKey, promise);
  return promise;
}

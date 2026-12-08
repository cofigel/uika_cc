#!/usr/bin/env node
/**
 * Sync 100% authentic BanG Dream! Our Notes (StarMoe-org/moenotes-masterdata + assets.bdon.moe)
 * data, images, audio, stories, cards, band gear, items, events, gachas, campaigns, and voices
 * for Misumi Uika / Doloris (Character ID 6, Band ID 2 = Ave Mujica) into src/data/moenotes-*.json.
 *
 * Usage:
 *   npm run sync:data
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_SRC = path.join(ROOT, 'data_source', 'moenotes-masterdata');
const JP_DIR = path.join(DATA_SRC, 'jp');
const HK_DIR = path.join(DATA_SRC, 'hk-tw-mo');
const EN_DIR = path.join(DATA_SRC, 'en');
const KR_DIR = path.join(DATA_SRC, 'kr');
const OUT_DIR = path.join(ROOT, 'src', 'data');

const UIKA_ID = 6;
const MUJICA_BAND_ID = 2;
const MUJICA_CHAR_IDS = new Set([6, 7, 8, 9, 10]);
const ASSET_HOST = 'https://assets.bdon.moe';
const UI_ASSET_HOST = 'https://bdon.moe/assets';

function readTable(dir, filename) {
  const full = path.join(dir, filename);
  if (!fs.existsSync(full)) return [];
  const raw = JSON.parse(fs.readFileSync(full, 'utf8'));
  return Array.isArray(raw?._allData) ? raw._allData : [];
}

function encodePathSegments(str) {
  return str
    .split('/')
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

function releaseFileUrl(key, fileName, lang = 'ja', region = '') {
  const regPrefix = region ? `/${encodeURIComponent(region)}` : '';
  return `${ASSET_HOST}${regPrefix}/${encodeURIComponent(lang)}/${encodePathSegments(key)}/${encodeURIComponent(fileName)}`;
}

function assetWebpUrl(assetPath, lang = 'ja', region = '') {
  if (!assetPath) return '';
  const clean = assetPath
    .trim()
    .replace(/^\/+/, '')
    .replace(/\.png$/i, '')
    .replace(/^(MemberCard\/\d+\/[^/]+)_atlas$/, '$1');
  const last = clean.split('/').filter(Boolean).at(-1);
  if (!last) return '';
  return releaseFileUrl(clean, `${last}.webp`, lang, region);
}

// Merge 5-language MasterText across hk-tw-mo + en + kr + jp
const jpTexts = new Map(readTable(JP_DIR, 'MasterText.json').map((r) => [r._id, r]));
const hkTexts = new Map(readTable(HK_DIR, 'MasterText.json').map((r) => [r._id, r]));
const enTexts = new Map(readTable(EN_DIR, 'MasterText.json').map((r) => [r._id, r]));
const krTexts = new Map(readTable(KR_DIR, 'MasterText.json').map((r) => [r._id, r]));

function cleanStr(s) {
  if (typeof s !== 'string') return '';
  return s
    .replace(/\u00a0/g, ' ')
    .replace(/<\/?(?:size|color|style|b|i)(?:=[^>]*)?>/gi, '')
    .trim();
}

function getI18n(textId, raw = false) {
  if (!textId) return { 'zh-CN': '', 'zh-TW': '', ja: '', en: '', ko: '' };
  const hk = hkTexts.get(textId);
  const jp = jpTexts.get(textId);
  const enRow = enTexts.get(textId);
  const kr = krTexts.get(textId);
  const norm = raw ? (v) => (typeof v === 'string' ? v.replace(/\u00a0/g, ' ').trim() : '') : cleanStr;
  const ja = norm(jp?._japanese || hk?._japanese || enRow?._japanese || kr?._japanese || '');
  const zhCN = norm(hk?._simplifiedChinese || jp?._simplifiedChinese || enRow?._simplifiedChinese || kr?._simplifiedChinese || ja);
  const zhTW = norm(hk?._traditionalChinese || jp?._traditionalChinese || zhCN || ja);
  const en = norm(enRow?._english || hk?._english || jp?._english || kr?._english || ja);
  const ko = norm(kr?._korean || hk?._korean || jp?._korean || enRow?._korean || en || ja);
  return { 'zh-CN': zhCN, 'zh-TW': zhTW, ja, en, ko };
}

// Sound lookup
const sounds = new Map(readTable(JP_DIR, 'MasterSound.json').map((r) => [r._id, r]));
const cueSheets = new Map(readTable(JP_DIR, 'MasterSoundCueSheet.json').map((r) => [r._id, r]));

function resolveAudio(soundId) {
  if (!soundId) return null;
  const s = sounds.get(soundId);
  if (!s) return null;
  const sheet = cueSheets.get(s._soundCueSheetID);
  if (!sheet?._cueSheetName || !s._cueName) return null;
  return {
    soundId,
    cueName: s._cueName,
    cueSheet: sheet._cueSheetName,
    audioUrl: releaseFileUrl(`Cri/Sound/${sheet._cueSheetName}`, `${s._cueName}.m4a`, 'ja'),
  };
}

// Characters & Bands lookup
const allChars = readTable(JP_DIR, 'MasterCharacter.json');
const charMap = new Map(allChars.map((c) => [c._id, c]));
const allBands = readTable(JP_DIR, 'MasterBand.json');
const bandMap = new Map(allBands.map((b) => [b._id, b]));

function charSummary(charId) {
  const c = charMap.get(charId);
  if (!c) {
    const fallback = `#${charId}`;
    return {
      id: charId,
      name: { 'zh-CN': fallback, 'zh-TW': fallback, ja: fallback, en: fallback, ko: fallback },
      shortName: { 'zh-CN': fallback, 'zh-TW': fallback, ja: fallback, en: fallback, ko: fallback },
      color: '#bb9955',
      faceIconUrl: '',
      thumbnailUrl: '',
      spriteUrl: '',
      casualSpriteUrl: '',
    };
  }
  return {
    id: c._id,
    bandId: c._bandID,
    name: getI18n(c._nameTextID),
    shortName: getI18n(c._shortNameTextID),
    voiceActor: getI18n(c._voiceActorTextId),
    constellation: getI18n(c._constellationTextId),
    birthday: { month: c._birthdayMonth, day: c._birthdayDay },
    color: c._mainColorCode || '#bb9955',
    part: c._bandPart || '',
    faceIconUrl: assetWebpUrl(`Character/Image/${c._id}/character_face_icon`),
    thumbnailUrl: assetWebpUrl(`Character/Image/${c._id}/character_thumbnail`),
    spriteUrl: assetWebpUrl(`Character/Image/${c._id}/character_sprite`),
    casualSpriteUrl: assetWebpUrl(`Character/Image/${c._id}/character_casual`),
  };
}

// Items lookup (for card materials, gacha tickets, event badges, exchange, items catalog)
const allItemsRaw = readTable(JP_DIR, 'MasterItem.json');
const itemMap = new Map(allItemsRaw.map((i) => [i._id, i]));

function resolveItemSummary(itemId) {
  const it = itemMap.get(itemId);
  if (!it) return null;
  const name = getI18n(it._nameTextId);
  if (!name.ja && !name['zh-CN']) return null;
  return {
    id: it._id,
    type: it._type,
    name,
    description: getI18n(it._descriptionTextId),
    imageUrl: it._imagePath ? assetWebpUrl(it._imagePath) : '',
  };
}

// =========================================================================
// 1. Character Profile, Band Assets & Costumes
// =========================================================================
const uikaRaw = charMap.get(UIKA_ID);
const mujicaBandRaw = bandMap.get(MUJICA_BAND_ID);
const bandBgm = resolveAudio(mujicaBandRaw?._bgmSoundId);

const costumeGroups = new Map(
  readTable(JP_DIR, 'MasterCharacterCostumeGroup.json')
    .filter((g) => g._characterID === UIKA_ID)
    .map((g) => [g._id, g])
);
const costumes = readTable(JP_DIR, 'MasterCharacterCostume.json')
  .filter((c) => c._characterID === UIKA_ID)
  .map((c) => {
    const grp = costumeGroups.get(c._groupID);
    const live2dModelId = (c._live2dPath || '').split('/').pop() || '';
    return {
      id: c._id,
      groupId: c._groupID,
      costumeType: c._costumeType === 1 ? 'live_low' : c._live2dPath?.includes('_live/') ? 'live' : 'story',
      isDefault: Boolean(c._isDefault),
      name: grp?._costumeNameTextId
        ? getI18n(grp._costumeNameTextId)
        : {
            'zh-CN': c._id === 6001 ? '舞台演出服 (Story)' : c._id === 6002 ? '日常服装 (Story)' : '舞台演出服 (3D/Live2D)',
            'zh-TW': c._id === 6001 ? '舞台演出服 (Story)' : c._id === 6002 ? '日常服裝 (Story)' : '舞台演出服 (3D/Live2D)',
            ja: c._id === 6001 ? 'ステージ衣装 (ADV)' : c._id === 6002 ? '私服 (ADV)' : 'ライブ衣装 (Live2D)',
            en: c._id === 6001 ? 'Stage Outfit (Story)' : c._id === 6002 ? 'Casual Outfit (Story)' : 'Stage Outfit (Live)',
            ko: c._id === 6001 ? '무대 의상 (Story)' : c._id === 6002 ? '일상복 (Story)' : '라이브 의상 (Live2D)',
          },
      iconUrl: grp?._iconPath ? assetWebpUrl(grp._iconPath) : assetWebpUrl(`Character/Image/${UIKA_ID}/character_face_icon`),
      spriteUrl:
        c._id === 6002
          ? assetWebpUrl(`Character/Image/${UIKA_ID}/character_casual`)
          : assetWebpUrl(`Character/Image/${UIKA_ID}/character_sprite`),
      live2dPath: c._live2dPath || '',
      live2dModelId,
    };
  });

const profileData = {
  id: uikaRaw._id,
  bandId: uikaRaw._bandID,
  name: getI18n(uikaRaw._nameTextID),
  shortName: getI18n(uikaRaw._shortNameTextID),
  enName: getI18n(uikaRaw._enDisplayNameTextId),
  bandPart: uikaRaw._bandPart,
  color: uikaRaw._mainColorCode,
  subColor: uikaRaw._subColorCode || '#FFFFFF',
  birthday: { month: uikaRaw._birthdayMonth, day: uikaRaw._birthdayDay },
  constellation: getI18n(uikaRaw._constellationTextId),
  voiceActor: getI18n(uikaRaw._voiceActorTextId),
  height: getI18n(uikaRaw._heightTextId),
  school: getI18n(uikaRaw._schoolTextId),
  schoolClass: getI18n(uikaRaw._schoolClassTextId),
  favoriteFood: getI18n(uikaRaw._favoriteFoodTextId),
  hobby: getI18n(uikaRaw._hobbyTextId),
  catchCopy: getI18n(uikaRaw._catchCopyTextId),
  description: getI18n(uikaRaw._descriptionTextId),
  images: {
    thumbnail: assetWebpUrl(`Character/Image/${UIKA_ID}/character_thumbnail`),
    sprite: assetWebpUrl(`Character/Image/${UIKA_ID}/character_sprite`),
    casualSprite: assetWebpUrl(`Character/Image/${UIKA_ID}/character_casual`),
    faceIcon: assetWebpUrl(`Character/Image/${UIKA_ID}/character_face_icon`),
    boardIcon: assetWebpUrl(`Character/Image/${UIKA_ID}/board_icon`),
  },
  band: {
    id: MUJICA_BAND_ID,
    name: getI18n(mujicaBandRaw?._nameTextID),
    description: getI18n(mujicaBandRaw?._descriptionTextID),
    mainColor: mujicaBandRaw?._mainColorCode || '#881144',
    bgmAudioUrl: bandBgm?.audioUrl || '',
    images: {
      logo: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_logo`),
      logoWhite: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_logo_white`),
      smallIcon: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_small_Icon`),
      smallIconWhite: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_small_icon_white`),
      roomBackground: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_room_background`),
      stageBackground: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_stage_background`),
      studioBackground: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_studio_background`),
      formationBackground: assetWebpUrl(mujicaBandRaw?._memberRarityRBackgroundAssetPath || ''),
    },
  },
  bandMembers: allChars.filter((c) => c._bandID === MUJICA_BAND_ID).map((c) => charSummary(c._id)),
  costumes,
};

// =========================================================================
// 2. Member Cards, Support Cards, Band Gear & Authentic Items
// =========================================================================
const RARITY_MAP = { 2: 'R', 3: 'SR', 4: 'SSR', 10: 'EX', 20: 'BD' };
const CARD_TYPE_MAP = {
  1: {
    code: 'Ruby',
    uiColor: 'Red',
    color: '#e14b62',
    iconUrl: `${UI_ASSET_HOST}/CardType-Red.png`,
    label: { 'zh-CN': '红宝石', 'zh-TW': '紅寶石', ja: 'ルビー', en: 'Ruby', ko: '루비' },
  },
  2: {
    code: 'Sapphire',
    uiColor: 'Blue',
    color: '#4589e6',
    iconUrl: `${UI_ASSET_HOST}/CardType-Blue.png`,
    label: { 'zh-CN': '蓝宝石', 'zh-TW': '藍寶石', ja: 'サファイア', en: 'Sapphire', ko: '사파이어' },
  },
  3: {
    code: 'Jade',
    uiColor: 'Green',
    color: '#38b27c',
    iconUrl: `${UI_ASSET_HOST}/CardType-Green.png`,
    label: { 'zh-CN': '翡翠', 'zh-TW': '翡翠', ja: 'ジェイド', en: 'Jade', ko: '제이드' },
  },
  4: {
    code: 'Amber',
    uiColor: 'Yellow',
    color: '#e6a23c',
    iconUrl: `${UI_ASSET_HOST}/CardType-Yellow.png`,
    label: { 'zh-CN': '琥珀', 'zh-TW': '琥珀', ja: 'アンバー', en: 'Amber', ko: '앰버' },
  },
  5: {
    code: 'Purple',
    uiColor: 'Purple',
    color: '#8b6ad6',
    iconUrl: `${UI_ASSET_HOST}/CardType-Purple.png`,
    label: { 'zh-CN': '紫水晶', 'zh-TW': '紫水晶', ja: 'パープル', en: 'Purple', ko: '퍼플' },
  },
};

const leaderSkills = new Map(readTable(JP_DIR, 'MasterLeaderSkill.json').map((r) => [r._id, r]));
const liveSkills = new Map(readTable(JP_DIR, 'MasterLiveSkill.json').map((r) => [r._id, r]));
const gekisouSkills = new Map(readTable(JP_DIR, 'MasterGekisouSkill.json').map((r) => [r._id, r]));
const supportSkills = new Map(readTable(JP_DIR, 'MasterSupportSkill.json').map((r) => [r._id, r]));
const gekisouSupportSkills = new Map(readTable(JP_DIR, 'MasterGekisouSupportSkill.json').map((r) => [r._id, r]));

const awakeTable = readTable(JP_DIR, 'MasterMemberCardAwake.json');
const awakeResTable = readTable(JP_DIR, 'MasterMemberCardAwakeResource.json');
const rankTable = readTable(JP_DIR, 'MasterMemberCardRank.json');
const levelLimitTable = readTable(JP_DIR, 'MasterMemberCardLevelLimit.json');
const supportRankTable = readTable(JP_DIR, 'MasterSupportCardRank.json');

const leaderSkillEffects = readTable(JP_DIR, 'MasterLeaderSkillEffect.json');
const liveSkillEffects = readTable(JP_DIR, 'MasterLiveSkillEffect.json');
const gekisouSkillEffects = readTable(JP_DIR, 'MasterGekisouSkillEffect.json');
const supportSkillEffects = readTable(JP_DIR, 'MasterSupportSkillEffect.json');
const gekisouSupportSkillEffects = readTable(JP_DIR, 'MasterGekisouSupportSkillEffect.json');
const cumCondMap = new Map(readTable(JP_DIR, 'MasterSkillCumulativeCondition.json').map((r) => [r._id, r]));
const condTable = readTable(JP_DIR, 'MasterSkillCondition.json');

function getMaxLevelEffects(table, idField, skillId) {
  const rows = table.filter((r) => r[idField] === skillId);
  if (rows.length === 0) return { maxLevel: 1, effects: [] };
  const maxLevel = rows.reduce((m, r) => Math.max(m, r._level || 1), 1);
  const atMax = rows.filter((r) => (r._level || 1) === maxLevel).sort((a, b) => a._id - b._id);
  return { maxLevel, effects: atMax };
}

function formatNum(val, fmt) {
  const n = Number(val || 0);
  if (!fmt) return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
  const m = fmt.match(/^F(\d+)$/i);
  if (m) return n.toFixed(Number(m[1]));
  return String(n);
}

function formatSkillTemplate(template, effects) {
  if (!template) return '';
  let out = template.replace(/<\/?(?:color|style|size)(?:=[^>]*)?>/gi, '');
  out = out.replace(/\{([^{}]+)\}/g, (_match, exprRaw) => {
    const expr = exprRaw.trim();
    const tern = expr.match(/^0\s*<\s*effects\[(\d+)\]\.time\s*\?\s*(.+?)\s*:\s*(.+)$/);
    if (tern) {
      const idx = Number(tern[1]);
      const t = Number(effects[idx]?._activationTimeSecond || 0);
      const branch = t > 0 ? tern[2].trim() : tern[3].trim();
      return branch
        .replace(/effects\[\d+\]\.time/g, formatNum(t, 'F1'))
        .replace(/\s*~\s*/g, '')
        .replace(/^"(.*)"$/, '$1')
        .replace(/"/g, '');
    }
    if (expr.includes('.targets[0].name')) return 'Ave Mujica';
    const tCon = expr.match(/^effects\[(\d+)\]\.tCon/);
    if (tCon) {
      const idx = Number(tCon[1]);
      const eff = effects[idx];
      const cond = condTable.find(
        (c) => c._group === eff?._skillTriggerConditionGroup && (c._values?.length > 0 || c._value > 0)
      );
      const v = cond?._values?.[0] ?? cond?._value ?? 900;
      return String(v);
    }
    const cCon = expr.match(/^effects\[(\d+)\]\.cCon\.values\[(\d+)\]/);
    if (cCon) {
      const eff = effects[Number(cCon[1])];
      const cc = cumCondMap.get(eff?._skillCumulativeConditionID);
      const val = cc?._values?.[Number(cCon[2])] ?? cc?._value ?? 10;
      return String(val);
    }
    const numMatch = expr.match(/^effects\[(\d+)\]\.(value|maxValue|time|limitCount)(?:\/(\d+))?(?::([A-Za-z0-9]+))?$/);
    if (numMatch) {
      const idx = Number(numMatch[1]);
      const field = numMatch[2];
      const div = numMatch[3] ? Number(numMatch[3]) : 1;
      const fmt = numMatch[4] || '';
      const eff = effects[idx];
      let raw = 0;
      if (field === 'value') raw = eff?._effectValue ?? 0;
      else if (field === 'maxValue') raw = eff?._maxEffectValue ?? 0;
      else if (field === 'time') raw = eff?._activationTimeSecond ?? 0;
      else if (field === 'limitCount') raw = eff?._effectLimitCount ?? 0;
      return formatNum(raw / div, fmt);
    }
    return '';
  });
  return out.replace(/\s+\n/g, '\n').trim();
}

function resolveSkill(map, effectTable, idField, id) {
  if (!id) return null;
  const s = map.get(id);
  if (!s) return null;
  const { maxLevel, effects } = getMaxLevelEffects(effectTable, idField, id);
  const rawDesc = getI18n(s._descriptionTextFormatID, true);
  const description = {
    'zh-CN': formatSkillTemplate(rawDesc['zh-CN'], effects),
    'zh-TW': formatSkillTemplate(rawDesc['zh-TW'], effects),
    ja: formatSkillTemplate(rawDesc.ja, effects),
    en: formatSkillTemplate(rawDesc.en, effects),
    ko: formatSkillTemplate(rawDesc.ko, effects),
  };
  return {
    id,
    maxLevel,
    name: getI18n(s._nameTextID),
    description,
  };
}

function calcMaxMemberStats(card) {
  const awakes = awakeTable.filter((a) => a._group === card._memberCardAwakeGroup);
  const maxAwake = awakes.reduce((best, cur) => (cur._awakeCount > (best?._awakeCount ?? -1) ? cur : best), null);
  const ranks = rankTable.filter((r) => r._group === card._memberCardRankGroup);
  const maxRank = ranks.reduce((best, cur) => (cur._rank > (best?._rank ?? -1) ? cur : best), null);
  const limits = levelLimitTable.filter((l) => l._rarity === card._rarity);
  const maxLevel = limits.reduce((m, cur) => Math.max(m, cur._limitLevel || 0), 0);

  const awakePfRate = (maxAwake?._performanceRate || 0) / 10000;
  const awakeTcRate = (maxAwake?._technicRate || 0) / 10000;
  const awakeViRate = (maxAwake?._visualRate || 0) / 10000;
  const rankPfRate = (maxRank?._performanceRate || 0) / 10000;
  const rankTcRate = (maxRank?._technicRate || 0) / 10000;
  const rankViRate = (maxRank?._visualRate || 0) / 10000;

  const pf =
    card._performancePowerMax +
    Math.floor(card._performancePowerMax * awakePfRate) +
    Math.floor(card._performancePowerMax * rankPfRate);
  const tc =
    card._technicPowerMax +
    Math.floor(card._technicPowerMax * awakeTcRate) +
    Math.floor(card._technicPowerMax * rankTcRate);
  const vi =
    card._visualPowerMax +
    Math.floor(card._visualPowerMax * awakeViRate) +
    Math.floor(card._visualPowerMax * rankViRate);
  return { maxLevel, pf, tc, vi, total: pf + tc + vi };
}

function resolveAwakeMaterials(awakeGroup) {
  const rows = awakeResTable.filter((r) => r._group === awakeGroup);
  const totals = new Map();
  for (const r of rows) {
    totals.set(r._itemId, (totals.get(r._itemId) || 0) + (r._count || 0));
  }
  const list = [];
  for (const [itemId, count] of totals.entries()) {
    const it = resolveItemSummary(itemId);
    if (it) list.push({ ...it, count });
  }
  return list;
}

const allMemberCardsRaw = readTable(JP_DIR, 'MasterMemberCard.json');
const memberCardById = new Map(allMemberCardsRaw.map((c) => [c._id, c]));

function buildMemberCardEntry(c) {
  const rarity = RARITY_MAP[c._rarity] || `R${c._rarity}`;
  const baseTotal = c._performancePowerMax + c._technicPowerMax + c._visualPowerMax;
  const gachaAudio = resolveAudio(c._gachaVoiceSoundId);
  const char = charSummary(c._characterID);
  return {
    id: c._id,
    characterId: c._characterID,
    character: char,
    assetId: c._assetID,
    rarity,
    rarityNum: c._rarity,
    rarityIconUrl: `${UI_ASSET_HOST}/RarityIcon_${rarity}.png`,
    frameUrl: `${UI_ASSET_HOST}/FrameMemberThum_${rarity}.png`,
    cardType: CARD_TYPE_MAP[c._cardType] || CARD_TYPE_MAP[5],
    name: getI18n(c._nameTextID),
    subtitle: getI18n(c._subtitleTextID),
    startAt: c._startAt || '',
    baseStats: {
      pf: c._performancePowerMax,
      tc: c._technicPowerMax,
      vi: c._visualPowerMax,
      total: baseTotal,
    },
    maxStats: calcMaxMemberStats(c),
    skills: {
      leader: resolveSkill(leaderSkills, leaderSkillEffects, '_leaderSkillID', c._leaderSkillID),
      live: resolveSkill(liveSkills, liveSkillEffects, '_liveSkillID', c._liveSkillID),
      gekisou: resolveSkill(gekisouSkills, gekisouSkillEffects, '_gekisouSkillID', c._gekisouSkillID),
    },
    awakeMaterials: resolveAwakeMaterials(c._memberCardAwakeGroup),
    gachaVoice: c._gachaVoiceTextId
      ? {
          text: getI18n(c._gachaVoiceTextId),
          audioUrl: gachaAudio?.audioUrl || '',
          cueName: gachaAudio?.cueName || '',
        }
      : null,
    images: {
      full: assetWebpUrl(`MemberCard/${c._assetID}/member_full`),
      thumbnail: assetWebpUrl(`MemberCard/${c._assetID}/member_thumbnail`),
      character: assetWebpUrl(`MemberCard/${c._assetID}/member_character`),
      background:
        c._rarity === 2
          ? assetWebpUrl(mujicaBandRaw?._memberRarityRBackgroundAssetPath || '')
          : assetWebpUrl(`MemberCard/${c._assetID}/member_background`),
      skillSprite: c._rarity >= 3 ? assetWebpUrl(`MemberCard/${c._assetID}/skill_sprite`) : '',
    },
  };
}

const memberCards = allMemberCardsRaw
  .filter((c) => c._characterID === UIKA_ID)
  .sort((a, b) => a._id - b._id)
  .map(buildMemberCardEntry);

// All Ave Mujica member cards (for authentic 5-member band formation calculator)
const bandMemberCards = allMemberCardsRaw
  .filter((c) => MUJICA_CHAR_IDS.has(c._characterID))
  .sort((a, b) => b._rarity - a._rarity || a._id - b._id)
  .map(buildMemberCardEntry);

const allSupportCardsRaw = readTable(JP_DIR, 'MasterSupportCard.json');
const supportCardById = new Map(allSupportCardsRaw.map((c) => [c._id, c]));

function buildSupportCardEntry(c) {
  const rarity = RARITY_MAP[c._rarity] || `R${c._rarity}`;
  const diaryAudio = resolveAudio(c._diarySoundId);
  const ranks = supportRankTable.filter((r) => r._group === c._supportCardRankGroup);
  const maxLimitLevel = ranks.reduce((m, r) => Math.max(m, r._limitLevel || 0), 30);
  const includesUika = Array.isArray(c._characterIDs) && c._characterIDs.includes(UIKA_ID);
  return {
    id: c._id,
    assetId: c._assetID,
    rarity,
    rarityNum: c._rarity,
    rarityIconUrl: `${UI_ASSET_HOST}/SP_CardRarityIcon_${rarity}.png`,
    frameUrl: `${UI_ASSET_HOST}/FrameSupportThum_${rarity}.png`,
    cardType: CARD_TYPE_MAP[c._cardType] || CARD_TYPE_MAP[5],
    includesUika,
    characterIds: c._characterIDs || [],
    characters: (c._characterIDs || []).map((cid) => charSummary(cid)),
    name: getI18n(c._nameTextID),
    subtitle: getI18n(c._descriptionTextID),
    diary: c._diaryTextID ? getI18n(c._diaryTextID) : null,
    diaryAudioUrl: diaryAudio?.audioUrl || '',
    startAt: c._startAt || '',
    maxLevel: maxLimitLevel,
    baseStats: {
      pf: c._performancePowerMax,
      tc: c._technicPowerMax,
      vi: c._visualPowerMax,
      total: c._performancePowerMax + c._technicPowerMax + c._visualPowerMax,
    },
    skills: {
      support1: resolveSkill(supportSkills, supportSkillEffects, '_supportSkillID', c._supportSkillId01),
      support2: resolveSkill(supportSkills, supportSkillEffects, '_supportSkillID', c._supportSkillId02),
      gekisouSupport1: resolveSkill(
        gekisouSupportSkills,
        gekisouSupportSkillEffects,
        '_gekisouSupportSkillID',
        c._gekisouSupportSkillId01
      ),
      gekisouSupport2: resolveSkill(
        gekisouSupportSkills,
        gekisouSupportSkillEffects,
        '_gekisouSupportSkillID',
        c._gekisouSupportSkillId02
      ),
    },
    images: {
      full: assetWebpUrl(`SupportCard/${c._assetID}/snap_full`),
      thumbnail: assetWebpUrl(`SupportCard/${c._assetID}/snap_thumbnail`),
      skillSprite: c._rarity >= 3 ? assetWebpUrl(`SupportCard/${c._assetID}/skill_sprite`) : '',
    },
  };
}

// Direct Uika support cards (8) + other Ave Mujica support cards (4)
const supportCards = allSupportCardsRaw
  .filter((c) => Array.isArray(c._characterIDs) && c._characterIDs.includes(UIKA_ID))
  .sort((a, b) => a._id - b._id)
  .map(buildSupportCardEntry);

const bandSupportCards = allSupportCardsRaw
  .filter((c) => Array.isArray(c._characterIDs) && c._characterIDs.some((id) => MUJICA_CHAR_IDS.has(id)))
  .sort((a, b) => b._rarity - a._rarity || a._id - b._id)
  .map(buildSupportCardEntry);

// Band Gear (MasterBandItem for Ave Mujica #201-#205)
const bandItemEffects = readTable(JP_DIR, 'MasterBandItemSkillEffect.json');
const bandItems = readTable(JP_DIR, 'MasterBandItem.json')
  .filter((b) => b._bandId === MUJICA_BAND_ID)
  .sort((a, b) => (a._displayOrder || a._id) - (b._displayOrder || b._id))
  .map((b) => {
    const effs = bandItemEffects.filter((e) => e._bandItemId === b._id);
    const minEff = effs.reduce((m, e) => (!m || e._level < m._level ? e : m), null);
    const maxEff = effs.reduce((m, e) => (!m || e._level > m._level ? e : m), null);
    const minPct = ((minEff?._effectValue || 10) / 100).toFixed(1);
    const maxPct = ((maxEff?._effectValue || 500) / 100).toFixed(1);
    const rawDesc = getI18n(b._descriptionTextId);
    const fill = (tpl, pct) => tpl.replace('{0}', pct);
    // Owner character mapping: 201=Uika(6), 202=Mutsumi(7), 203=Umiri(8), 204=Nyamu(9), 205=Sakiko(10)
    const ownerCharId = 6 + (b._id - 201);
    return {
      id: b._id,
      bandId: b._bandId,
      isUikaGear: b._id === 201,
      character: charSummary(ownerCharId),
      name: getI18n(b._nameTextId),
      minLevel: minEff?._level || 1,
      maxLevel: maxEff?._level || 50,
      minBonusPercent: Number(minPct),
      maxBonusPercent: Number(maxPct),
      description: {
        'zh-CN': fill(rawDesc['zh-CN'], maxPct),
        'zh-TW': fill(rawDesc['zh-TW'], maxPct),
        ja: fill(rawDesc.ja, maxPct),
        en: fill(rawDesc.en, maxPct),
        ko: fill(rawDesc.ko, maxPct),
      },
      imageUrl: releaseFileUrl(`Band/${b._bandId}/BandItem/${b._id}/band_item`, 'band_item.webp', 'ja'),
    };
  });

// Authentic Game Items (Ave Mujica rank-up crystals, pieces, tickets, event badges, core currencies, EX items)
const mujicaRankItemIds = new Set([
  mujicaBandRaw?._rankUpItemIdForRarityR,
  mujicaBandRaw?._rankUpItemIdForRaritySR,
  mujicaBandRaw?._rankUpItemIdForRaritySSR,
  mujicaBandRaw?._rankUpItemIdForRarityBD,
]);
const uikaMaterialIds = new Set(memberCards.flatMap((c) => c.awakeMaterials.map((m) => m.id)));
const eventItemIds = new Set(readTable(JP_DIR, 'MasterEvent.json').map((e) => e._eventItemId).filter(Boolean));

const gameItems = allItemsRaw
  .filter((it) => {
    if (!it._imagePath) return false;
    const nameJa = jpTexts.get(it._nameTextId)?._japanese || '';
    if (!nameJa || nameJa.startsWith('Item_Name_')) return false;
    if (it._id <= 15 || it._id === 34 || it._id === 35 || it._id === 48 || it._id === 49 || it._id === 50) return true;
    if (mujicaRankItemIds.has(it._id) || uikaMaterialIds.has(it._id) || eventItemIds.has(it._id)) return true;
    return /Ave Mujica|初華|ドロリス|Halloween|ハロウィン|サルタティオ|月|Virtus|prima aurora|Abracadabra/i.test(nameJa);
  })
  .sort((a, b) => (a._orderNum || a._id) - (b._orderNum || b._id))
  .map((it) => ({
    id: it._id,
    type: it._type,
    name: getI18n(it._nameTextId),
    description: getI18n(it._descriptionTextId),
    imageUrl: assetWebpUrl(it._imagePath),
    isMujicaSpecific:
      mujicaRankItemIds.has(it._id) ||
      /Ave Mujica|初華|ドロリス|Virtus|prima aurora|Abracadabra|サルタティオ/i.test(
        jpTexts.get(it._nameTextId)?._japanese || ''
      ),
  }));

// =========================================================================
// 3. All 8 Official Voice Tables (including MasterTalk Live2D Home Voices)
// =========================================================================
const CHAR_VOICE_TYPE_LABELS = {
  0: { 'zh-CN': '等级提升', 'zh-TW': '等級提升', ja: 'レベルアップ', en: 'Level Up', ko: '레벨 업' },
  1: { 'zh-CN': '觉醒/突破', 'zh-TW': '覺醒/突破', ja: '覚醒・ランクアップ', en: 'Awakening / Rank Up', ko: '각성 / 랭크 업' },
  2: { 'zh-CN': '技能提升', 'zh-TW': '技能提升', ja: 'スキルアップ', en: 'Skill Up', ko: '스킬 업' },
  3: { 'zh-CN': '演出通关', 'zh-TW': '演出通關', ja: 'ライブクリア', en: 'Live Clear', ko: '라이브 클리어' },
  4: { 'zh-CN': '高分评价', 'zh-TW': '高分評價', ja: 'ライブ評価・良', en: 'High Score Clear', ko: '라이브 평가·양호' },
  5: { 'zh-CN': '大成功 / 全连', 'zh-TW': '大成功 / 全連', ja: '大成功・フルコンボ', en: 'Great Success / FC', ko: '대성공 / 풀 콤보' },
  6: { 'zh-CN': '演出失败', 'zh-TW': '演出失敗', ja: 'ライブ失敗', en: 'Live Failed', ko: '라이브 실패' },
  7: { 'zh-CN': '主页问候', 'zh-TW': '主頁問候', ja: 'ホーム挨拶', en: 'Home Greeting', ko: '홈 인사' },
  8: { 'zh-CN': '特别语音', 'zh-TW': '特別語音', ja: 'スペシャルボイス', en: 'Special Voice', ko: '스페셜 보이스' },
  9: { 'zh-CN': '生日语音', 'zh-TW': '生日語音', ja: '誕生日ボイス', en: 'Birthday Voice', ko: '생일 보이스' },
  10: { 'zh-CN': '角色羁绊', 'zh-TW': '角色羈絆', ja: 'キャラクターランク', en: 'Character Rank', ko: '캐릭터 랭크' },
};

const TALK_CATEGORY_LABELS = {
  0: { 'zh-CN': '主页日常交谈', 'zh-TW': '主頁日常交談', ja: 'ホーム通常会話', en: 'Home Talk', ko: '홈 일상 대화' },
  1: { 'zh-CN': '时段问候', 'zh-TW': '時段問候', ja: '時間帯挨拶', en: 'Time Greeting', ko: '시간대 인사' },
  2: { 'zh-CN': '季节限定语音', 'zh-TW': '季節限定語音', ja: '季節限定トーク', en: 'Seasonal Talk', ko: '시즌 한정 토크' },
  3: { 'zh-CN': '生日祝福语音', 'zh-TW': '生日祝福語音', ja: '誕生日トーク', en: 'Birthday Talk', ko: '생일 축하 토크' },
};

const voices = [];

// (1) MasterCharacterVoice
for (const v of readTable(JP_DIR, 'MasterCharacterVoice.json').filter((r) => r._characterId === UIKA_ID)) {
  const audio = resolveAudio(v._soundId);
  voices.push({
    id: `char-${v._id}`,
    category: 'system',
    subLabel: CHAR_VOICE_TYPE_LABELS[v._type] || {
      'zh-CN': `角色语音 #${v._type}`,
      'zh-TW': `角色語音 #${v._type}`,
      ja: `ボイス #${v._type}`,
      en: `Voice #${v._type}`,
      ko: `보이스 #${v._type}`,
    },
    text: getI18n(v._textId),
    audioUrl: audio?.audioUrl || '',
    cueName: audio?.cueName || '',
    cueSheet: audio?.cueSheet || '',
  });
}

// (2) MasterTalk (Home / Menu Live2D Voices with Motion & Expression)
for (const t of readTable(JP_DIR, 'MasterTalk.json').filter(
  (r) => r._characterId === UIKA_ID || r._birthdayCharacterId === UIKA_ID
)) {
  const audio = resolveAudio(t._voiceSoundId);
  const speaker = t._characterId !== UIKA_ID ? charSummary(t._characterId) : null;
  const baseLbl = TALK_CATEGORY_LABELS[t._category] || TALK_CATEGORY_LABELS[0];
  const seasonSuffix = t._seasonStartAt ? ` (${t._seasonStartAt}~${t._seasonEndAt})` : '';
  voices.push({
    id: `talk-${t._id}`,
    category: 'home_talk',
    subLabel: speaker
      ? {
          'zh-CN': `初华生日祝贺 · ${speaker.shortName['zh-CN']}`,
          'zh-TW': `初華生日祝賀 · ${speaker.shortName['zh-TW']}`,
          ja: `初華誕生日祝い · ${speaker.shortName.ja}`,
          en: `For Uika's Birthday · ${speaker.shortName.en}`,
          ko: `우이카 생일 축하 · ${speaker.shortName.ko}`,
        }
      : {
          'zh-CN': `${baseLbl['zh-CN']}${seasonSuffix}`,
          'zh-TW': `${baseLbl['zh-TW']}${seasonSuffix}`,
          ja: `${baseLbl.ja}${seasonSuffix}`,
          en: `${baseLbl.en}${seasonSuffix}`,
          ko: `${baseLbl.ko}${seasonSuffix}`,
        },
    text: getI18n(t._textId),
    audioUrl: audio?.audioUrl || '',
    cueName: audio?.cueName || '',
    cueSheet: audio?.cueSheet || '',
    motionName: t._motionName || '',
    expressionName: t._expressionName || '',
    unlockRank: t._unlockCharacterRank || 1,
  });
}

// (3) MemberCard Gacha Voices
for (const c of memberCards) {
  if (c.gachaVoice && c.gachaVoice.audioUrl) {
    voices.push({
      id: `gacha-${c.id}`,
      category: 'gacha',
      subLabel: {
        'zh-CN': `抽卡获得 · ${c.subtitle['zh-CN']}`,
        'zh-TW': `抽卡獲得 · ${c.subtitle['zh-TW']}`,
        ja: `ガチャ獲得 · ${c.subtitle.ja}`,
        en: `Gacha · ${c.subtitle.en}`,
        ko: `가챠 획득 · ${c.subtitle.ko}`,
      },
      text: c.gachaVoice.text,
      audioUrl: c.gachaVoice.audioUrl,
      cueName: c.gachaVoice.cueName,
      cueSheet: '',
      cardId: c.id,
    });
  }
}

// (4) MasterLiveCharacter (Live Skill voice)
for (const v of readTable(JP_DIR, 'MasterLiveCharacter.json').filter((r) => r._characterID === UIKA_ID)) {
  const audio = resolveAudio(v._liveSkillVoiceSoundID);
  if (v._liveSkillVoiceTextID || audio) {
    voices.push({
      id: `liveskill-${v._id}`,
      category: 'live_skill',
      subLabel: {
        'zh-CN': '演出技能发动',
        'zh-TW': '演出技能發動',
        ja: 'ライブスキル発動',
        en: 'Live Skill Activation',
        ko: '라이브 스킬 발동',
      },
      text: getI18n(v._liveSkillVoiceTextID),
      audioUrl: audio?.audioUrl || '',
      cueName: audio?.cueName || '',
      cueSheet: audio?.cueSheet || '',
    });
  }
}

// (5) MasterLiveStartCharacterVoice
for (const v of readTable(JP_DIR, 'MasterLiveStartCharacterVoice.json').filter((r) => r._characterId === UIKA_ID)) {
  const audio = resolveAudio(v._voiceSoundId);
  voices.push({
    id: `livestart-${v._id}`,
    category: 'live_start',
    subLabel: v._unlockCharacterRank
      ? {
          'zh-CN': `开场语音 (角色等级 ${v._unlockCharacterRank})`,
          'zh-TW': `開場語音 (角色等級 ${v._unlockCharacterRank})`,
          ja: `ライブ開始 (Rank ${v._unlockCharacterRank})`,
          en: `Live Start (Rank ${v._unlockCharacterRank})`,
          ko: `라이브 시작 (Rank ${v._unlockCharacterRank})`,
        }
      : { 'zh-CN': '开场语音 (初始)', 'zh-TW': '開場語音 (初始)', ja: 'ライブ開始 (初期)', en: 'Live Start (Default)', ko: '라이브 시작 (기본)' },
    unlockRank: v._unlockCharacterRank || 0,
    text: getI18n(v._voiceTextId),
    audioUrl: audio?.audioUrl || '',
    cueName: audio?.cueName || '',
    cueSheet: audio?.cueSheet || '',
  });
}

// (6) MasterLiveGekisouVoice
for (const v of readTable(JP_DIR, 'MasterLiveGekisouVoice.json').filter((r) => r._characterID === UIKA_ID)) {
  const audio = resolveAudio(v._voiceID);
  voices.push({
    id: `gekisou-${v._id}`,
    category: 'gekisou',
    subLabel: {
      'zh-CN': `激奏演出 #${v._gekisouVoiceType + 1}`,
      'zh-TW': `激奏演出 #${v._gekisouVoiceType + 1}`,
      ja: `撃奏ボイス #${v._gekisouVoiceType + 1}`,
      en: `Gekisou Voice #${v._gekisouVoiceType + 1}`,
      ko: `격주 보이스 #${v._gekisouVoiceType + 1}`,
    },
    text: getI18n(v._voiceTextID),
    audioUrl: audio?.audioUrl || '',
    cueName: audio?.cueName || '',
    cueSheet: audio?.cueSheet || '',
  });
}

// (7) MasterLiveDialogueCommon
for (const v of readTable(JP_DIR, 'MasterLiveDialogueCommon.json').filter((r) => r._characterID === UIKA_ID)) {
  const audio = resolveAudio(v._comboVoiceSoundID);
  voices.push({
    id: `livecommon-${v._id}`,
    category: 'live_combo',
    subLabel: {
      'zh-CN': `连击互动 #${v._dialogueCallType}`,
      'zh-TW': `連擊互動 #${v._dialogueCallType}`,
      ja: `コンボ掛け合い #${v._dialogueCallType}`,
      en: `Combo Call #${v._dialogueCallType}`,
      ko: `콤보 대화 #${v._dialogueCallType}`,
    },
    text: getI18n(v._comboVoiceTextID),
    audioUrl: audio?.audioUrl || '',
    cueName: audio?.cueName || '',
    cueSheet: audio?.cueSheet || '',
  });
}

// (8) MasterLiveDialogueFixedPair
for (const v of readTable(JP_DIR, 'MasterLiveDialogueFixedPair.json').filter(
  (r) => r._characterID01 === UIKA_ID || r._characterID02 === UIKA_ID
)) {
  const isFirst = v._characterID01 === UIKA_ID;
  const uikaTextId = isFirst ? v._character01ComboVoiceTextID : v._character02ComboVoiceTextID;
  const uikaSoundId = isFirst ? v._character01ComboVoiceSoundID : v._character02ComboVoiceSoundID;
  const partnerId = isFirst ? v._characterID02 : v._characterID01;
  const partnerTextId = isFirst ? v._character02ComboVoiceTextID : v._character01ComboVoiceTextID;
  const partnerSoundId = isFirst ? v._character02ComboVoiceSoundID : v._character01ComboVoiceSoundID;

  const uikaAudio = resolveAudio(uikaSoundId);
  const partnerAudio = resolveAudio(partnerSoundId);
  const partner = charSummary(partnerId);

  voices.push({
    id: `pair-${v._id}`,
    category: 'live_pair',
    subLabel: {
      'zh-CN': `双人互动 · ${partner.name['zh-CN']}`,
      'zh-TW': `雙人互動 · ${partner.name['zh-TW']}`,
      ja: `ペア掛け合い · ${partner.name.ja}`,
      en: `Pair Dialogue · ${partner.name.en}`,
      ko: `페어 대화 · ${partner.name.ko}`,
    },
    text: getI18n(uikaTextId),
    audioUrl: uikaAudio?.audioUrl || '',
    cueName: uikaAudio?.cueName || '',
    cueSheet: uikaAudio?.cueSheet || '',
    partner: {
      id: partner.id,
      name: partner.name,
      faceIconUrl: partner.faceIconUrl,
      text: getI18n(partnerTextId),
      audioUrl: partnerAudio?.audioUrl || '',
      role: isFirst ? 'reply' : 'lead',
    },
  });
}

// =========================================================================
// 4. All 26 Real Ave Mujica Songs (with Playable .m4a Previews & Full Tracks)
// =========================================================================
const scoreMap = new Map(readTable(JP_DIR, 'MasterLiveMusicScore.json').map((s) => [s._id, s]));
const allMusicRaw = readTable(JP_DIR, 'MasterLiveMusic.json');
const musicById = new Map(allMusicRaw.map((m) => [m._id, m]));

function pickChart(scoreId) {
  const s = scoreMap.get(scoreId);
  if (!s) return null;
  return {
    level: s._musicScoreDisplayLevel ?? s._musicScoreLevel ?? 0,
    notes: s._fullComboCount ?? 0,
  };
}

const songs = allMusicRaw
  .filter((m) => Array.isArray(m._bandIDs) && m._bandIDs.includes(MUJICA_BAND_ID))
  .sort((a, b) => (a._sortOrder || a._id) - (b._sortOrder || b._id))
  .map((m) => {
    const fullAudio = resolveAudio(m._musicSoundID);
    const previewAudio = resolveAudio(m._jingleSoundID);
    return {
      id: m._id,
      musicType: m._musicType === 2 ? 'cover' : 'original',
      title: getI18n(m._titleTextID),
      lyricist: getI18n(m._lyricistTextID),
      composer: getI18n(m._composerTextID),
      arranger: getI18n(m._arrangerTextID),
      vocals: (m._vocalCharacterIDs || []).map((cid) => charSummary(cid)),
      startAt: m._startAt || '',
      defaultUnlock: Boolean(m._defaultUnlock),
      jacketAssetName: m._jacketAssetName || '',
      jacketUrl: m._jacketAssetName
        ? releaseFileUrl(`Image/Jacket/${m._jacketAssetName}`, `${m._jacketAssetName}.webp`, 'ja')
        : '',
      previewAudioUrl: previewAudio?.audioUrl || fullAudio?.audioUrl || '',
      fullAudioUrl: fullAudio?.audioUrl || previewAudio?.audioUrl || '',
      charts: {
        easy: pickChart(m._easyID),
        normal: pickChart(m._normalID),
        hard: pickChart(m._hardID),
        expert: pickChart(m._expertID),
      },
    };
  });

// =========================================================================
// 5. Extras: Stamps, Comics, ALL Degrees, Backgrounds, Stories, Events, Gachas, Campaigns
// =========================================================================
const stamps = readTable(JP_DIR, 'MasterStamp.json')
  .filter((s) => Array.isArray(s._characterIds) && s._characterIds.some((id) => MUJICA_CHAR_IDS.has(id)))
  .map((s) => ({
    id: s._id,
    includesUika: s._characterIds.includes(UIKA_ID),
    characterIds: s._characterIds,
    name: getI18n(s._nameTextId),
    imageUrl: assetWebpUrl(s._stampAsset),
    startAt: s._startAt || '',
    initialOwnership: Boolean(s._isInitialOwnership),
  }));

const comics = readTable(JP_DIR, 'MasterLoadingComics.json')
  .filter((c) => Array.isArray(c._characterIds) && c._characterIds.some((id) => MUJICA_CHAR_IDS.has(id)))
  .map((c) => ({
    id: c._id,
    includesUika: c._characterIds.includes(UIKA_ID),
    characterIds: c._characterIds,
    characters: c._characterIds.map((cid) => charSummary(cid)),
    asset: c._imageAsset,
    imageUrl: releaseFileUrl(`Image/Comic/${c._imageAsset}`, `${c._imageAsset}.webp`, 'ja'),
    startAt: c._startAt || '',
  }));

const degrees = readTable(JP_DIR, 'MasterDegree.json')
  .filter((d) => {
    const ids = d._characterIds || [];
    if (ids.includes(UIKA_ID)) return true;
    const nameJa = jpTexts.get(d._nameTextId)?._japanese || '';
    const descJa = jpTexts.get(d._descriptionTextId)?._japanese || '';
    return /初華|ドロリス|Ave Mujica|サルタティオ|HalloweenSnap/i.test(`${nameJa} ${descJa}`);
  })
  .map((d) => ({
    id: d._id,
    includesUika: (d._characterIds || []).includes(UIKA_ID) || /初華|ドロリス/.test(jpTexts.get(d._nameTextId)?._japanese || ''),
    name: getI18n(d._nameTextId),
    description: getI18n(d._descriptionTextId),
    imageUrl: assetWebpUrl(d._imagePath),
    characterIds: d._characterIds || [],
  }));

const bandBackgrounds = [
  {
    id: -201,
    isBandScene: true,
    name: {
      'zh-CN': 'Ave Mujica 乐队空间背景',
      'zh-TW': 'Ave Mujica 樂團空間背景',
      ja: 'Ave Mujica ルーム背景',
      en: 'Ave Mujica Band Room',
      ko: 'Ave Mujica 밴드 룸 배경',
    },
    description: {
      'zh-CN': 'Our Notes 游戏内 Ave Mujica 专属房间场景背景 (Band/2/band_room_background)',
      'zh-TW': 'Our Notes 遊戲內 Ave Mujica 專屬房間場景背景',
      ja: 'ゲーム内 Ave Mujica 専用ルーム背景',
      en: 'Official Ave Mujica band room scene in Our Notes',
      ko: 'Our Notes 인게임 Ave Mujica 전용 밴드 룸 배경',
    },
    imageUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_room_background`),
    thumbnailUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_room_background`),
  },
  {
    id: -202,
    isBandScene: true,
    name: {
      'zh-CN': 'Ave Mujica 演出舞台背景',
      'zh-TW': 'Ave Mujica 演出舞台背景',
      ja: 'Ave Mujica ステージ背景',
      en: 'Ave Mujica Live Stage',
      ko: 'Ave Mujica 라이브 스테이지 배경',
    },
    description: {
      'zh-CN': 'Our Notes 游戏内 Ave Mujica 专属假面舞会舞台背景 (Band/2/band_stage_background)',
      'zh-TW': 'Our Notes 遊戲內 Ave Mujica 專屬假面舞會舞台背景',
      ja: 'ゲーム内 Ave Mujica 専用ステージ背景',
      en: 'Official Ave Mujica masquerade stage scene in Our Notes',
      ko: 'Our Notes 인게임 Ave Mujica 전용 가면무도회 스테이지 배경',
    },
    imageUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_stage_background`),
    thumbnailUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_stage_background`),
  },
  {
    id: -203,
    isBandScene: true,
    name: {
      'zh-CN': 'Ave Mujica 录音练习室背景',
      'zh-TW': 'Ave Mujica 錄音練習室背景',
      ja: 'Ave Mujica スタジオ背景',
      en: 'Ave Mujica Studio',
      ko: 'Ave Mujica 스튜디오 배경',
    },
    description: {
      'zh-CN': 'Our Notes 游戏内 Ave Mujica 专属排练室背景 (Band/2/band_studio_background)',
      'zh-TW': 'Our Notes 遊戲內 Ave Mujica 專屬排練室背景',
      ja: 'ゲーム内 Ave Mujica 専用スタジオ背景',
      en: 'Official Ave Mujica studio rehearsal background in Our Notes',
      ko: 'Our Notes 인게임 Ave Mujica 전용 리허설 스튜디오 배경',
    },
    imageUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_studio_background`),
    thumbnailUrl: assetWebpUrl(`Band/${MUJICA_BAND_ID}/band_studio_background`),
  },
];

const backgrounds = [
  ...bandBackgrounds,
  ...readTable(JP_DIR, 'MasterBackground.json').map((b) => ({
    id: b._id,
    isBandScene: false,
    name: getI18n(b._nameTextId),
    description: getI18n(b._descriptionTextId),
    imageUrl: assetWebpUrl(b._assetPath),
    thumbnailUrl: assetWebpUrl(b._thumbnailAssetPath || b._assetPath),
  })),
];

// Stories: Main Chapters, Event Chapters, Friendship Episodes, HomeSpot Tap Talks, Live Result Talks
const advMap = new Map(readTable(JP_DIR, 'MasterAdv.json').map((a) => [a._id, a]));
const advPlayTimeMap = new Map(readTable(JP_DIR, 'MasterAdvPlayTime.json').map((p) => [p._advId ?? p._id, p._playTime || 0]));
const homeSpotMap = new Map(readTable(JP_DIR, 'MasterHomeSpot.json').map((s) => [s._id, s]));

const allChapters = readTable(JP_DIR, 'MasterStoryChapter.json');
const allEpisodes = readTable(JP_DIR, 'MasterStoryEpisode.json');

const storyChapters = allChapters
  .filter((ch) => ch._bandId === MUJICA_BAND_ID || (Array.isArray(ch._mainCharacterIds) && ch._mainCharacterIds.includes(UIKA_ID)))
  .map((ch) => {
    const isEvent = ch._id >= 6;
    const region = ch._id >= 9 ? 'jp' : '';
    return {
      id: ch._id,
      category: isEvent ? 'event' : 'main',
      bandId: ch._bandId,
      name: getI18n(ch._nameTextId),
      description: getI18n(ch._descriptionTextId),
      startAt: ch._startAt || '',
      bannerUrl: ch._banner ? assetWebpUrl(`Story/Banner/Chapter/${ch._banner}`, 'ja', region) : '',
      imageUrl: ch._image ? assetWebpUrl(`Story/Image/Chapter/${ch._image}`, 'ja', region) : '',
      episodes: allEpisodes
        .filter((ep) => ep._chapterId === ch._id)
        .sort((a, b) => a._episodeNumber - b._episodeNumber)
        .map((ep) => {
          const adv = advMap.get(ep._advId);
          return {
            id: ep._id,
            advId: ep._advId,
            scriptName: adv?._advEpisodeAsset || '',
            scriptRegion: region,
            number: ep._episodeNumber,
            title: adv?._titleTextId ? getI18n(adv._titleTextId) : getI18n(ep._descriptionTextId),
            description: getI18n(ep._descriptionTextId),
            imageUrl: ep._image ? assetWebpUrl(`Story/Image/Episode/${ep._image}`, 'ja', region) : '',
            bannerUrl: ep._banner ? assetWebpUrl(`Story/Banner/Episode/${ep._banner}`, 'ja', region) : '',
            playTime: advPlayTimeMap.get(ep._advId) || 0,
            isAnother: Boolean(ep._isAnotherEpisode),
            isExtra: Boolean(ep._isExtraEpisode),
          };
        }),
    };
  });

const friendships = readTable(JP_DIR, 'MasterCharacterFriendship.json').filter(
  (f) => f._masterCharacterIdA === UIKA_ID || f._masterCharacterIdB === UIKA_ID
);
const friendshipIdMap = new Map(friendships.map((f) => [f._id, f]));
const friendshipEpisodes = readTable(JP_DIR, 'MasterStoryFriendshipEpisode.json')
  .filter((ep) => friendshipIdMap.has(ep._characterFriendshipId))
  .map((ep) => {
    const f = friendshipIdMap.get(ep._characterFriendshipId);
    const partnerId = f._masterCharacterIdA === UIKA_ID ? f._masterCharacterIdB : f._masterCharacterIdA;
    const adv = advMap.get(ep._advId);
    return {
      id: ep._id,
      advId: ep._advId,
      scriptName: adv?._advEpisodeAsset || '',
      scriptRegion: '',
      friendshipId: ep._characterFriendshipId,
      episodeNumber: ep._episodeNumber,
      unlockLevel: ep._unlockCharacterFriendshipLevel,
      title: adv?._titleTextId ? getI18n(adv._titleTextId) : null,
      bannerUrl: ep._banner ? assetWebpUrl(`Story/Banner/Episode/${ep._banner}`) : '',
      partner: charSummary(partnerId),
    };
  })
  .sort((a, b) => a.partner.id - b.partner.id || a.episodeNumber - b.episodeNumber);

// Home Spot Tap Talks & After-Live Short Episodes featuring Uika (#6)
const homeSpotTalks = readTable(JP_DIR, 'MasterStoryHomeSpotTapTalkEpisode.json')
  .filter((ep) => ep._characterId === UIKA_ID)
  .map((ep) => {
    const adv = advMap.get(ep._advId);
    const spot = homeSpotMap.get(ep._spotId);
    const spotName = spot?._nameTextId ? getI18n(spot._nameTextId) : { 'zh-CN': '街角区域', 'zh-TW': '街角區域', ja: 'エリア会話', en: 'Area Spot', ko: '에어리어 대화' };
    return {
      id: `spot-${ep._id}`,
      kind: 'spot',
      advId: ep._advId,
      scriptName: adv?._advEpisodeAsset || '',
      scriptRegion: ep._advId >= 11000 ? 'jp' : '',
      title: adv?._titleTextId ? getI18n(adv._titleTextId) : spotName,
      subLabel: spotName,
      characters: [charSummary(UIKA_ID)],
    };
  });

const liveResultTalks = readTable(JP_DIR, 'MasterStoryLiveResultEpisode.json')
  .filter((ep) => Array.isArray(ep._characterIds) && ep._characterIds.includes(UIKA_ID))
  .map((ep) => {
    const adv = advMap.get(ep._advId);
    const chars = (ep._characterIds || []).map((cid) => charSummary(cid));
    return {
      id: `liveresult-${ep._id}`,
      kind: 'live_result',
      advId: ep._advId,
      scriptName: adv?._advEpisodeAsset || '',
      scriptRegion: '',
      unlockLevel: ep._unlockCharacterFriendshipLevel || 0,
      title: adv?._titleTextId
        ? getI18n(adv._titleTextId)
        : {
            'zh-CN': `演出结束对话 · ${chars.map((c) => c.shortName['zh-CN']).join(' & ')}`,
            'zh-TW': `演出結束對話 · ${chars.map((c) => c.shortName['zh-TW']).join(' & ')}`,
            ja: `ライブ終了後会話 · ${chars.map((c) => c.shortName.ja).join(' & ')}`,
            en: `After-Live Talk · ${chars.map((c) => c.shortName.en).join(' & ')}`,
            ko: `라이브 종료 대화 · ${chars.map((c) => c.shortName.ko).join(' & ')}`,
          },
      subLabel: {
        'zh-CN': '演出结束互动',
        'zh-TW': '演出結束互動',
        ja: 'ライブ後掛け合い',
        en: 'After-Live Talk',
        ko: '라이브 종료 대화',
      },
      characters: chars,
    };
  });

const otherStories = [...homeSpotTalks, ...liveResultTalks];

// Events (with real Banners, Logos, Top Visuals, Bonus Characters, Pickup Cards, Featured Music & Event Item)
const eventEffects = readTable(JP_DIR, 'MasterEventEffect.json');
const eventPickups = readTable(JP_DIR, 'MasterEventPickUpCard.json');

function resolveCardBrief(resourceType, resourceId) {
  if (resourceType === 2) {
    const mc = memberCardById.get(resourceId);
    if (!mc) return null;
    const ch = charSummary(mc._characterID);
    return {
      kind: 'member',
      id: mc._id,
      rarity: RARITY_MAP[mc._rarity] || 'SR',
      name: getI18n(mc._subtitleTextID),
      characterName: ch.shortName,
      includesUika: mc._characterID === UIKA_ID,
      thumbnailUrl: assetWebpUrl(`MemberCard/${mc._assetID}/member_thumbnail`),
      fullUrl: assetWebpUrl(`MemberCard/${mc._assetID}/member_full`),
    };
  }
  if (resourceType === 3) {
    const sc = supportCardById.get(resourceId);
    if (!sc) return null;
    return {
      kind: 'support',
      id: sc._id,
      rarity: RARITY_MAP[sc._rarity] || 'SR',
      name: getI18n(sc._descriptionTextID),
      characterName: getI18n(sc._nameTextID),
      includesUika: (sc._characterIDs || []).includes(UIKA_ID),
      thumbnailUrl: assetWebpUrl(`SupportCard/${sc._assetID}/snap_thumbnail`),
      fullUrl: assetWebpUrl(`SupportCard/${sc._assetID}/snap_full`),
    };
  }
  return null;
}

const events = readTable(JP_DIR, 'MasterEvent.json')
  .sort((a, b) => b._id - a._id)
  .map((e) => {
    const name = getI18n(e._nameTextId);
    const effs = eventEffects.filter((ef) => ef._eventId === e._id);
    const bonusCharIds = [...new Set(effs.map((ef) => ef._characterId).filter(Boolean))];
    // Also infer bonus characters from pickup/member cards in effects when characterId is 0
    if (bonusCharIds.length === 0) {
      for (const ef of effs) {
        if (ef._memberCardId) {
          const mc = memberCardById.get(ef._memberCardId);
          if (mc && !bonusCharIds.includes(mc._characterID)) bonusCharIds.push(mc._characterID);
        }
      }
    }
    const pickups = eventPickups
      .filter((p) => p._eventId === e._id)
      .map((p) => resolveCardBrief(p._resourceType, p._resourceId))
      .filter(Boolean);
    const musicRaw = e._musicId ? musicById.get(e._musicId) : null;
    const evItem = e._eventItemId ? resolveItemSummary(e._eventItemId) : null;
    const isMujicaOrUika =
      e._id === 4 ||
      e._id === 5 ||
      e._storyChapterId === 9 ||
      bonusCharIds.includes(UIKA_ID) ||
      pickups.some((p) => p.includesUika);
    const reg = e._id >= 5 ? 'jp' : '';
    return {
      id: e._id,
      name,
      startAt: e._startAt || '',
      endAt: e._endAt || '',
      displayEndAt: e._displayEndAt || '',
      storyChapterId: e._storyChapterId || 0,
      isMujicaOrUika,
      bannerUrl: e._bannerAsset ? assetWebpUrl(`Image/Event/${e._bannerAsset}`, 'ja', reg) : '',
      logoUrl: e._logoAsset ? assetWebpUrl(`Image/Event/${e._logoAsset}`, 'ja', reg) : '',
      backgroundUrl: e._backgroundAsset ? assetWebpUrl(`Image/Event/${e._backgroundAsset}`, 'ja', reg) : '',
      eventItem: evItem,
      featuredSong: musicRaw
        ? {
            id: musicRaw._id,
            title: getI18n(musicRaw._titleTextID),
            jacketUrl: musicRaw._jacketAssetName
              ? releaseFileUrl(`Image/Jacket/${musicRaw._jacketAssetName}`, `${musicRaw._jacketAssetName}.webp`, 'ja', reg)
              : '',
          }
        : null,
      bonusCharacters: bonusCharIds.map((cid) => charSummary(cid)),
      pickupCards: pickups,
    };
  });

// Gachas (with real Banners, Logos, Backgrounds, Limited Flags, Ticket Icons & Pickup Cards)
const gachaViews = readTable(JP_DIR, 'MasterGachaView.json');
const gachaLots = readTable(JP_DIR, 'MasterGachaLot.json');
const gachaPrizes = readTable(JP_DIR, 'MasterGachaPrize.json');

const gachas = readTable(JP_DIR, 'MasterGacha.json')
  .sort((a, b) => b._id - a._id)
  .map((g) => {
    const ja = jpTexts.get(g._nameTextId)?._japanese || '';
    const descJa = jpTexts.get(g._descriptionTextId)?._japanese || '';
    const views = gachaViews.filter((v) => v._gachaId === g._id);
    const bgAsset = views.find((v) => v._backAssetName)?._backAssetName || '';

    // Find pickup cards from MasterGachaLot + MasterGachaPrize (_pickUpType === 1)
    const lotPrizeGroupIds = new Set(gachaLots.filter((l) => l._lotGroupId === g._lotGroupId).map((l) => l._prizeGroupId));
    const pickupPrizes = gachaPrizes.filter((p) => lotPrizeGroupIds.has(p._groupId) && p._pickUpType === 1);
    const seenCardKeys = new Set();
    const pickupCards = [];
    for (const p of pickupPrizes) {
      const key = `${p._resourceType}-${p._resourceId}`;
      if (seenCardKeys.has(key)) continue;
      seenCardKeys.add(key);
      const card = resolveCardBrief(p._resourceType, p._resourceId);
      if (card) pickupCards.push(card);
    }

    const isMujicaOrUika =
      /Ave Mujica|ドロリス|初華|Halloween|サルタティオ|ハロウィン|月|夜行|不朽|開服|リリース/i.test(`${ja} ${descJa}`) ||
      pickupCards.some((c) => c.includesUika);

    const reg = g._id >= 20 ? 'jp' : '';
    return {
      id: g._id,
      name: getI18n(g._nameTextId),
      description: getI18n(g._descriptionTextId),
      isLimited: Boolean(g._isLimited),
      isMujicaOrUika,
      startAt: g._startAt || '',
      endAt: g._endAt || '',
      bannerUrl: g._bannerAssetName ? assetWebpUrl(g._bannerAssetName, 'ja', reg) : '',
      logoUrl: g._logoAssetName ? assetWebpUrl(g._logoAssetName, 'ja', reg) : '',
      backgroundUrl: bgAsset ? assetWebpUrl(bgAsset, 'ja', reg) : '',
      ticketItem: g._gachaTicketItemId ? resolveItemSummary(g._gachaTicketItemId) : null,
      pickupCards: pickupCards.slice(0, 8),
    };
  });

// Campaigns: Season Passes, Login Bonuses, Exchanges, Home Banners & In-Game Real Live Schedule
const seasonPasses = readTable(JP_DIR, 'MasterSeasonPass.json')
  .sort((a, b) => b._id - a._id)
  .map((sp) => ({
    id: sp._id,
    name: getI18n(sp._nameTextId),
    description: getI18n(sp._descriptionTextId),
    startAt: sp._startAt || '',
    endAt: sp._endAt || '',
    bannerUrl: sp._bannerAsset ? assetWebpUrl(`SeasonPass/Banner/${sp._bannerAsset}`, 'ja', 'jp') : '',
  }));

const loginBonuses = readTable(JP_DIR, 'MasterLoginBonus.json')
  .filter((lb) => lb._sheetImageAsset)
  .sort((a, b) => b._id - a._id)
  .map((lb) => ({
    id: lb._id,
    name: getI18n(lb._nameTextID),
    startAt: lb._startAt || '',
    endAt: lb._endAt || '',
    sheetImageUrl: assetWebpUrl(lb._sheetImageAsset, 'ja', 'jp'),
    backgroundUrl: lb._backgroundImageAsset ? assetWebpUrl(lb._backgroundImageAsset, 'ja', 'jp') : '',
  }));

const exchangeProducts = readTable(JP_DIR, 'MasterExchangeProduct.json');
const exchanges = readTable(JP_DIR, 'MasterExchange.json')
  .slice(0, 12)
  .map((ex) => {
    const paymentItem = ex._paymentResourceType === 1 ? resolveItemSummary(ex._paymentResourceId) : null;
    const prods = exchangeProducts.filter((p) => p._exchangeId === ex._id).slice(0, 4);
    return {
      id: ex._id,
      name: getI18n(ex._nameTextId),
      startAt: ex._startAt || '',
      endAt: ex._endAt || '',
      bannerUrl: ex._bannerAsset ? assetWebpUrl(ex._bannerAsset, 'ja', 'jp') : '',
      paymentItem,
      productCount: exchangeProducts.filter((p) => p._exchangeId === ex._id).length,
      featuredRewards: prods
        .map((p) => (p._resourceType === 1 ? resolveItemSummary(p._resourceId) : resolveCardBrief(p._resourceType, p._resourceId)))
        .filter(Boolean)
        .map((r) => ({
          name: r.name,
          imageUrl: r.imageUrl || r.thumbnailUrl || '',
        })),
    };
  });

const realLives = readTable(JP_DIR, 'MasterRealLiveSchedule.json').map((rl) => ({
  id: rl._id,
  bandIds: rl._bandIds || [],
  bands: (rl._bandIds || []).map((bid) => getI18n(bandMap.get(bid)?._nameTextID)),
  isMujica: (rl._bandIds || []).includes(MUJICA_BAND_ID),
  readyAt: rl._readyAt || '',
  startAt: rl._startAt || '',
  endAt: rl._endAt || '',
}));

// =========================================================================
// 6. Auto-Verify & Heal Regional Asset URLs (TW /ja vs JP /jp/ja)
// =========================================================================
async function healAssetUrls(rootObj) {
  const urlSet = new Set();
  const collect = (v) => {
    if (typeof v === 'string' && v.startsWith('https://')) urlSet.add(v);
    else if (Array.isArray(v)) v.forEach(collect);
    else if (v && typeof v === 'object') Object.values(v).forEach(collect);
  };
  collect(rootObj);

  const allUrls = [...urlSet];
  const replacements = new Map();
  const broken = new Set();
  const concurrency = 24;

  for (let i = 0; i < allUrls.length; i += concurrency) {
    const batch = allUrls.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (u) => {
        try {
          const r = await fetch(u, { method: 'HEAD' });
          if (r.status === 200) return;
          // Try regional swap between /ja/ and /jp/ja/
          let alt = '';
          if (u.startsWith(`${ASSET_HOST}/ja/`)) {
            alt = u.replace(`${ASSET_HOST}/ja/`, `${ASSET_HOST}/jp/ja/`);
          } else if (u.startsWith(`${ASSET_HOST}/jp/ja/`)) {
            alt = u.replace(`${ASSET_HOST}/jp/ja/`, `${ASSET_HOST}/ja/`);
          }
          if (alt) {
            const r2 = await fetch(alt, { method: 'HEAD' });
            if (r2.status === 200) {
              replacements.set(u, alt);
              return;
            }
          }
          broken.add(u);
        } catch {
          broken.add(u);
        }
      })
    );
  }

  const rewrite = (v) => {
    if (typeof v === 'string') {
      if (replacements.has(v)) return replacements.get(v);
      if (broken.has(v)) return '';
      return v;
    }
    if (Array.isArray(v)) return v.map(rewrite);
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.entries(v).map(([k, val]) => [k, rewrite(val)]));
    }
    return v;
  };

  console.log(
    `🔍 Verified ${allUrls.length} unique asset URLs: ${allUrls.length - broken.size} HTTP 200 (${replacements.size} auto-healed to JP/TW catalog, ${broken.size} unavailable cleared)`
  );
  if (broken.size > 0) {
    for (const b of [...broken].slice(0, 10)) console.log('   ⚠️ Cleared unexported asset:', b);
  }
  return rewrite(rootObj);
}

const rawBundle = {
  profileData,
  cardsData: {
    memberCards,
    bandMemberCards,
    supportCards,
    bandSupportCards,
    bandItems,
    gameItems,
  },
  voices,
  songs,
  extrasData: {
    stamps,
    comics,
    degrees,
    backgrounds,
    storyChapters,
    friendshipEpisodes,
    otherStories,
    events,
    gachas,
    seasonPasses,
    loginBonuses,
    exchanges,
    realLives,
  },
};

const healed = await healAssetUrls(rawBundle);

fs.writeFileSync(path.join(OUT_DIR, 'moenotes-profile.json'), JSON.stringify(healed.profileData, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'moenotes-cards.json'), JSON.stringify(healed.cardsData, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'moenotes-voices.json'), JSON.stringify(healed.voices, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'moenotes-music.json'), JSON.stringify(healed.songs, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'moenotes-extras.json'), JSON.stringify(healed.extrasData, null, 2));

console.log('✅ Synced 100% authentic Our Notes MasterData & verified assets for Misumi Uika / Doloris:');
console.log(`   - Profile: ${healed.profileData.name['zh-CN']} (${healed.profileData.voiceActor['zh-CN']}) + ${healed.profileData.costumes.length} Costumes`);
console.log(
  `   - Cards: ${healed.cardsData.memberCards.length} Uika Member Cards (${healed.cardsData.bandMemberCards.length} Ave Mujica total), ${healed.cardsData.supportCards.length} Uika Support Cards (${healed.cardsData.bandSupportCards.length} Ave Mujica total)`
);
console.log(`   - Band Gear: ${healed.cardsData.bandItems.length}, Authentic Items: ${healed.cardsData.gameItems.length}`);
console.log(`   - Voices: ${healed.voices.length} (playable .m4a: ${healed.voices.filter((v) => v.audioUrl).length})`);
console.log(
  `   - Songs: ${healed.songs.length} (with .m4a audio: ${healed.songs.filter((s) => s.previewAudioUrl || s.fullAudioUrl).length})`
);
console.log(
  `   - Stamps: ${healed.extrasData.stamps.length}, Comics: ${healed.extrasData.comics.length}, Degrees: ${healed.extrasData.degrees.length}, Backgrounds: ${healed.extrasData.backgrounds.length}`
);
console.log(
  `   - Stories: ${healed.extrasData.storyChapters.length} Chapters (${healed.extrasData.storyChapters.reduce((n, c) => n + c.episodes.length, 0)} eps), ${healed.extrasData.friendshipEpisodes.length} Friendship eps, ${healed.extrasData.otherStories.length} Area/Live talks`
);
console.log(
  `   - Events: ${healed.extrasData.events.length}, Gachas: ${healed.extrasData.gachas.length}, SeasonPasses: ${healed.extrasData.seasonPasses.length}, LoginBonuses: ${healed.extrasData.loginBonuses.length}, Exchanges: ${healed.extrasData.exchanges.length}`
);

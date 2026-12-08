import { LANG_FALLBACK_ORDER, type Lang } from './types';
import profileJson from './moenotes-profile.json';
import cardsJson from './moenotes-cards.json';
import voicesJson from './moenotes-voices.json';
import musicJson from './moenotes-music.json';
import extrasJson from './moenotes-extras.json';

export interface I18nMap {
  'zh-CN': string;
  'zh-TW': string;
  ja: string;
  en: string;
  ko: string;
}

export function pickI18n(map: I18nMap | null | undefined, lang: Lang): string {
  if (!map) return '';
  for (const code of LANG_FALLBACK_ORDER[lang]) {
    const hit = map[code];
    if (hit) return hit;
  }
  return '';
}

export interface CharacterSummary {
  id: number;
  bandId?: number;
  name: I18nMap;
  shortName: I18nMap;
  voiceActor?: I18nMap;
  constellation?: I18nMap;
  birthday?: { month: number; day: number };
  color: string;
  part?: string;
  faceIconUrl: string;
  thumbnailUrl?: string;
  spriteUrl?: string;
  casualSpriteUrl?: string;
}

export interface CostumeEntry {
  id: number;
  groupId: number;
  costumeType: 'story' | 'live' | 'live_low';
  isDefault: boolean;
  name: I18nMap;
  iconUrl: string;
  spriteUrl: string;
  live2dPath: string;
  live2dModelId: string;
}

export interface BandInfo {
  id: number;
  name: I18nMap;
  description: I18nMap;
  mainColor: string;
  bgmAudioUrl: string;
  images: {
    logo: string;
    logoWhite: string;
    smallIcon: string;
    smallIconWhite: string;
    roomBackground: string;
    stageBackground: string;
    studioBackground: string;
    formationBackground: string;
  };
}

export interface MoeProfile {
  id: number;
  bandId: number;
  name: I18nMap;
  shortName: I18nMap;
  enName: I18nMap;
  bandPart: string;
  color: string;
  subColor: string;
  birthday: { month: number; day: number };
  constellation: I18nMap;
  voiceActor: I18nMap;
  height: I18nMap;
  school: I18nMap;
  schoolClass: I18nMap;
  favoriteFood: I18nMap;
  hobby: I18nMap;
  catchCopy: I18nMap;
  description: I18nMap;
  images: {
    thumbnail: string;
    sprite: string;
    casualSprite: string;
    faceIcon: string;
    boardIcon: string;
  };
  band: BandInfo;
  bandMembers: CharacterSummary[];
  costumes: CostumeEntry[];
}

export interface CardTypeMeta {
  code: string;
  uiColor: string;
  color: string;
  iconUrl: string;
  label: I18nMap;
}

export interface SkillInfo {
  id: number;
  maxLevel: number;
  name: I18nMap;
  description: I18nMap;
}

export interface AwakeMaterial {
  id: number;
  type: number;
  name: I18nMap;
  description: I18nMap;
  imageUrl: string;
  count: number;
}

export interface MemberCard {
  id: number;
  characterId: number;
  character: CharacterSummary;
  assetId: number;
  rarity: string;
  rarityNum: number;
  rarityIconUrl: string;
  frameUrl: string;
  cardType: CardTypeMeta;
  name: I18nMap;
  subtitle: I18nMap;
  startAt: string;
  baseStats: { pf: number; tc: number; vi: number; total: number };
  maxStats: { maxLevel: number; pf: number; tc: number; vi: number; total: number };
  skills: {
    leader: SkillInfo | null;
    live: SkillInfo | null;
    gekisou: SkillInfo | null;
  };
  awakeMaterials: AwakeMaterial[];
  gachaVoice: {
    text: I18nMap;
    audioUrl: string;
    cueName: string;
  } | null;
  images: {
    full: string;
    thumbnail: string;
    character: string;
    background: string;
    skillSprite: string;
  };
}

export interface SupportCard {
  id: number;
  assetId: number;
  rarity: string;
  rarityNum: number;
  rarityIconUrl: string;
  frameUrl: string;
  cardType: CardTypeMeta;
  includesUika: boolean;
  characterIds: number[];
  characters: CharacterSummary[];
  name: I18nMap;
  subtitle: I18nMap;
  diary: I18nMap | null;
  diaryAudioUrl: string;
  startAt: string;
  maxLevel: number;
  baseStats: { pf: number; tc: number; vi: number; total: number };
  skills: {
    support1: SkillInfo | null;
    support2: SkillInfo | null;
    gekisouSupport1: SkillInfo | null;
    gekisouSupport2: SkillInfo | null;
  };
  images: {
    full: string;
    thumbnail: string;
    skillSprite: string;
  };
}

export interface BandItemEntry {
  id: number;
  bandId: number;
  isUikaGear: boolean;
  character: CharacterSummary;
  name: I18nMap;
  minLevel: number;
  maxLevel: number;
  minBonusPercent: number;
  maxBonusPercent: number;
  description: I18nMap;
  imageUrl: string;
}

export interface GameItemEntry {
  id: number;
  type: number;
  name: I18nMap;
  description: I18nMap;
  imageUrl: string;
  isMujicaSpecific: boolean;
}

export interface MoeCardsBundle {
  memberCards: MemberCard[];
  bandMemberCards: MemberCard[];
  supportCards: SupportCard[];
  bandSupportCards: SupportCard[];
  bandItems: BandItemEntry[];
  gameItems: GameItemEntry[];
}

export interface VoiceEntry {
  id: string;
  category:
    | 'system'
    | 'home_talk'
    | 'gacha'
    | 'live_skill'
    | 'live_start'
    | 'gekisou'
    | 'live_combo'
    | 'live_pair';
  subLabel: I18nMap;
  text: I18nMap;
  audioUrl: string;
  cueName: string;
  cueSheet: string;
  motionName?: string;
  expressionName?: string;
  cardId?: number;
  unlockRank?: number;
  partner?: {
    id: number;
    name: I18nMap;
    faceIconUrl: string;
    text: I18nMap;
    audioUrl: string;
    role: 'lead' | 'reply';
  };
}

export interface ChartInfo {
  level: number;
  notes: number;
}

export interface SongEntry {
  id: number;
  musicType: 'original' | 'cover';
  title: I18nMap;
  lyricist: I18nMap;
  composer: I18nMap;
  arranger: I18nMap;
  vocals: CharacterSummary[];
  startAt: string;
  defaultUnlock: boolean;
  jacketAssetName: string;
  jacketUrl: string;
  previewAudioUrl: string;
  fullAudioUrl: string;
  charts: {
    easy: ChartInfo | null;
    normal: ChartInfo | null;
    hard: ChartInfo | null;
    expert: ChartInfo | null;
  };
}

export interface StampEntry {
  id: number;
  includesUika: boolean;
  characterIds: number[];
  name: I18nMap;
  imageUrl: string;
  startAt: string;
  initialOwnership: boolean;
}

export interface ComicEntry {
  id: number;
  includesUika: boolean;
  characterIds: number[];
  characters: CharacterSummary[];
  asset: string;
  imageUrl: string;
  startAt: string;
}

export interface DegreeEntry {
  id: number;
  includesUika: boolean;
  name: I18nMap;
  description: I18nMap;
  imageUrl: string;
  characterIds: number[];
}

export interface BackgroundEntry {
  id: number;
  isBandScene?: boolean;
  name: I18nMap;
  description: I18nMap;
  imageUrl: string;
  thumbnailUrl: string;
}

export interface StoryEpisode {
  id: number;
  advId: number;
  scriptName: string;
  scriptRegion: string;
  number: number;
  title: I18nMap;
  description: I18nMap;
  imageUrl: string;
  bannerUrl: string;
  playTime: number;
  isAnother: boolean;
  isExtra: boolean;
}

export interface StoryChapter {
  id: number;
  category: 'main' | 'event';
  bandId: number;
  name: I18nMap;
  description: I18nMap;
  startAt: string;
  bannerUrl: string;
  imageUrl: string;
  episodes: StoryEpisode[];
}

export interface FriendshipEpisode {
  id: number;
  advId: number;
  scriptName: string;
  scriptRegion: string;
  friendshipId: number;
  episodeNumber: number;
  unlockLevel: number;
  title: I18nMap | null;
  bannerUrl: string;
  partner: CharacterSummary;
}

export interface OtherStoryEpisode {
  id: string;
  kind: 'spot' | 'live_result';
  advId: number;
  scriptName: string;
  scriptRegion: string;
  unlockLevel?: number;
  title: I18nMap;
  subLabel: I18nMap;
  characters: CharacterSummary[];
}

export interface CardBrief {
  kind: 'member' | 'support';
  id: number;
  rarity: string;
  name: I18nMap;
  characterName: I18nMap;
  includesUika: boolean;
  thumbnailUrl: string;
  fullUrl: string;
}

export interface ItemSummary {
  id: number;
  type: number;
  name: I18nMap;
  description: I18nMap;
  imageUrl: string;
}

export interface GameEvent {
  id: number;
  name: I18nMap;
  startAt: string;
  endAt: string;
  displayEndAt: string;
  storyChapterId: number;
  isMujicaOrUika: boolean;
  bannerUrl: string;
  logoUrl: string;
  backgroundUrl: string;
  eventItem: ItemSummary | null;
  featuredSong: {
    id: number;
    title: I18nMap;
    jacketUrl: string;
  } | null;
  bonusCharacters: CharacterSummary[];
  pickupCards: CardBrief[];
}

export interface GameGacha {
  id: number;
  name: I18nMap;
  description: I18nMap;
  isLimited: boolean;
  isMujicaOrUika: boolean;
  startAt: string;
  endAt: string;
  bannerUrl: string;
  logoUrl: string;
  backgroundUrl: string;
  ticketItem: ItemSummary | null;
  pickupCards: CardBrief[];
}

export interface SeasonPassEntry {
  id: number;
  name: I18nMap;
  description: I18nMap;
  startAt: string;
  endAt: string;
  bannerUrl: string;
}

export interface LoginBonusEntry {
  id: number;
  name: I18nMap;
  startAt: string;
  endAt: string;
  sheetImageUrl: string;
  backgroundUrl: string;
}

export interface ExchangeEntry {
  id: number;
  name: I18nMap;
  startAt: string;
  endAt: string;
  bannerUrl: string;
  paymentItem: ItemSummary | null;
  productCount: number;
  featuredRewards: {
    name: I18nMap;
    imageUrl: string;
  }[];
}

export interface RealLiveScheduleEntry {
  id: number;
  bandIds: number[];
  bands: I18nMap[];
  isMujica: boolean;
  readyAt: string;
  startAt: string;
  endAt: string;
}

export interface MoeExtras {
  stamps: StampEntry[];
  comics: ComicEntry[];
  degrees: DegreeEntry[];
  backgrounds: BackgroundEntry[];
  storyChapters: StoryChapter[];
  friendshipEpisodes: FriendshipEpisode[];
  otherStories: OtherStoryEpisode[];
  events: GameEvent[];
  gachas: GameGacha[];
  seasonPasses: SeasonPassEntry[];
  loginBonuses: LoginBonusEntry[];
  exchanges: ExchangeEntry[];
  realLives: RealLiveScheduleEntry[];
}

export const moenotesProfile = profileJson as MoeProfile;
export const moenotesCards = cardsJson as MoeCardsBundle;
export const moenotesVoices = voicesJson as VoiceEntry[];
export const moenotesMusic = musicJson as SongEntry[];
export const moenotesExtras = extrasJson as MoeExtras;

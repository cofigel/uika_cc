/**
 * Fan nicknames, cross-language search aliases, and lyric motif links
 * for Ave Mujica (Our Notes 26 tracks) & sumimi songs.
 */

export interface SongMetaAugment {
  /** Additional search terms across zh-CN / zh-TW / ja / en / ko */
  aliases: string[];
  /** Linked lyric motif IDs from LYRIC_MOTIFS in src/data/extra.ts */
  motifIds: ('motif-star' | 'motif-moon' | 'motif-mask' | 'motif-cage')[];
}

export const SONG_ALIASES_BY_ID: Record<number, SongMetaAugment> = {
  100026: {
    aliases: ['母鸡卡', '团歌', '假面舞会', '欢迎来到Ave Mujica的世界', '아베 무지카'],
    motifIds: ['motif-mask'],
  },
  100027: {
    aliases: ['杀吻', '动画OP', '主题曲', 'killkiss', '킬키스'],
    motifIds: ['motif-cage', 'motif-mask'],
  },
  100028: {
    aliases: ['囚笼', '幽禁', '十二', '第10话插曲', '初华独白', '임프리즌드'],
    motifIds: ['motif-cage'],
  },
  100029: {
    aliases: ['十字架', '酷刑', '受难', '십자가', '크루시픽스'],
    motifIds: ['motif-cage'],
  },
  100030: {
    aliases: ['八芒星', '八芒星之舞', '星舞', 'octagram', '팔망성'],
    motifIds: ['motif-star'],
  },
  100031: {
    aliases: ['颜', '真颜', '素颜', '剥面', 'kao', 'alter ego', '얼굴'],
    motifIds: ['motif-mask'],
  },
  100032: {
    aliases: ['天球', '小星星', '星空之歌', '13话插曲', 'sora no musica', '천구'],
    motifIds: ['motif-star'],
  },
  100033: {
    aliases: ['火元素', '象征1', '火', 'fire', 'symbol 1', '불'],
    motifIds: ['motif-cage'],
  },
  100034: {
    aliases: ['风元素', '象征2', '风', 'air', 'symbol 2', '바람'],
    motifIds: ['motif-star'],
  },
  100035: {
    aliases: ['水元素', '象征3', '水', 'water', 'symbol 3', '물'],
    motifIds: ['motif-moon'],
  },
  100036: {
    aliases: ['地元素', '土元素', '象征4', '地', 'earth', 'symbol 4', '땅'],
    motifIds: ['motif-cage'],
  },
  100037: {
    aliases: ['以太', '第五元素', '圣咏', '에테르'],
    motifIds: ['motif-star'],
  },
  100038: {
    aliases: ['黑生', '黑色生日', '黑诞', '黑之生日', 'kuro no birthday', '검은 생일'],
    motifIds: ['motif-mask'],
  },
  100039: {
    aliases: ['唱诗班', '圣歌队', 'choir s choir', '콰이어'],
    motifIds: ['motif-mask'],
  },
  100040: {
    aliases: ['假面狂想曲', '狂想曲', 'masquerade', '마스커레이드'],
    motifIds: ['motif-mask'],
  },
  100092: {
    aliases: ['蓝瞳', '碧瞳', '蓝眸', '蔚蓝眼眸', 'aoi hitomi', '파란 눈동자'],
    motifIds: ['motif-moon'],
  },
  100096: {
    aliases: ['湛蓝世界', '精选新曲', '蓝世界', '더 홀 블루 월드'],
    motifIds: ['motif-star'],
  },
  100113: {
    aliases: ['神之名', '神名', '剧场版插曲', 'prima aurora', 'kami no na wo', '신의 이름'],
    motifIds: ['motif-cage', 'motif-mask'],
  },
  100116: {
    aliases: ['双月', '两轮明月', '幽暗森林', '深林双月', 'futatsu no tsuki', '두 개의 달'],
    motifIds: ['motif-moon'],
  },
  100041: {
    aliases: ['残酷天使', '残酷天使的行动纲领', 'EVA', '잔혹한 천사의 테제'],
    motifIds: [],
  },
  100042: {
    aliases: ['堕天', '彻夜之歌', 'daten', '타천'],
    motifIds: [],
  },
  100043: {
    aliases: ['暗黑天国', '黑天国', 'ankoku tengoku', '암흑천국'],
    motifIds: [],
  },
  100044: {
    aliases: ['国王', 'K主题曲', 'kings', '킹스'],
    motifIds: [],
  },
  100047: {
    aliases: ['致命', '我推的孩子', 'fatal', '파탈'],
    motifIds: [],
  },
  100107: {
    aliases: ['阿布拉卡达布拉', '咒语', '아브라카다브라'],
    motifIds: [],
  },
  100115: {
    aliases: ['怪物', 'YOASOBI', 'kaibutsu', '괴물'],
    motifIds: [],
  },
};

/** Discography / unreleased song nicknames for global search */
export const EXTRA_DISC_ALIASES: Record<string, string[]> = {
  'disc-alea-jacta-est': ['神蠢', '愚神', '神明笨蛋', '神さまバカ', '黑生', '双月', '骰子'],
  'disc-sumimi-special': ['sumimi', '纯田真奈', '甜美逃亡', '偶像曲', 'here the world', 'sweet escape'],
  'disc-4th-single': ['眩晕', '续篇OP', 'vertigo', '4单'],
  'disc-kami-no-na-wo': ['神之名', '剧场版', '破晓前夕', 'prima aurora'],
  'disc-completeness': ['黑胶', 'LP', '正规专', '天球', '颜', '囚笼', '十字架'],
  'disc-exitus-taipei-bd': ['台北蓝光', '林口体育馆', '海外专场', 'exitus'],
};

export function getSongSearchHaystack(songId: number): string {
  return (SONG_ALIASES_BY_ID[songId]?.aliases || []).join(' ');
}

export function songMatchesMotif(songId: number, motifId: string): boolean {
  return (SONG_ALIASES_BY_ID[songId]?.motifIds || []).includes(
    motifId as 'motif-star' | 'motif-moon' | 'motif-mask' | 'motif-cage'
  );
}

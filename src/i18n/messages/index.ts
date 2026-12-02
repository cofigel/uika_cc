import type { Lang } from '../../data/types';

export interface UiMessages {
  nav: {
    home: string;
    chronicle: string;
    music: string;
    gallery: string;
    goods: string;
    game: string;
  };
  header: {
    searchPlaceholder: string;
    searchBtn: string;
    personaDoloris: string;
    personaUika: string;
    wishlist: string;
  };
  common: {
    backHome: string;
    all: string;
    search: string;
    reset: string;
    details: string;
    close: string;
    officialLink: string;
    emptyTitle: string;
    emptyHint: string;
    itemsUnit: string;
    serverLabel: string;
  };
  home: {
    hallsTitle: string;
    hallsSub: string;
    enterHall: string;
    hallCards: {
      path: string;
      code: string;
      badge: string;
      title: string;
      desc: string;
    }[];
  };
  goods: {
    title: string;
    desc: string;
    searchPlaceholder: string;
    sortNewest: string;
    sortOldest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    onlyWishlist: string;
    addWishlist: string;
    inWishlist: string;
    wishlistTotal: string;
  };
}

const zhCN: UiMessages = {
  nav: {
    home: '人物志',
    chronicle: '纪事',
    music: '音乐',
    gallery: '画廊',
    goods: '周边',
    game: '游戏专区',
  },
  header: {
    searchPlaceholder: '搜索初华/Doloris 动画轨迹、唱片曲目、诗篇手记、语音、周边或游戏资料...',
    searchBtn: '全局检索',
    personaDoloris: 'Doloris',
    personaUika: '初华',
    wishlist: '收藏单',
  },
  common: {
    backHome: '返回人物志',
    all: '全部',
    search: '搜索',
    reset: '重置筛选',
    details: '查看详情',
    close: '关闭',
    officialLink: '官方页面',
    emptyTitle: '没有找到匹配项',
    emptyHint: '请尝试调整筛选条件或清空搜索关键词。',
    itemsUnit: '项',
    serverLabel: '区服视角',
  },
  home: {
    hallsTitle: '三角初华 / Doloris 角色专题展馆',
    hallsSub: '围绕角色本体组织的五大跨媒体展馆与一个独立游戏资料专区',
    enterHall: '进入展馆',
    hallCards: [
      {
        path: '/chronicle',
        code: 'HALL 01',
        badge: '2023–2027 年表 · 动画全季 · 7th LIVE',
        title: '纪事 · 动画与现场',
        desc: '串联《It\'s MyGO!!!!!》《Ave Mujica》TV 动画分集弧光、剧场版《prima aurora》与 0th–7th LIVE 现实公演历程。',
      },
      {
        path: '/music',
        code: 'HALL 02',
        badge: '10 部影音盘 · sumimi · 词作意象 · 7弦琴',
        title: '音乐 · 词作与器材',
        desc: '汇总 Ave Mujica 与偶像组合 sumimi 唱片全集、初华四大词作美学意象、26 首实装原曲试听及 SCHECTER 七弦签名琴。',
      },
      {
        path: '/gallery',
        code: 'HALL 03',
        badge: '私服/舞台立绘 · 原画 · 诗篇手记 · 75原声',
        title: '画廊 · 视觉与原声',
        desc: '纯净欣赏角色双形态全身立绘、无数值卡面原画、极具文学气息的留影诗篇手记（附配乐）、四格漫画及 75 条原声语音。',
      },
      {
        path: '/goods',
        code: 'HALL 04',
        badge: '104 件官方周边 · 黏土人 · 分享图导出',
        title: '典藏 · 官方周边',
        desc: '收录 2023 出道至 GSC 黏土人、剧场版《prima aurora》、7th LIVE《Virtus》及全套影音盘等 104 件官方周边，支持本地收藏与双主题分享图导出。',
      },
      {
        path: '/game',
        code: 'HALL 05',
        badge: 'Our Notes 独立专区 · 有声剧本 · 编队试算',
        title: '游戏 · Our Notes 收录专区',
        desc: '集中收纳游戏内卡牌数值与突破素材、90 篇实时有声剧本阅读器、乐器道具、121 枚称号、谱面定数猜歌与编队计算器。',
      },
    ],
  },
  goods: {
    title: '典藏 · 官方周边全图鉴',
    desc: '2023 出道至剧场版《prima aurora》、7th LIVE《Virtus》、全套 CD/BD 与 GSC 黏土人共 104 件官方周边档案，支持多维筛选、本地浏览器缓存收藏单与双主题分享图导出。',
    searchPlaceholder: '搜索周边名称、编号或规格（如：黏土人、立牌、徽章、Virtus）...',
    sortNewest: '最新发售优先',
    sortOldest: '出道时间优先',
    sortPriceAsc: '价格从低到高',
    sortPriceDesc: '价格从高到低',
    onlyWishlist: '仅看收藏单',
    addWishlist: '加入收藏单',
    inWishlist: '已在收藏单',
    wishlistTotal: '收藏单合计（目安）',
  },
};

const zhTW: UiMessages = {
  nav: {
    home: '人物誌',
    chronicle: '紀事',
    music: '音樂',
    gallery: '畫廊',
    goods: '周邊',
    game: '遊戲專區',
  },
  header: {
    searchPlaceholder: '搜尋初華/Doloris 動畫軌跡、唱片曲目、詩篇手記、語音、周邊或遊戲資料...',
    searchBtn: '全域檢索',
    personaDoloris: 'Doloris',
    personaUika: '初華',
    wishlist: '收藏清單',
  },
  common: {
    backHome: '返回人物誌',
    all: '全部',
    search: '搜尋',
    reset: '重設篩選',
    details: '查看詳情',
    close: '關閉',
    officialLink: '官方頁面',
    emptyTitle: '找不到符合的項目',
    emptyHint: '請嘗試調整篩選條件或清空搜尋關鍵字。',
    itemsUnit: '項',
    serverLabel: '區服視角',
  },
  home: {
    hallsTitle: '三角初華 / Doloris 角色專題展館',
    hallsSub: '圍繞角色本體組織的五大跨媒體展館與一個獨立遊戲資料專區',
    enterHall: '進入展館',
    hallCards: [
      {
        path: '/chronicle',
        code: 'HALL 01',
        badge: '2023–2027 年表 · 動畫全季 · 7th LIVE',
        title: '紀事 · 動畫與現場',
        desc: '串聯《It\'s MyGO!!!!!》《Ave Mujica》TV 動畫分集弧光、劇場版《prima aurora》與 0th–7th LIVE 現實公演歷程。',
      },
      {
        path: '/music',
        code: 'HALL 02',
        badge: '10 部影音盤 · sumimi · 詞作意象 · 7弦琴',
        title: '音樂 · 詞作與器材',
        desc: '彙整 Ave Mujica 與偶像組合 sumimi 唱片全集、初華四大詞作美學意象、26 首實裝原曲試聽及 SCHECTER 七弦簽名琴。',
      },
      {
        path: '/gallery',
        code: 'HALL 03',
        badge: '便服/舞台立繪 · 原畫 · 詩篇手記 · 75原聲',
        title: '畫廊 · 視覺與原聲',
        desc: '純淨欣賞角色雙形態全身立繪、無數值卡面原畫、留影詩篇手記（附配樂）、四格漫畫及 75 條原聲語音。',
      },
      {
        path: '/goods',
        code: 'HALL 04',
        badge: '104 件官方周邊 · 黏土人 · 分享圖匯出',
        title: '典藏 · 官方周邊',
        desc: '收錄 2023 出道至最新黏土人、劇場版《prima aurora》、7th LIVE 及全套影音盤等 104 件官方周邊，支援本機收藏與雙主題分享圖匯出。',
      },
      {
        path: '/game',
        code: 'HALL 05',
        badge: 'Our Notes 獨立專區 · 有聲劇本 · 編隊試算',
        title: '遊戲 · Our Notes 收錄專區',
        desc: '集中收納遊戲內卡牌數值與突破素材、90 篇即時有聲劇本閱讀器、樂器道具、121 枚稱號、譜面定數猜歌與編隊計算器。',
      },
    ],
  },
  goods: {
    ...zhCN.goods,
    title: '典藏 · 官方周邊全圖鑑',
    desc: '2023 出道至劇場版《prima aurora》、7th LIVE、全套 CD/BD 與 GSC 黏土人共 104 件官方周邊檔案，支援多維篩選、本機瀏覽器快取收藏清單與雙主題分享圖匯出。',
    searchPlaceholder: '搜尋周邊名稱、編號或規格（如：黏土人、立牌、徽章、Virtus）...',
    sortNewest: '最新發售優先',
    sortOldest: '出道時間優先',
    sortPriceAsc: '價格由低到高',
    sortPriceDesc: '價格由高到低',
    onlyWishlist: '僅看收藏清單',
    addWishlist: '加入收藏清單',
    inWishlist: '已在收藏清單',
    wishlistTotal: '收藏清單合計（目安）',
  },
};

const ja: UiMessages = {
  nav: {
    home: '人物誌',
    chronicle: '紀事',
    music: '音楽',
    gallery: '画廊',
    goods: 'グッズ',
    game: 'ゲーム',
  },
  header: {
    searchPlaceholder: '初華/ドロリスのアニメ記録・ディスコグラフィ・手記・ボイス・グッズ・ゲームを検索...',
    searchBtn: '全体検索',
    personaDoloris: 'Doloris',
    personaUika: '初華',
    wishlist: 'お気に入り',
  },
  common: {
    backHome: '人物誌へ戻る',
    all: 'すべて',
    search: '検索',
    reset: '条件リセット',
    details: '詳細を見る',
    close: '閉じる',
    officialLink: '公式ページ',
    emptyTitle: '該当する項目が見つかりません',
    emptyHint: 'フィルター条件や検索ワードを変更してみてください。',
    itemsUnit: '件',
    serverLabel: 'サーバー',
  },
  home: {
    hallsTitle: '三角初華 / ドロリス アーカイブ分館',
    hallsSub: 'キャラクターの歩みを中心に編纂された5つの専門フロアとゲーム資料室',
    enterHall: '開く',
    hallCards: [
      {
        path: '/chronicle',
        code: 'HALL 01',
        badge: '2023–2027年表 · アニメ全話 · 7th LIVE',
        title: '紀事・アニメ軌跡・リアルライブ',
        desc: '『It\'s MyGO!!!!!』『Ave Mujica』TVアニメ全13話・映画『prima aurora』の軌跡と、0th〜7th LIVEまでの公演史。',
      },
      {
        path: '/music',
        code: 'HALL 02',
        badge: 'CD/BD盤 · sumimi · 作詞モチーフ · 7弦ギター',
        title: '音楽・作詞美学・シグネチャー機材',
        desc: 'Ave Mujica＆sumimiのディスコグラフィ、初華が紡ぐ4つの作詞モチーフ、全26曲原曲試聴、SCHECTER 7弦ギター仕様。',
      },
      {
        path: '/gallery',
        code: 'HALL 03',
        badge: '私服/衣装立ち絵 · 原画 · 詩篇手記 · 75ボイス',
        title: '画廊・ビジュアル・手記・ボイス室',
        desc: '数値表示を排した純粋なイラストギャラリー、立ち絵ステージ、公式スナップ手記全文（BGM付）、75種のボイス試聴。',
      },
      {
        path: '/goods',
        code: 'HALL 04',
        badge: '全104種 · ねんどろいど · 共有画像出力',
        title: '公式グッズ・コレクション図鑑',
        desc: '2023年デビューから劇場版・7th LIVE・CD/BD・ねんどろいどまで全104種の公式グッズを多軸検索＆共有画像書き出し。',
      },
      {
        path: '/game',
        code: 'HALL 05',
        badge: 'Our Notes 専用室 · フルボイス台本 · 編成計算',
        title: 'ゲーム収録・Our Notes 資料室',
        desc: 'カード育成値・覚醒素材、全90話フルボイス対応スクリプトリーダー、楽器アイテム、称号121種、譜面定数＆編成計算を集約。',
      },
    ],
  },
  goods: {
    title: '公式グッズ・コレクション図鑑',
    desc: '2023年デビュー〜2026/2027年最新（ねんどろいど・劇場版・CD/BD・Virtus）まで全104種の公式グッズ。ブラウザ個別保存＆共有画像書き出し対応。',
    searchPlaceholder: 'グッズ名・仕様で検索（例：ねんどろいど、アクスタ、Virtus）...',
    sortNewest: '新しい順',
    sortOldest: '古い順',
    sortPriceAsc: '価格が安い順',
    sortPriceDesc: '価格が高い順',
    onlyWishlist: 'お気に入りのみ',
    addWishlist: 'お気に入り追加',
    inWishlist: 'お気に入り済',
    wishlistTotal: 'お気に入り合計（税込目安）',
  },
};

const en: UiMessages = {
  nav: {
    home: 'Dossier',
    chronicle: 'Chronicle',
    music: 'Music',
    gallery: 'Gallery',
    goods: 'Goods',
    game: 'Our Notes',
  },
  header: {
    searchPlaceholder: 'Search Uika/Doloris anime arc, discography, diaries, voices, goods, or game records...',
    searchBtn: 'Search',
    personaDoloris: 'Doloris',
    personaUika: 'Uika',
    wishlist: 'Wishlist',
  },
  common: {
    backHome: 'Back to Dossier',
    all: 'All',
    search: 'Search',
    reset: 'Reset',
    details: 'Details',
    close: 'Close',
    officialLink: 'Official Site',
    emptyTitle: 'No matching entries',
    emptyHint: 'Try adjusting your filters or clearing the search keyword.',
    itemsUnit: 'items',
    serverLabel: 'Server',
  },
  home: {
    hallsTitle: 'Misumi Uika / Doloris Archive Halls',
    hallsSub: 'Five character-first multimedia halls plus a self-contained in-game archive',
    enterHall: 'Enter Hall',
    hallCards: [
      {
        path: '/chronicle',
        code: 'HALL 01',
        badge: '2023–2027 Timeline · Anime Arc · 7th LIVE',
        title: 'Chronicle, Anime & Real-World Lives',
        desc: 'Trace Uika\'s journey across "It\'s MyGO!!!!!", "Ave Mujica" Ep.1–13, theatrical film "prima aurora", and 0th–7th LIVE stages.',
      },
      {
        path: '/music',
        code: 'HALL 02',
        badge: 'Discography · sumimi · Lyric Motifs · 7-String',
        title: 'Discography, Lyric Aesthetics & Guitars',
        desc: 'Physical releases across Ave Mujica & idol duo sumimi, Uika\'s four lyric motifs, 26 playable tracks & SCHECTER 7-string specs.',
      },
      {
        path: '/gallery',
        code: 'HALL 03',
        badge: 'Outfits · Clean Art · Poetic Diaries · 75 Voices',
        title: 'Visual Gallery, Snap Diaries & Voice Room',
        desc: 'Stat-free artwork & standing outfits, complete poetic Snap Diaries with BGM, comics, stamps, scenes & 75 playable voices.',
      },
      {
        path: '/goods',
        code: 'HALL 04',
        badge: '104 Official Goods · Share Card Export',
        title: 'Official Goods Compendium',
        desc: 'Filter 104 official items from 2023 debut to Nendoroid Doloris, prima aurora & discography, with local wishlist & themed share image export.',
      },
      {
        path: '/game',
        code: 'HALL 05',
        badge: 'Our Notes Annex · Voiced Scripts · Deck Calc',
        title: 'In-Game Archive (BanG Dream! Our Notes)',
        desc: 'Dedicated annex for card stats & materials, 90 voiced ADV scripts, band gear, 121 degrees, chart constants, quiz & deck builder.',
      },
    ],
  },
  goods: {
    title: 'Official Goods Compendium',
    desc: '104 verified official merchandise releases from 2023 to 2026/2027, with browser-local wishlist storage and themed share card export.',
    searchPlaceholder: 'Search item name, specs, or series (e.g. Nendoroid, Acrylic, Virtus)...',
    sortNewest: 'Newest First',
    sortOldest: 'Oldest First',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    onlyWishlist: 'Wishlist Only',
    addWishlist: 'Add to Wishlist',
    inWishlist: 'In Wishlist',
    wishlistTotal: 'Wishlist Total (Est.)',
  },
};

export const UI_MESSAGES: Record<Lang, UiMessages> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  en,
};

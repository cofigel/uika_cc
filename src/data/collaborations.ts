import type { I18nMap } from './moenotes';

export type CollabCategory = 'cafe_ktv' | 'arcade_cvs' | 'popup_exhibition' | 'figure_gear';
export type CollabRegion = 'JP' | 'CN' | 'GLOBAL';
export type CollabLifecycle = 'upcoming' | 'ongoing' | 'archived';

export interface CollaborationRecord {
  id: string;
  category: CollabCategory;
  region: CollabRegion;
  partner: string;
  /** ISO date YYYY-MM-DD (used for automatic upcoming/ongoing/archived status) */
  startDate: string;
  /** Optional ISO end date YYYY-MM-DD; omit for permanent/open-ended releases */
  endDate?: string;
  /** Display date string shown on card */
  periodDisplay: string;
  /** Optional manual override when exact day is TBD (e.g. '2027-01') */
  statusOverride?: CollabLifecycle;
  title: I18nMap;
  venue: I18nMap;
  uikaHighlights: I18nMap;
  summary: I18nMap;
  officialUrl: string;
  /** Verified official campaign key visual or product photo */
  imageUrl?: string;
  /** Optional goods or gear archive link */
  goodsLink?: string;
  /** Optional goods item IDs or search keywords associated with this collaboration */
  relatedGoodsIds?: string[];
  relatedGoodsQuery?: string;
}

export function getTokyoDateIso(now: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tokyo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

export function resolveCollabStatus(item: CollaborationRecord, now: Date = new Date()): CollabLifecycle {
  if (item.statusOverride) return item.statusOverride;
  const today = getTokyoDateIso(now);
  if (today < item.startDate) return 'upcoming';
  if (item.endDate && today > item.endDate) return 'archived';
  return 'ongoing';
}

export const COLLABORATIONS_ARCHIVE: CollaborationRecord[] = [
  // =========================================================================
  // UPCOMING & CURRENT (2026 LATE – 2027)
  // =========================================================================
  {
    id: 'collab-sunshine-aquarium-2027',
    category: 'popup_exhibition',
    region: 'JP',
    partner: 'サンシャイン水族館 (池袋阳光水族馆)',
    startDate: '2027-01-22',
    endDate: '2027-02-23',
    periodDisplay: '2027/01/22 – 2027/02/23',
    title: {
      'zh-CN': 'TV动画《MyGO!!!!! // Ave Mujica》× 池袋阳光水族馆「迷い星のaquarium」',
      'zh-TW': 'TV動畫《MyGO!!!!! // Ave Mujica》× 池袋陽光水族館「迷い星のaquarium」',
      ja: 'TVアニメ『BanG Dream! MyGO!!!!! // Ave Mujica』× サンシャイン水族館「迷い星のaquarium」',
      en: 'TV Anime "MyGO!!!!! // Ave Mujica" × Sunshine Aquarium "Mayoiboshi no Aquarium"',
      ko: 'TV 애니 『MyGO!!!!! // Ave Mujica』 × 선샤인 수족관 「방황하는 별의 aquarium」',
    },
    venue: {
      'zh-CN': '东京·池袋 阳光水族馆特设会场（Guest Room）& 本馆',
      'zh-TW': '東京·池袋 陽光水族館特設會場（Guest Room）& 本館',
      ja: '東京・池袋 サンシャイン水族館 特設会場（ゲストルーム内）・本館',
      en: 'Sunshine Aquarium Special Venue (Guest Room) & Main Building, Ikebukuro, Tokyo',
      ko: '도쿄 이케부쿠로 선샤인 수족관 특설 회장(게스트룸) · 본관',
    },
    uikaHighlights: {
      'zh-CN': '水族馆限定新绘原创周边、特设主题展示及本馆关键词寻宝企划（1/22–24 前三日事前预约制）',
      'zh-TW': '水族館限定新繪原創周邊、特設主題展示及本館關鍵字尋寶企劃（1/22–24 前三日事前預約制）',
      ja: '特設会場でのオリジナルコラボグッズ販売・展示＆本館キーワードラリー（1/22〜24は事前入場予約制）',
      en: 'Aquarium-exclusive original merch, special exhibition room, and main-hall keyword rally (advance booking Jan 22–24)',
      ko: '수족관 한정 오리지널 콜라보 굿즈 판매·전시 및 본관 키워드 랠리 (1/22~24 사전 예약제)',
    },
    summary: {
      'zh-CN': '配合续篇 TV 动画《BanG Dream! MyGO!!!!! // Ave Mujica》开播在池袋阳光水族馆举办的冬季大型联动企划「迷途之星的水族馆」。',
      'zh-TW': '配合續篇 TV 動畫《BanG Dream! MyGO!!!!! // Ave Mujica》開播在池袋陽光水族館舉辦的冬季大型聯名企劃「迷途之星的水族館」。',
      ja: '続編TVアニメ『BanG Dream! MyGO!!!!! // Ave Mujica』放送に合わせた池袋サンシャイン水族館コラボイベント。',
      en: 'Winter collaboration at Ikebukuro\'s Sunshine Aquarium celebrating the sequel TV anime "BanG Dream! MyGO!!!!! // Ave Mujica".',
      ko: '속편 TV 애니메이션 『BanG Dream! MyGO!!!!! // Ave Mujica』 방영을 기념해 이케부쿠로 선샤인 수족관에서 열리는 대형 콜라보 이벤트.',
    },
    officialUrl: 'https://event.amnibus.com/bangdream-sunshineaquarium/',
    imageUrl: '/images/collabs/sunshine-aquarium-2027.jpg',
  },
  {
    id: 'collab-gsc-nendoroid-2027',
    category: 'figure_gear',
    region: 'GLOBAL',
    partner: 'Good Smile Company',
    startDate: '2027-02-01',
    periodDisplay: '2026 预约 · 2027/02 发售预定',
    title: {
      'zh-CN': 'GSC 黏土人「BanG Dream! Ave Mujica Doloris」',
      'zh-TW': 'GSC 黏土人「BanG Dream! Ave Mujica Doloris」',
      ja: 'ねんどろいど BanG Dream! Ave Mujica ドロリス',
      en: 'Good Smile Company Nendoroid Doloris',
      ko: '굿스마일 컴퍼니 넨도로이드 돌로리스',
    },
    venue: {
      'zh-CN': 'Good Smile Company 官方商店 · 全球代理渠道',
      'zh-TW': 'Good Smile Company 官方商店 · 全球代理通路',
      ja: 'グッドスマイルカンパニー公式ショップ・全国ホビー店',
      en: 'Good Smile Company Online & Global Hobby Retailers',
      ko: '굿스마일 컴퍼니 공식 숍 및 글로벌 하비 스토어',
    },
    uikaHighlights: {
      'zh-CN': '附 3 种表情（舞台颜/歌唱颜/笑颜）+ 假面 + 手持假面 + 七弦吉他与拨片',
      'zh-TW': '附 3 種表情（舞台顏/歌唱顏/笑顏）+ 假面 + 手持假面 + 七弦吉他與撥片',
      ja: '表情パーツ3種（舞台顔・歌唱顔・笑顔）＋仮面・手持ち仮面・7弦ギター＆ピック付属',
      en: '3 face plates (stage, singing, smiling) + wearable & handheld masks + 7-string guitar & pick',
      ko: '표정 파츠 3종(무대·가창·미소) + 가면·손에 드는 가면 + 7현 기타 & 피크 포함',
    },
    summary: {
      'zh-CN': 'Good Smile Company 出品的 Doloris 涂装可动黏土人（全高约 100mm，¥7,200 含税），可自由切换假面歌姬舞台姿态与素颜初华微笑神态。',
      'zh-TW': 'Good Smile Company 出品的 Doloris 塗裝可動黏土人（全高約 100mm，¥7,200 含稅），可自由切換假面歌姬舞台姿態與素顏初華微笑神態。',
      ja: 'グッドスマイルカンパニー製ドロリス可動フィギュア（全高約100mm・税込7,200円）。仮面姿と素顔の笑顔を自在に再現可能。',
      en: 'Articulated Nendoroid figure of Doloris by Good Smile Company (~100mm, ¥7,200 tax incl.), recreating both masked stage performance and unmasked smiles.',
      ko: '굿스마일 컴퍼니 제작 돌로리스 가동 피규어(약 100mm, 세금 포함 7,200엔). 가면 무대 모습과 소박한 미소를 자유롭게 연출 가능.',
    },
    officialUrl: 'https://www.goodsmile.com/ja/product/1138601/',
    imageUrl: 'https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/1138601/8CWp5kvtDamYZxRPJUiMTG1e3gN02KuS.jpg',
    goodsLink: '/goods?item=gsc-nendoroid-doloris',
    relatedGoodsIds: ['gsc-nendoroid-doloris'],
  },
  {
    id: 'collab-framed-figure-2027',
    category: 'figure_gear',
    region: 'JP',
    partner: 'FURYU / Animate / Bushiroad',
    startDate: '2027-01-01',
    periodDisplay: '2027/01 发售预定',
    title: {
      'zh-CN': '「BanG Dream! Ave Mujica 立体画框手办」',
      'zh-TW': '「BanG Dream! Ave Mujica 立體畫框模型」',
      ja: 'BanG Dream! Ave Mujica 立体額縁フィギュア',
      en: 'BanG Dream! Ave Mujica 3D Framed Diorama Figure',
      ko: 'BanG Dream! Ave Mujica 입체 액자 피규어',
    },
    venue: {
      'zh-CN': 'FURYU HOBBY MALL · Animate · Bushiroad Store',
      'zh-TW': 'FURYU HOBBY MALL · Animate · Bushiroad Store',
      ja: 'FURYU HOBBY MALL・アニメイト・ブシロードオンラインストア等',
      en: 'FURYU HOBBY MALL, Animate Online & Bushiroad Store',
      ko: 'FURYU HOBBY MALL · 애니메이트 · 부시로드 온라인 스토어',
    },
    uikaHighlights: {
      'zh-CN': '以 Ave Mujica 经典主视觉立体雕像化，中心位呈现 Doloris 与全员哥特画框构图',
      'zh-TW': '以 Ave Mujica 經典主視覺立體雕像化，中心位呈現 Doloris 與全員哥德畫框構圖',
      ja: 'Ave Mujicaティザービジュアルを立体額縁として造形。中央のドロリスを中心に5人をゴシック額装',
      en: 'Sculpts Ave Mujica\'s iconic teaser visual into a baroque 3D framed diorama centered around Doloris',
      ko: 'Ave Mujica 티저 비주얼을 고딕 입체 액자로 조형, 중앙의 돌로리스와 5인 멤버를 입체화',
    },
    summary: {
      'zh-CN': '高端展示级立体画框手办（参考价 ¥34,980 含税），将 Ave Mujica 标志性的哥特式假面群像主视觉打造为可壁挂/桌面陈列的立体雕像作品。',
      'zh-TW': '高端展示級立體畫框模型（參考價 ¥34,980 含稅），將 Ave Mujica 標誌性的哥德式假面群像主視覺打造為立體雕像藏品。',
      ja: 'Ave Mujicaのティザービジュアルを緻密に立体化したディスプレイ向け高級額縁フィギュア（税込34,980円）。',
      en: 'High-end display statue (¥34,980 tax incl.) transforming Ave Mujica\'s theatrical teaser key visual into a three-dimensional gothic framed sculpture.',
      ko: 'Ave Mujica의 티저 비주얼을 정교하게 입체화한 하이엔드 디스플레이 액자 피규어(세금 포함 34,980엔).',
    },
    officialUrl: 'https://bushiroad-store.com/pages/furyu_avemujica',
    imageUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/avm_gakubuchi_figure_bunner_1.jpg?v=1780992335',
  },
  {
    id: 'collab-gigo-2026',
    category: 'arcade_cvs',
    region: 'JP',
    partner: 'GiGO (GENDA)',
    startDate: '2026-12-24',
    endDate: '2027-01-24',
    periodDisplay: '2026/12/24 – 2027/01/24',
    title: {
      'zh-CN': 'BanG Dream! GiGO 2026 联动企划（MyGO!!!!! × Ave Mujica）',
      'zh-TW': 'BanG Dream! GiGO 2026 聯名企劃（MyGO!!!!! × Ave Mujica）',
      ja: 'BanG Dream! GiGO キャンペーン 2026 MyGO!!!!!×Ave Mujica',
      en: 'BanG Dream! GiGO Campaign 2026 (MyGO!!!!! × Ave Mujica)',
      ko: 'BanG Dream! GiGO 캠페인 2026 (MyGO!!!!! × Ave Mujica)',
    },
    venue: {
      'zh-CN': '日本全国 GiGO 店铺 · 秋叶原/大阪道顿堀「GiGO 鲷鱼烧」',
      'zh-TW': '日本全國 GiGO 門市 · 秋葉原/大阪道頓堀「GiGO 鯛魚燒」',
      ja: '全国対象GiGO店舗・GiGOのたい焼き（秋葉原・大阪道頓堀）',
      en: 'GiGO Arcades Nationwide & GiGO Taiyaki (Akihabara / Osaka Dotonbori)',
      ko: '일본 전국 GiGO 매장 · GiGO 타이야키(아키하바라 · 오사카 도톤보리)',
    },
    uikaHighlights: {
      'zh-CN': '抓娃娃机投币赠新绘照片风特典卡、限定「バンドリ！焼き」鲷鱼烧附杯垫及冬季限定物贩',
      'zh-TW': '夾娃娃機投幣贈新繪照片風特典卡、限定「バンドリ！焼き」鯛魚燒附杯墊及冬季限定物販',
      ja: 'クレーンゲーム投入特典フォト風カード、「バンドリ！焼き」＆コースター特典、限定グッズ物販',
      en: 'Crane-game bonus photo cards, "BanG Dream! Yaki" taiyaki with collectible coasters, and exclusive campaign goods',
      ko: '크레인 게임 포토 카드 특전, 「뱅드림! 야키」 타이야키 & 코스터 특전, 한정 굿즈 판매',
    },
    summary: {
      'zh-CN': '2026 年底跨年档期开启的 GiGO 大型联动活动，覆盖全日本指定门店，推出 MyGO!!!!! 与 Ave Mujica 新绘景品、特典卡及主题餐饮。',
      'zh-TW': '2026 年底跨年檔期開啟的 GiGO 大型聯名活動，涵蓋全日本指定門市，推出 MyGO!!!!! 與 Ave Mujica 新繪景品、特典卡及主題餐飲。',
      ja: '2026年末〜2027年始にかけて全国GiGOで展開される大型キャンペーン。限定プライズ・ノベルティ・たい焼きコラボを実施。',
      en: 'Year-end nationwide GiGO arcade collaboration featuring exclusive MyGO!!!!! × Ave Mujica prizes, bonus photo cards, and themed taiyaki.',
      ko: '2026년 연말~2027년 연초 일본 전국 GiGO에서 열리는 대형 콜라보 캠페인. 한정 경품, 노벨티, 타이야키 콜라보 전개.',
    },
    officialUrl: 'https://bushiroad-creative.com/news/108629/',
    imageUrl: 'https://bushiroad-creative.com/wordpress/wp-content/uploads/2026/12/14133024/4_D1_GiGO_mygo_Ave2026_topobnr_phone-1024x576.jpg',
  },
  {
    id: 'collab-joysound-2026',
    category: 'cafe_ktv',
    region: 'JP',
    partner: 'JOYSOUND (Standard)',
    startDate: '2026-12-16',
    endDate: '2027-03-14',
    periodDisplay: '2026/12/16 – 2027/03/14',
    title: {
      'zh-CN': 'BanG Dream! × JOYSOUND 卡拉 OK 大型联动',
      'zh-TW': 'BanG Dream! × JOYSOUND 卡拉 OK 大型聯名',
      ja: 'BanG Dream! × JOYSOUND コラボキャンペーン MyGO!!!!!・Ave Mujica',
      en: 'BanG Dream! × JOYSOUND Karaoke Collaboration',
      ko: 'BanG Dream! × JOYSOUND 가라오케 콜라보 캠페인',
    },
    venue: {
      'zh-CN': '东京/爱知/大阪主题包厢 · 日本全国 58 家 JOYSOUND 直营店',
      'zh-TW': '東京/愛知/大阪主題包廂 · 日本全國 58 家 JOYSOUND 直營店',
      ja: '東京・愛知・大阪コラボルーム＆全国58店舗（JOYSOUND直営店）',
      en: 'Themed Rooms (Tokyo / Aichi / Osaka) & 58 JOYSOUND Stores Nationwide',
      ko: '도쿄·아이치·오사카 콜라보 룸 & 일본 전국 58개 JOYSOUND 직영점',
    },
    uikaHighlights: {
      'zh-CN': 'Ave Mujica 主题包厢装饰、全国门店成员印象饮品（含 Doloris 特调与杯垫特典）及限定周边',
      'zh-TW': 'Ave Mujica 主題包廂裝飾、全國門市成員印象飲品（含 Doloris 特調與杯墊特典）及限定周邊',
      ja: 'コラボルーム展開、全国58店舗でのノベルティ付きコラボドリンク、描き下ろしオリジナルグッズ販売',
      en: 'Immersive Ave Mujica themed karaoke rooms, member-inspired collab drinks with coasters, and original merch',
      ko: 'Ave Mujica 콜라보 룸, 전국 58개 매장 노벨티 포함 콜라보 드링크 및 오리지널 굿즈 판매',
    },
    summary: {
      'zh-CN': '横跨 2026 冬至 2027 春季的 3 个月大型卡拉 OK 联名企划，集主题包厢打卡、角色饮品与原创谷子于一体。',
      'zh-TW': '橫跨 2026 冬至 2027 春季的 3 個月大型卡拉 OK 聯名企劃，集主題包廂打卡、角色飲品與原創周邊於一體。',
      ja: '2026年12月から3ヶ月間にわたり開催されるJOYSOUND大型コラボ。コラボルーム・ドリンク・限定物販を展開。',
      en: 'Three-month nationwide karaoke collaboration across 58 JOYSOUND venues featuring themed rooms, character drinks, and exclusive goods.',
      ko: '2026년 12월부터 3개월간 열리는 JOYSOUND 대형 콜라보. 테마 룸, 캐릭터 드링크, 한정 굿즈를 함께 전개.',
    },
    officialUrl: 'https://shop.joysound.com/news/',
    imageUrl: '/images/collabs/joysound-2026.jpg',
  },
  {
    id: 'collab-suipara-2026',
    category: 'cafe_ktv',
    region: 'JP',
    partner: 'SWEETS PARADISE',
    startDate: '2026-10-01',
    endDate: '2026-12-31',
    periodDisplay: '2026 秋 – 冬 展开',
    title: {
      'zh-CN': 'BanG Dream! Our Notes × SWEETS PARADISE 联动咖啡厅',
      'zh-TW': 'BanG Dream! Our Notes × SWEETS PARADISE 聯名咖啡廳',
      ja: 'BanG Dream! Our Notes × スイーツパラダイス コラボカフェ',
      en: 'BanG Dream! Our Notes × SWEETS PARADISE Collab Cafe',
      ko: 'BanG Dream! Our Notes × 스위츠 파라다이스 콜라보 카페',
    },
    venue: {
      'zh-CN': '日本全国 SWEETS PARADISE 合作门店',
      'zh-TW': '日本全國 SWEETS PARADISE 合作門市',
      ja: '全国スイーツパラダイス対象店舗',
      en: 'Participating SWEETS PARADISE Cafes Nationwide (Japan)',
      ko: '일본 전국 스위츠 파라다이스 대상 매장',
    },
    uikaHighlights: {
      'zh-CN': '配合新作《Our Notes》推出的乐队印象甜品/饮品菜单，附限定纸餐垫、杯垫及新绘立牌/徽章',
      'zh-TW': '配合新作《Our Notes》推出的樂團印象甜點/飲品菜單，附限定餐墊、杯墊及新繪立牌/徽章',
      ja: '『Our Notes』展開に合わせたバンドモチーフメニュー、ノベルティ＆描き下ろしグッズを展開',
      en: 'Band-themed desserts & drinks celebrating "BanG Dream! Our Notes", complete with exclusive coasters and illustrated goods',
      ko: '『Our Notes』 출시 기념 밴드 테마 디저트·음료 메뉴 및 한정 노벨티·신규 일러스트 굿즈 전개',
    },
    summary: {
      'zh-CN': '随新作手游《BanG Dream! Our Notes》上线同步展开的 SWEETS PARADISE 主题联动咖啡厅，覆盖 MyGO!!!!! 与 Ave Mujica 等初始乐队。',
      'zh-TW': '隨新作手遊《BanG Dream! Our Notes》上線同步展開的 SWEETS PARADISE 主題聯名咖啡廳，涵蓋 MyGO!!!!! 與 Ave Mujica 等初始樂團。',
      ja: '新作ゲーム『BanG Dream! Our Notes』展開に合わせて開催されたスイパラコラボカフェ。Ave Mujicaモチーフのフード＆グッズを提供。',
      en: 'Nationwide SWEETS PARADISE cafe collaboration celebrating the launch of "BanG Dream! Our Notes" with Ave Mujica menus and merch.',
      ko: '신작 게임 『BanG Dream! Our Notes』 출시에 맞춰 열린 스위츠 파라다이스 콜라보 카페. Ave Mujica 테마 메뉴 및 굿즈 제공.',
    },
    officialUrl: 'https://www.sweets-paradise.jp/collaboration/ournotes',
    imageUrl: 'https://www.sweets-paradise.jp/wp-content/uploads/2026/09/2608_%E3%83%90%E3%83%B3%E3%83%89%E3%83%AA_%E3%82%A2%E3%82%A4%E3%82%AD%E3%83%A3%E3%83%83%E3%83%81%E7%94%BB%E5%83%8F_w750%C3%97h511.jpg',
  },

  // =========================================================================
  // 2026 ARCHIVED COLLABORATIONS & EXHIBITIONS
  // =========================================================================
  {
    id: 'collab-amnibus-agf-2026',
    category: 'popup_exhibition',
    region: 'JP',
    partner: 'AMNIBUS (ARMA BIANCA)',
    startDate: '2026-11-01',
    endDate: '2026-11-30',
    periodDisplay: '2026/11 (AGF2026 先行 / 受注)',
    title: {
      'zh-CN': 'AMNIBUS × Ave Mujica（AGF2026 出展 & 受注限定系列）',
      'zh-TW': 'AMNIBUS × Ave Mujica（AGF2026 出展 & 受注限定系列）',
      ja: 'AMNIBUS「Ave Mujica」AGF2026 出展＆受注限定グッズ',
      en: 'AMNIBUS × Ave Mujica (AGF2026 & Made-to-Order Line)',
      ko: 'AMNIBUS × Ave Mujica (AGF2026 출품 & 수주 한정 굿즈)',
    },
    venue: {
      'zh-CN': '池袋 Sunshine City (AGF2026) · AMNIBUS 官方线上商城',
      'zh-TW': '池袋 Sunshine City (AGF2026) · AMNIBUS 官方線上商城',
      ja: '池袋サンシャインシティ（AGF2026）・AMNIBUS通販サイト',
      en: 'Ikebukuro Sunshine City (AGF2026) & AMNIBUS Online Store',
      ko: '이케부쿠로 선샤인 시티(AGF2026) · AMNIBUS 온라인 스토어',
    },
    uikaHighlights: {
      'zh-CN': '主打日常穿搭与生活杂货路线，推出 Doloris / 初华主题服饰、马克杯、特制亚克力立牌与画板',
      'zh-TW': '主打日常穿搭與生活雜貨路線，推出 Doloris / 初華主題服飾、馬克杯、特製壓克力立牌與畫板',
      ja: '日常使いしやすいアパレル・マグカップ・特製アクリルスタンド・パネル等をAGF2026先行＆受注展開',
      en: 'Everyday lifestyle apparel, mugs, specialty acrylic stands, and art panels premiered at AGF2026 and via made-to-order',
      ko: '일상복 어패럴, 머그컵, 특제 아크릴 스탠드, 아트 패널 등을 AGF2026 선행 및 수주 판매',
    },
    summary: {
      'zh-CN': '由 ARMA BIANCA 旗下品牌 AMNIBUS 企划的日常风正版授权周边系列，并于 2026 年 11 月 AGF2026 现场出展。',
      'zh-TW': '由 ARMA BIANCA 旗下品牌 AMNIBUS 企劃的日常風正版授權周邊系列，並於 2026 年 11 月 AGF2026 現場出展。',
      ja: 'ARMA BIANCAの「AMNIBUS」による公式ライセンスグッズ。AGF2026出展に合わせて先行・受注販売を展開。',
      en: 'Officially licensed lifestyle merchandise line by AMNIBUS (ARMA BIANCA), showcased at AGF2026 in Ikebukuro.',
      ko: 'ARMA BIANCA 산하 AMNIBUS의 공식 라이선스 굿즈 라인업. 2026년 11월 AGF2026 출품 및 수주 전개.',
    },
    officialUrl: 'https://event.amnibus.com/agf2026/',
    imageUrl: 'https://img.event.amnibus.com/wp-content/uploads/4cddc738766c2b66eedcb9bd80c621b0.jpg',
  },
  {
    id: 'collab-jrcentral-oshitabi-2026',
    category: 'popup_exhibition',
    region: 'JP',
    partner: 'JR 东海「推し旅」',
    startDate: '2026-03-14',
    endDate: '2026-03-29',
    periodDisplay: '2026/03/14 – 2026/03/29',
    title: {
      'zh-CN': 'JR 东海「推し旅 × BanG Dream!」POP UP SHOP ～Thanks Party！～',
      'zh-TW': 'JR 東海「推し旅 × BanG Dream!」POP UP SHOP ～Thanks Party！～',
      ja: 'JR東海×BanG Dream!10周年 POP UP SHOP ～Thanks Party!～',
      en: 'JR Central "Oshitabi × BanG Dream!" POP UP SHOP ~Thanks Party!~',
      ko: 'JR 도카이 「오시타비 × BanG Dream!」 POP UP SHOP ~Thanks Party!~',
    },
    venue: {
      'zh-CN': '名古屋 三省堂书店名古屋店（JR 东海「推し旅」10 周年收官快闪）',
      'zh-TW': '名古屋 三省堂書店名古屋店（JR 東海「推し旅」10 週年收官快閃）',
      ja: '三省堂書店 名古屋店（JR東海「推し旅」10周年フィナーレ企画）',
      en: 'Sanseido Bookstore Nagoya (JR Central "Oshitabi" 10th Anniv. Finale)',
      ko: '나고야 산세이도 서점 나고야점 (JR 도카이 「오시타비」 10주년 피날레)',
    },
    uikaHighlights: {
      'zh-CN': '展出新绘印象服装与等身立牌，发售「Thanks Party！」纪念画框立牌、徽章、挂画与贴纸',
      'zh-TW': '展出新繪印象服裝與等身立牌，發售「Thanks Party！」紀念畫框立牌、徽章、掛畫與貼紙',
      ja: '描き下ろしイメージ衣装＆等身大パネル展示、Ave Mujica限定グッズ（アクスタ・缶バッジ・タペストリー等）販売',
      en: 'Special costume & life-size standee exhibition plus Ave Mujica "Thanks Party!" framed stands, badges & tapestries',
      ko: '신규 일러스트 의상·등신대 패널 전시 및 Ave Mujica 한정 아크릴 스탠드·캔뱃지·태피스트리 판매',
    },
    summary: {
      'zh-CN': 'JR 东海「推し旅」与 BanG Dream! 10 周年长期联动企划的收官快闪店，包含 Ave Mujica 成员专属新绘周边与特别展示。',
      'zh-TW': 'JR 東海「推し旅」與 BanG Dream! 10 週年長期聯名企劃的收官快閃店，包含 Ave Mujica 成員專屬新繪周邊與特別展示。',
      ja: 'JR東海「推し旅」×バンドリ！10周年長期コラボのフィナーレを飾るPOP UP SHOP。Ave Mujica描き下ろしグッズも展開。',
      en: 'Finale pop-up shop of the JR Central "Oshitabi" × BanG Dream! 10th Anniversary campaign at Sanseido Nagoya.',
      ko: 'JR 도카이 「오시타비」 × 뱅드림! 10주년 장기 콜라보 피날레 팝업 스토어.',
    },
    officialUrl: 'https://prtimes.com/main/html/rd/p/000000008.000167042.html',
    imageUrl: 'https://prcdn.freetls.fastly.net/release_image/167042/8/167042-8-fb0ed782524e450f8347a6d656511dcd-3900x2194.jpg?format=jpeg&auto=webp&fit=bounds&width=1200&height=630',
  },
  {
    id: 'collab-nagoya-parco-2026',
    category: 'popup_exhibition',
    region: 'JP',
    partner: '名古屋 PARCO',
    startDate: '2026-01-31',
    endDate: '2026-02-22',
    periodDisplay: '2026/01/31 – 2026/02/22',
    title: {
      'zh-CN': '『It\'s MyGO!!!!! × Ave Mujica』合同企划展 in 名古屋',
      'zh-TW': '『It\'s MyGO!!!!! × Ave Mujica』合同企劃展 in 名古屋',
      ja: '『It\'s MyGO!!!!! × Ave Mujica』合同企画展 in 名古屋',
      en: '"It\'s MyGO!!!!! × Ave Mujica" Joint Exhibition in Nagoya',
      ko: '『It\'s MyGO!!!!! × Ave Mujica』 합동 기획전 in 나고야',
    },
    venue: {
      'zh-CN': '名古屋 PARCO 展馆',
      'zh-TW': '名古屋 PARCO 展館',
      ja: '名古屋パルコ 特設会場',
      en: 'Nagoya PARCO Exhibition Space',
      ko: '나고야 PARCO 특설 전시장',
    },
    uikaHighlights: {
      'zh-CN': '两支乐队动画设定资料、场景重现、角色立牌打卡区及会场纪念周边贩售',
      'zh-TW': '兩支樂團動畫設定資料、場景重現、角色立牌打卡區及會場紀念周邊販售',
      ja: '両バンドのアニメ展示・フォトスポット・企画展オリジナルグッズ販売を実施',
      en: 'Joint anime production gallery, photo spots, and exhibition-exclusive commemorative goods for both bands',
      ko: '두 밴드의 애니메이션 설정 자료 전시, 포토존 및 기획전 오리지널 굿즈 판매',
    },
    summary: {
      'zh-CN': '聚焦《It\'s MyGO!!!!!》与《Ave Mujica》双作世界观的名古屋巡回合同企划展，完整回顾两团交错的故事线。',
      'zh-TW': '聚焦《It\'s MyGO!!!!!》與《Ave Mujica》雙作世界觀的名古屋巡迴合同企劃展，完整回顧兩團交錯的故事線。',
      ja: '『It\'s MyGO!!!!!』と『Ave Mujica』の世界観を横断展示した名古屋パルコでの合同企画展。',
      en: 'Joint exhibition at Nagoya PARCO celebrating the intertwined worlds of "It\'s MyGO!!!!!" and "Ave Mujica".',
      ko: '나고야 PARCO에서 열린 두 작품의 세계관을 아우르는 합동 기획전.',
    },
    officialUrl: 'https://bang-dream.com/news/2231/',
    imageUrl: '/images/collabs/nagoya-parco-2026.jpg',
  },

  // =========================================================================
  // 2024 – 2025 ARCHIVED COLLABORATIONS & PRIZES
  // =========================================================================
  {
    id: 'collab-molly-veritas-2025',
    category: 'arcade_cvs',
    region: 'JP',
    partner: 'MOLLY.ONLINE / モーリーファンタジー',
    startDate: '2025-12-01',
    endDate: '2025-12-31',
    periodDisplay: '2025/12 景品展开',
    title: {
      'zh-CN': 'MOLLY.ONLINE 限定景品「Veritas 大型立体立牌 & ぷちっしゅ！」',
      'zh-TW': 'MOLLY.ONLINE 限定景品「Veritas 大型立體立牌 & ぷちっしゅ！」',
      ja: 'モーリーファンタジー限定「ビッグジオラマアクリルスタンド “Veritas” ver. ＆ ぷちっしゅ！」',
      en: 'MOLLY.ONLINE Exclusive Prizes ("Veritas" Big Diorama Stand & Puchishu!)',
      ko: 'MOLLY.ONLINE 한정 경품 (「Veritas」 빅 디오라마 스탠드 & 푸칫슈!)',
    },
    venue: {
      'zh-CN': '日本全国 Molly Fantasy 门店 · MOLLY.ONLINE 线上抓娃娃',
      'zh-TW': '日本全國 Molly Fantasy 門市 · MOLLY.ONLINE 線上夾娃娃',
      ja: '全国モーリーファンタジー・PALO・オンラインクレーン「MOLLY.ONLINE」',
      en: 'Molly Fantasy / PALO Arcades & MOLLY.ONLINE Crane Game',
      ko: '일본 전국 몰리 판타지 · PALO · 온라인 크레인 MOLLY.ONLINE',
    },
    uikaHighlights: {
      'zh-CN': '采用 3rd LIVE「Veritas」主视觉的 Doloris 大型立体立牌与 Q 版毛绒景品「ぷちっしゅ！」',
      'zh-TW': '採用 3rd LIVE「Veritas」主視覺的 Doloris 大型立體立牌與 Q 版絨毛景品「ぷちっしゅ！」',
      ja: '3rd LIVE「Veritas」KV使用のドロリス大型ジオラマアクスタ＆デフォルメぬいぐるみ「ぷちっしゅ！」',
      en: 'Doloris big diorama acrylic stand using 3rd LIVE "Veritas" key visual plus deformed "Puchishu!" plush prizes',
      ko: '3rd LIVE 「Veritas」 키 비주얼 돌로리스 빅 디오라마 아크릴 스탠드 & 미니 인형 「푸칫슈!」',
    },
    summary: {
      'zh-CN': 'AEON Fantasy 旗下 Molly Fantasy 独家推出的 Ave Mujica 景品企划，属非卖品抓娃娃限定规格。',
      'zh-TW': 'AEON Fantasy 旗下 Molly Fantasy 獨家推出的 Ave Mujica 景品企劃，屬非賣品夾娃娃限定規格。',
      ja: 'モーリーファンタジー・MOLLY.ONLINE限定で展開されたAve Mujicaプライズ景品。',
      en: 'Arcade-exclusive prize lineup by Molly Fantasy & MOLLY.ONLINE featuring 3rd LIVE "Veritas" visuals.',
      ko: '몰리 판타지 및 MOLLY.ONLINE 한정으로 전개된 Ave Mujica 아케이드 경품 라인업.',
    },
    officialUrl: 'https://prtimes.com/main/html/rd/p/000001134.000060567.html',
    imageUrl: 'https://prcdn.freetls.fastly.net/release_image/60567/1134/60567-1134-9bd10e2c806e2b036093daf6954e3153-1601x901.jpg?format=jpeg&auto=webp&fit=bounds&width=1200&height=630',
  },
  {
    id: 'collab-prize-doloris-2025',
    category: 'arcade_cvs',
    region: 'JP',
    partner: 'Bushiroad Creative (Prize)',
    startDate: '2025-06-20',
    endDate: '2025-09-30',
    periodDisplay: '2025/06/20 起全国展开',
    title: {
      'zh-CN': 'BanG Dream! 优质景品手办「Ave Mujica Doloris（舞台服）」',
      'zh-TW': 'BanG Dream! 優質景品模型「Ave Mujica Doloris（舞台服）」',
      ja: 'BanG Dream! プレミアムフィギュア Ave Mujica ドロリス',
      en: 'BanG Dream! Premium Prize Figure: Ave Mujica Doloris (Stage Outfit)',
      ko: 'BanG Dream! 프리미엄 피규어 Ave Mujica 돌로리스 (무대 의상)',
    },
    venue: {
      'zh-CN': '日本全国街机游艺中心 · 线上抓娃娃机景品',
      'zh-TW': '日本全國街機遊藝中心 · 線上夾娃娃機景品',
      ja: '全国アミューズメント施設・オンラインクレーンゲーム',
      en: 'Japanese Amusement Centers & Online Crane Games',
      ko: '일본 전국 아케이드 게임센터 · 온라인 크레인 게임',
    },
    uikaHighlights: {
      'zh-CN': '全高约 180mm，定格「欢迎来到 Ave Mujica 的世界」经典假面舞台手势与华丽舞台服褶皱',
      'zh-TW': '全高約 180mm，定格「歡迎來到 Ave Mujica 的世界」經典假面舞台手勢與華麗舞台服褶皺',
      ja: '全高約180mm。『ようこそ、Ave Mujicaの世界へ』のライブポーズと衣装の質感を再現したプライズフィギュア',
      en: '~180mm prize statue capturing Doloris\'s signature "Welcome to the world of Ave Mujica" stage pose and gown',
      ko: '전고 약 180mm. 「어서 오세요, Ave Mujica의 세계로」 라이브 포즈와 무대 의상의 질감을 재현한 경품 피규어',
    },
    summary: {
      'zh-CN': 'Bushiroad Creative 推出的首款 Doloris 舞台服造型景品手办（全 1 种，非卖品），与 2026 年的「三角初华 制服 ver.」构成昼夜双形态收藏对偶。',
      'zh-TW': 'Bushiroad Creative 推出的首款 Doloris 舞台服造型景品模型（全 1 種，非賣品），與 2026 年的「三角初華 制服 ver.」構成晝夜雙形態收藏對偶。',
      ja: 'ブシロードクリエイティブによるドロリス舞台衣装プライズフィギュア（全1種）。2026年の「三角初華 制服ver.」と対を成す造形。',
      en: 'First stage-outfit prize figure of Doloris by Bushiroad Creative, pairing with the 2026 Uika Misumi Uniform Ver. prize figure.',
      ko: '부시로드 크리에이티브의 첫 돌로리스 무대 의상 경품 피규어. 2026년 「미스미 우이카 교복 ver.」과 주야 쌍을 이룸.',
    },
    officialUrl: 'https://prize.bushiroad-creative.com/product/8429/',
    imageUrl: 'https://prize.bushiroad-creative.com/wordpress/wp-content/uploads/2025/01/27190114/Doloris_figure_main_nasi.jpg',
    goodsLink: '/goods?era=2026',
  },
  {
    id: 'collab-animate-cafe-cn-2025',
    category: 'cafe_ktv',
    region: 'CN',
    partner: 'animate cafe / Bilibili 会员购',
    startDate: '2025-04-30',
    endDate: '2025-06-10',
    periodDisplay: '2025/04/30 – 2025/06/10',
    title: {
      'zh-CN': 'BanG Dream! Ave Mujica × animate cafe（上海大悦城 / 北京场）',
      'zh-TW': 'BanG Dream! Ave Mujica × animate cafe（上海大悅城 / 北京場）',
      ja: 'BanG Dream! Ave Mujica × animate cafe（上海・北京開催）',
      en: 'BanG Dream! Ave Mujica × animate cafe (Shanghai & Beijing)',
      ko: 'BanG Dream! Ave Mujica × animate cafe (상하이 · 베이징)',
    },
    venue: {
      'zh-CN': '上海静安大悦城店 · 北京 animate cafe STAND（B站会员购预约）',
      'zh-TW': '上海靜安大悅城店 · 北京 animate cafe STAND（B站會員購預約）',
      ja: '上海静安大悦城・北京 animate cafe STAND（bilibili会員購予約制）',
      en: 'Shanghai Joy City & Beijing animate cafe STAND (via Bilibili Mall)',
      ko: '상하이 징안 조이시티 · 베이징 animate cafe STAND (빌리빌리 예약)',
    },
    uikaHighlights: {
      'zh-CN': '三角初华 / Doloris 主题特调饮品、Gratte 印花拿铁与限定角色徽章、立牌、色纸周边',
      'zh-TW': '三角初華 / Doloris 主題特調飲品、Gratte 印花拿鐵與限定角色徽章、立牌、色紙周邊',
      ja: '三角初華／ドロリスモチーフの限定ドリンク・Gratte、缶バッジ・アクスタ・色紙など中国開催限定グッズ',
      en: 'Uika / Doloris themed menu, Gratte printed lattes, and China-venue exclusive badges, stands, and shikishi',
      ko: '미스미 우이카 / 돌로리스 테마 메뉴, Gratte 프린트 라떼 및 중국 매장 한정 캔뱃지·아크릴 스탠드·색지',
    },
    summary: {
      'zh-CN': 'TV 动画播毕热度高峰期落地中国大陆的官方授权主题咖啡厅，需通过 Bilibili 会员购预约入场，反响热烈。',
      'zh-TW': 'TV 動畫播畢熱度高峰期落地中國大陸的官方授權主題咖啡廳，需透過 Bilibili 會員購預約入場，反響熱烈。',
      ja: 'TVアニメ放送直後に中国本土（上海・北京）で展開された公式コラボカフェ。bilibili会員購による予約制で開催。',
      en: 'Officially licensed mainland China theme cafe held in Shanghai and Beijing right after the TV anime finale.',
      ko: 'TV 애니메이션 종영 직후 중국 상하이·베이징에서 개최된 공식 라이선스 테마 카페.',
    },
    officialUrl: 'https://mall.bilibili.com/neul-next/ticket-renovation/detail.html?id=100705',
    imageUrl: 'https://i0.hdslb.com/bfs/openplatform/202504/KBJwFy0V1744700418597.jpeg',
  },
  {
    id: 'collab-gigo-2025',
    category: 'arcade_cvs',
    region: 'JP',
    partner: 'GiGO (GENDA)',
    startDate: '2025-04-25',
    endDate: '2025-05-18',
    periodDisplay: '2025/04/25 – 2025/05/18',
    title: {
      'zh-CN': 'BanG Dream! GiGO 2025 春季联动（MyGO!!!!! × Ave Mujica）',
      'zh-TW': 'BanG Dream! GiGO 2025 春季聯名（MyGO!!!!! × Ave Mujica）',
      ja: 'BanG Dream! GiGO キャンペーン 2025 MyGO!!!!!×Ave Mujica',
      en: 'BanG Dream! GiGO Campaign Spring 2025 (MyGO!!!!! × Ave Mujica)',
      ko: 'BanG Dream! GiGO 캠페인 2025 봄 (MyGO!!!!! × Ave Mujica)',
    },
    venue: {
      'zh-CN': '秋叶原 · 札幌 · 仙台 · 名古屋 · 京都 · 大阪道顿堀 · 福冈天神等全国 GiGO',
      'zh-TW': '秋葉原 · 札幌 · 仙台 · 名古屋 · 京都 · 大阪道頓堀 · 福岡天神等全國 GiGO',
      ja: '秋葉原・札幌・仙台・ささしま・京都・大阪道頓堀・岡山・福岡天神ほか全国GiGO',
      en: 'Major GiGO Stores across Japan (Akihabara, Sapporo, Osaka, Fukuoka, etc.)',
      ko: '아키하바라·삿포로·센다이·나고야·교토·오사카·후쿠오카 등 전국 GiGO',
    },
    uikaHighlights: {
      'zh-CN': 'GiGO 专属新绘插画周边、抓娃娃限定景品及联名餐饮特典',
      'zh-TW': 'GiGO 專屬新繪插畫周邊、夾娃娃限定景品及聯名餐飲特典',
      ja: '描き下ろしイラスト使用の限定グッズ・プライズ・飲食キャンペーンを展開',
      en: 'Exclusive newly drawn illustrations for arcade prizes, campaign merch, and themed food novelties',
      ko: '신규 일러스트 한정 굿즈, 아케이드 경품 및 콜라보 푸드 노벨티 전개',
    },
    summary: {
      'zh-CN': '2025 年春季黄金周期间举办的 MyGO!!!!! × Ave Mujica 首届大型 GiGO 全国联动，奠定了每年跨界游艺合作的传统。',
      'zh-TW': '2025 年春季黃金週期間舉辦的 MyGO!!!!! × Ave Mujica 首屆大型 GiGO 全國聯名，奠定了每年跨界遊藝合作的傳統。',
      ja: '2025年GW期に開催されたMyGO!!!!!×Ave Mujicaの全国GiGOコラボキャンペーン第1弾。',
      en: 'First major nationwide GiGO arcade campaign uniting MyGO!!!!! and Ave Mujica during Japan\'s 2025 Golden Week.',
      ko: '2025년 골든위크 기간에 열린 MyGO!!!!! × Ave Mujica 첫 전국 GiGO 콜라보 캠페인.',
    },
    officialUrl: 'https://bushiroad-creative.com/events/bangdreamgigo2025/',
    imageUrl: 'https://bushiroad-creative.com/wordpress/wp-content/uploads/2025/04/04161655/BCR1_GiGO_mygo_Ave-1-1024x345.jpg',
  },
  {
    id: 'collab-lawson-jp-2025',
    category: 'arcade_cvs',
    region: 'JP',
    partner: 'LAWSON (日本罗森)',
    startDate: '2025-04-01',
    endDate: '2025-04-30',
    periodDisplay: '2025/04 展开',
    title: {
      'zh-CN': 'BanG Dream! MyGO!!!!! × Ave Mujica × 日本罗森联动企划',
      'zh-TW': 'BanG Dream! MyGO!!!!! × Ave Mujica × 日本羅森聯名企劃',
      ja: 'BanG Dream! MyGO!!!!!×Ave Mujica ローソンキャンペーン',
      en: 'BanG Dream! MyGO!!!!! × Ave Mujica LAWSON Japan Campaign',
      ko: 'BanG Dream! MyGO!!!!! × Ave Mujica 일본 로손 캠페인',
    },
    venue: {
      'zh-CN': '日本全国 LAWSON 便利店 · @Loppi & HMV 线上预约',
      'zh-TW': '日本全國 LAWSON 便利商店 · @Loppi & HMV 線上預約',
      ja: '全国ローソン店舗・@Loppi・HMV&BOOKS online',
      en: 'LAWSON Stores Nationwide (Japan) & @Loppi / HMV Online',
      ko: '일본 전국 로손 매장 · @Loppi & HMV 온라인',
    },
    uikaHighlights: {
      'zh-CN': '罗森门店限定亚克力立牌、徽章、@Loppi 预约限定套组及高松灯 & Oblivionis 店内广播',
      'zh-TW': '羅森門市限定壓克力立牌、徽章、@Loppi 預約限定套組及高松燈 & Oblivionis 店內廣播',
      ja: '店頭限定アクリルスタンド・缶バッジ、@Loppi・HMV予約限定グッズ、オリジナル店内放送を実施',
      en: 'In-store acrylic stands & badges, @Loppi/HMV pre-order exclusives, and custom in-store voice announcements',
      ko: '매장 한정 아크릴 스탠드·캔뱃지, @Loppi·HMV 예약 한정 굿즈 및 오리지널 매장 방송 실시',
    },
    summary: {
      'zh-CN': '2025 年 4 月日本全国罗森便利店开展的大型联动活动，覆盖门店现货谷子与 @Loppi 预约限定款。',
      'zh-TW': '2025 年 4 月日本全國羅森便利商店開展的大型聯名活動，涵蓋門市現貨周邊與 @Loppi 預約限定款。',
      ja: '2025年4月に全国ローソンで実施された大型タイアップキャンペーン。店頭販売＆@Loppi予約商品を展開。',
      en: 'Nationwide Japanese convenience-store tie-in at LAWSON with in-store merch and @Loppi pre-order exclusives.',
      ko: '2025년 4월 일본 전국 로손 편의점에서 진행된 대형 콜라보 캠페인.',
    },
    officialUrl: 'https://www.lawson.co.jp/campaign/lop_bangdream_mygoavemujica/',
    imageUrl: 'https://www.lawson.co.jp/campaign/lop_bangdream_mygoavemujica/img/fb.jpg',
  },
  {
    id: 'collab-harajuku-popup-2025',
    category: 'popup_exhibition',
    region: 'JP',
    partner: 'UNIVERSAL MUSIC STORE HARAJUKU',
    startDate: '2025-01-06',
    endDate: '2025-01-20',
    periodDisplay: '2025/01/06 – 2025/01/20',
    title: {
      'zh-CN': 'MyGO!!!!! × Ave Mujica POP UP STORE at 原宿竹下通',
      'zh-TW': 'MyGO!!!!! × Ave Mujica POP UP STORE at 原宿竹下通',
      ja: 'BanG Dream! MyGO!!!!!×Ave Mujica POP UP STORE at UNIVERSAL MUSIC STORE HARAJUKU',
      en: 'MyGO!!!!! × Ave Mujica POP UP STORE at UNIVERSAL MUSIC STORE HARAJUKU',
      ko: 'MyGO!!!!! × Ave Mujica POP UP STORE at 하라주쿠',
    },
    venue: {
      'zh-CN': '东京原宿竹下通 UNIVERSAL MUSIC STORE HARAJUKU 1F · 3F',
      'zh-TW': '東京原宿竹下通 UNIVERSAL MUSIC STORE HARAJUKU 1F · 3F',
      ja: 'UNIVERSAL MUSIC STORE HARAJUKU 1F・3F（原宿竹下通り）',
      en: 'UNIVERSAL MUSIC STORE HARAJUKU 1F & 3F (Takeshita Street, Tokyo)',
      ko: 'UNIVERSAL MUSIC STORE HARAJUKU 1F·3F (도쿄 하라주쿠 다케시타 거리)',
    },
    uikaHighlights: {
      'zh-CN': '「Dawn and Dusk」闪卡立牌（¥1,760）、Doloris 立体立牌（¥2,200）、旋转木马风立牌及打卡场景',
      'zh-TW': '「Dawn and Dusk」閃卡立牌（¥1,760）、Doloris 立體立牌（¥2,200）、旋轉木馬風立牌及打卡場景',
      ja: '「Dawn and Dusk」きらりんアクスタ（1,760円）、ジオラマアクスタ（2,200円）、メリーゴーランド風アクスタ等',
      en: '"Dawn and Dusk" sparkling acrylic stands (¥1,760), Doloris diorama stand (¥2,200), carousel stands & photo spots',
      ko: '「Dawn and Dusk」 글리터 아크릴 스탠드(1,760엔), 돌로리스 디오라마 스탠드(2,200엔), 회전목마 스탠드 등',
    },
    summary: {
      'zh-CN': '纪念 TV 动画《BanG Dream! Ave Mujica》开播在原宿竹下通举办的大型双层快闪店，多款代表性立牌随后进入官方通贩。',
      'zh-TW': '紀念 TV 動畫《BanG Dream! Ave Mujica》開播在原宿竹下通舉辦的大型雙層快閃店，多款代表性立牌隨後進入官方通販。',
      ja: 'TVアニメ放送開始を記念して原宿竹下通りで開催された大型ポップアップストア。描き下ろし新作＆フォトスポットを展開。',
      en: 'Two-floor Harajuku pop-up store celebrating the TV anime premiere, debuting the "Dawn and Dusk" and diorama stand series.',
      ko: 'TV 애니메이션 방영 개시를 기념해 하라주쿠 다케시타 거리에서 열린 2개 층 대형 팝업 스토어.',
    },
    officialUrl: 'https://bang-dream.com/news/1972/',
    imageUrl: 'https://bushiroad-store.com/cdn/shop/files/BDP_AveMujica_POPUP_Dioramaacst_01_ari_800x.jpg?v=1736318762',
    goodsLink: '/goods?era=2025',
  },
  {
    id: 'collab-lawson-cn-2024',
    category: 'arcade_cvs',
    region: 'CN',
    partner: 'LAWSON China (中国罗森)',
    startDate: '2024-12-02',
    endDate: '2025-01-05',
    periodDisplay: '2024/12/02 – 2025/01/05',
    title: {
      'zh-CN': 'BanG Dream! It\'s MyGO!!!!! × Ave Mujica × 中国罗森联动企划',
      'zh-TW': 'BanG Dream! It\'s MyGO!!!!! × Ave Mujica × 中國羅森聯名企劃',
      ja: 'BanG Dream! It\'s MyGO!!!!!×Ave Mujica 中国ローソン限定コラボ',
      en: 'BanG Dream! It\'s MyGO!!!!! × Ave Mujica × LAWSON China Collaboration',
      ko: 'BanG Dream! It\'s MyGO!!!!! × Ave Mujica × 중국 로손 한정 콜라보',
    },
    venue: {
      'zh-CN': '中国大陆罗森门店 · 深圳/广州/厦门/上海等主题店 · 「罗森IP购」小程序',
      'zh-TW': '中國大陸羅森門市 · 深圳/廣州/廈門/上海等主題店 · 「羅森IP購」小程式',
      ja: '中国本土ローソン店舗・深圳／広州／廈門／上海ほかテーマ店・「罗森IP购」ミニプログラム',
      en: 'LAWSON Stores across Mainland China, Theme Stores (Shenzhen, Guangzhou, Xiamen, Shanghai) & LAWSON IP Go',
      ko: '중국 본토 로손 매장 · 선전/광저우/샤먼/상하이 등 테마 매장 · 로손 IP구 미니프로그램',
    },
    uikaHighlights: {
      'zh-CN': 'Ave Mujica 执事西装＋假面限定新绘，含三角初华 / Doloris 亚克力立牌、徽章、全息镭射票、毛绒挂件及威化收藏卡',
      'zh-TW': 'Ave Mujica 執事西裝＋假面限定新繪，含三角初華 / Doloris 壓克力立牌、徽章、全息雷射票、毛絨掛件及威化收藏卡',
      ja: 'Ave Mujica 執事スーツ＆仮面の新規描き下ろし展開。三角初華／ドロリスのアクスタ・缶バッジ・ホロチケット・ぬいぐるみ等を販売',
      en: 'Butler-suit & mask Ave Mujica key visual featuring Doloris / Uika acrylic stands, badges, holographic tickets, plush mascots & wafer cards',
      ko: '집사 정장 & 가면 신규 일러스트 전개. 미스미 우이카 / 돌로리스 아크릴 스탠드, 캔뱃지, 홀로그램 티켓, 봉제 마스코트 등 판매',
    },
    summary: {
      'zh-CN': '2024 年底至 2025 年初由中国罗森开展的中国限定大型联名企划，MyGO!!!!! 女仆装与 Ave Mujica 执事西装同台亮相，同步开设多城线下主题店并登陆「罗森IP购」。',
      'zh-TW': '2024 年底至 2025 年初由中國羅森開展的中國限定大型聯名企劃，MyGO!!!!! 女僕裝與 Ave Mujica 執事西裝同台亮相，同步開設多城線下主題店並登陸「羅森IP購」。',
      ja: '2024年末〜2025年初頭に中国ローソンで展開された現地限定大型コラボ。MyGO!!!!!のメイド衣装とAve Mujicaの執事スーツ衣装が並び、各地テーマ店と公式オンラインで販売。',
      en: 'Major China-exclusive LAWSON tie-in running Dec 2024 – Jan 2025, pairing MyGO!!!!! in maid uniforms with Ave Mujica in butler suits across theme stores and online merch.',
      ko: '2024년 말~2025년 초 중국 로손에서 진행된 현지 한정 대형 콜라보. MyGO!!!!! 메이드 의상과 Ave Mujica 집사 정장 비주얼로 테마 매장 및 온라인 굿즈를 전개.',
    },
    officialUrl: 'https://www.chinalawson.com.cn/',
    imageUrl: '/images/collabs/lawson-cn-2024.jpg',
  },
  {
    id: 'collab-schecter-signature',
    category: 'figure_gear',
    region: 'GLOBAL',
    partner: 'SCHECTER JAPAN',
    startDate: '2024-09-01',
    statusOverride: 'ongoing',
    periodDisplay: '2024 – 持续受注生产',
    title: {
      'zh-CN': 'SCHECTER × Ave Mujica Doloris 七弦签名电吉他（SIG & BC）',
      'zh-TW': 'SCHECTER × Ave Mujica Doloris 七弦簽名電吉他（SIG & BC）',
      ja: 'SCHECTER × Ave Mujica ドロリス 7弦シグネチャーギター（SIG / BC）',
      en: 'SCHECTER × Ave Mujica Doloris 7-String Signature Guitars (SIG & BC)',
      ko: 'SCHECTER × Ave Mujica 돌로리스 7현 시그니처 기타 (SIG & BC)',
    },
    venue: {
      'zh-CN': 'SCHECTER JAPAN 官方 · 日本全国授权乐器行受注',
      'zh-TW': 'SCHECTER JAPAN 官方 · 日本全國授權樂器行受注',
      ja: 'SCHECTER JAPAN公式・全国楽器店にて受注生産',
      en: 'SCHECTER JAPAN & Authorized Music Retailers (Made-to-Order)',
      ko: 'SCHECTER JAPAN 공식 · 일본 전국 악기점 수주 생산',
    },
    uikaHighlights: {
      'zh-CN': '顶配完全同款 AC-AR-07-AveMujica/Doloris/SIG（¥715,000 含税）与官方联名量产款 BC-AveMujica/Doloris（¥203,500 含税）',
      'zh-TW': '頂配完全同款 AC-AR-07-AveMujica/Doloris/SIG（¥715,000 含稅）與官方聯名量產款 BC-AveMujica/Doloris（¥203,500 含稅）',
      ja: 'アーティスト同仕様SIGモデル（税込715,000円）＆公式コラボBCモデル（税込203,500円）の2ライン展開',
      en: 'Flagship artist-spec SIG model (¥715,000 tax incl.) and official collaboration BC model (¥203,500 tax incl.)',
      ko: '아티스트 동일 사양 SIG 모델(715,000엔) 및 공식 콜라보 BC 모델(203,500엔) 7현 기타 2종 전개',
    },
    summary: {
      'zh-CN': '由著名吉他品牌 SCHECTER JAPAN 为 Doloris / 佐佐木李子量身打造的 7 弦暗夜金纹签名电吉他，含专属指板镶嵌与定制拾音器。详细规格请参阅音乐馆签名吉他档案。',
      'zh-TW': '由著名吉他品牌 SCHECTER JAPAN 為 Doloris / 佐佐木李子量身打造的 7 弦暗夜金紋簽名電吉他，含專屬指板鑲嵌與客製拾音器。詳細規格請參閱音樂館簽名吉他檔案。',
      ja: 'SCHECTER JAPANがドロリス／佐々木李子モデルとして製作した7弦シグネチャーギター。詳細スペックは音楽フロアの機材アーカイブをご参照ください。',
      en: 'Official 7-string signature electric guitars crafted by SCHECTER JAPAN for Doloris / Rico Sasaki. See the Music Hall Gear tab for authoritative specifications.',
      ko: 'SCHECTER JAPAN이 돌로리스 / 사사키 리코 사양으로 제작한 공식 7현 시그니처 일렉트릭 기타. 상세 사양은 음악관 시그니처 기타 아카이브에서 확인할 수 있습니다.',
    },
    officialUrl: 'https://schecter.co.jp/collaboration/4432/?products=ac-ar-07-avemujica%2Fdoloris%2Fsig',
    imageUrl: 'https://schecter.co.jp/wp-content/uploads/2025/08/doloris_fs2.png',
    goodsLink: '/music?tab=gear',
  },
];

import type { I18nMap } from './moenotes';

export interface GuitarSpec {
  id: string;
  seriesTag: string;
  model: string;
  price: string;
  desc: I18nMap;
  img: string;
  fallbackImg: string;
  specs: { label: string; value: string }[];
  footnote: I18nMap;
  officialUrl: string;
}

export interface PersonaDossier {
  codename: I18nMap;
  kicker: I18nMap;
  quote: I18nMap;
  summary: I18nMap;
  rows: { label: I18nMap; value: I18nMap }[];
}

export interface BondRelation {
  id: string;
  charId?: number;
  name: I18nMap;
  affiliation: I18nMap;
  tag: I18nMap;
  color: string;
  avatarUrl: string;
  desc: I18nMap;
}

export interface ChronicleEntry {
  id: string;
  date: string;
  era: '2023-2024' | '2025' | '2026';
  domain: 'live' | 'anime' | 'release' | 'birthday';
  venueOrMedia: I18nMap;
  title: I18nMap;
  desc: I18nMap;
  goodsEra: string;
}

export interface AnimeEpisodeRecord {
  id: string;
  work: 'mygo' | 'avemujica' | 'movie';
  epCode: string;
  latinTitle: string;
  meaning: I18nMap;
  uikaFocus: boolean;
  summary: I18nMap;
  keyMoment: I18nMap;
}

export interface DiscographyRecord {
  id: string;
  unit: 'Ave Mujica' | 'sumimi';
  kind: 'Mini Album' | 'Single' | 'Album' | 'Best Album' | 'Blu-ray' | 'Special CD';
  releaseDate: string;
  catalogNo: string;
  title: string;
  coverUrl: string;
  officialUrl: string;
  tracks: string[];
  note: I18nMap;
}

export interface LyricMotif {
  id: string;
  symbol: string;
  title: I18nMap;
  subtitle: string;
  desc: I18nMap;
  representativeTracks: string[];
}

export const DUAL_PERSONA_DOSSIER: { uika: PersonaDossier; doloris: PersonaDossier } = {
  uika: {
    codename: {
      'zh-CN': 'STARGAZER IN DAYLIGHT · 白昼星光下的少女',
      'zh-TW': 'STARGAZER IN DAYLIGHT · 白晝星光下的少女',
      ja: 'STARGAZER IN DAYLIGHT · 陽だまりと星見の少女',
      en: 'STARGAZER IN DAYLIGHT · Idol & Classmate',
    },
    kicker: {
      'zh-CN': '三角 初华 · sumimi Gt.&Vo. / 花咲川女子学园 1-B',
      'zh-TW': '三角 初華 · sumimi Gt.&Vo. / 花咲川女子學園 1-B',
      ja: '三角 初華 · sumimi Gt.&Vo. / 花咲川女子学園 1-B',
      en: 'Uika Misumi · sumimi Gt.&Vo. / Hanasakigawa 1-B',
    },
    quote: {
      'zh-CN': '「感觉用歌就能传达出去呢」',
      'zh-TW': '「用詩感覺就能傳達出去了。」',
      ja: '「詩って伝わる気がするよね」',
      en: '"Poems feel like they can really reach people, don\'t they?"',
    },
    summary: {
      'zh-CN':
        '花咲川女子学园高中一年级 B 班学生，与八幡海铃、椎名立希同班。作为双人偶像组合「sumimi」的吉他兼主唱展开演艺活动，平时喜欢去星象馆观赏星空、看电影与读书。与丰川祥子自幼相识，在收到祥子组建乐队的邀约时毫不犹豫地一口答应。',
      'zh-TW':
        '花咲川女子學園高一 B 班學生，與八幡海鈴、椎名立希同班。以偶像團體「sumimi」成員身分展開活動，喜歡去星象館看星星、看電影與閱讀。與豐川祥子自幼相識，面對組團邀約毫不猶豫地答應。',
      ja:
        '花咲川女子学園の高校1年生（1-B）。海鈴、立希とは同じクラス。アイドルユニット「sumimi」としても活動中。星を見ることやプラネタリウム鑑賞、映画鑑賞、読書が好き。祥子とは幼い頃からの知り合いで、バンドへの勧誘に二つ返事で応えた。',
      en:
        'A 1st-year student in Class 1-B at Hanasakigawa Girls\' Academy alongside Umiri and Taki, active in the idol unit "sumimi". She loves planetariums, films, and reading, and immediately accepted childhood friend Sakiko\'s invitation to form a band.',
    },
    rows: [
      {
        label: { 'zh-CN': '公开身份', 'zh-TW': '公開身分', ja: '表の顔', en: 'Public Role' },
        value: {
          'zh-CN': '偶像组合「sumimi」成员（搭档：纯田真奈 / CV. 反田叶月）',
          'zh-TW': '偶像組合「sumimi」成員（搭檔：純田真奈 / CV. 反田葉月）',
          ja: 'アイドルユニット「sumimi」メンバー（相方：純田まな / CV. 反田葉月）',
          en: 'Idol Unit "sumimi" (with Mana Sumida / CV. Hazuki Tanda)',
        },
      },
      {
        label: { 'zh-CN': '学园日常', 'zh-TW': '學園日常', ja: '学園生活', en: 'School Life' },
        value: {
          'zh-CN': '花咲川女子学园 高一 B 班（与八幡海铃、椎名立希同班）',
          'zh-TW': '花咲川女子學園 高一 B 班（與八幡海鈴、椎名立希同班）',
          ja: '花咲川女子学園 高校1年B組（海鈴・立希と同級）',
          en: "Hanasakigawa Girls' Academy Class 1-B (with Umiri & Taki)",
        },
      },
      {
        label: { 'zh-CN': '兴趣与喜好', 'zh-TW': '興趣與喜好', ja: '趣味・好きな食べ物', en: 'Hobbies & Favorites' },
        value: {
          'zh-CN': '星象馆观星、电影鉴赏、读书 ／ 喜爱腌橄榄、鱼、素面',
          'zh-TW': '星象館觀星、電影欣賞、閱讀 ／ 喜愛醃漬橄欖、魚、素麵',
          ja: 'プラネタリウム鑑賞・映画鑑賞・読書 ／ オリーブのマリネ・魚・そうめん',
          en: 'Planetariums, films, reading · Loves pickled olives, fish & somen',
        },
      },
      {
        label: { 'zh-CN': '乐队契机', 'zh-TW': '樂團契機', ja: '加入の経緯', en: 'Joining the Band' },
        value: {
          'zh-CN': '与丰川祥子自幼相识，受到祥子邀约后毫不犹豫地加入 Ave Mujica',
          'zh-TW': '與豐川祥子自幼相識，受到祥子邀約後毫不猶豫加入 Ave Mujica',
          ja: '祥子とは幼い頃からの知り合いで、バンドへの勧誘に二つ返事で応えた',
          en: 'Known Sakiko since childhood and readily agreed when invited to join Ave Mujica',
        },
      },
    ],
  },
  doloris: {
    codename: {
      'zh-CN': 'MASQUERADE OF SORROW · 执掌悲叹的假面歌姬',
      'zh-TW': 'MASQUERADE OF SORROW · 執掌悲嘆的假面歌姬',
      ja: 'MASQUERADE OF SORROW · 悲しみを統べる仮面の歌姫',
      en: 'MASQUERADE OF SORROW · Gothic Frontwoman & Lyricist',
    },
    kicker: {
      'zh-CN': 'Doloris / ドロリス · Ave Mujica Gt.&Vo. & 作词担当',
      'zh-TW': 'Doloris / ドロリス · Ave Mujica Gt.&Vo. & 作詞擔當',
      ja: 'ドロリス / Doloris · Ave Mujica Gt.&Vo.・作詞担当',
      en: 'Doloris · Ave Mujica Lead Vocal, 7-String Guitar & Lyricist',
    },
    quote: {
      'zh-CN': '「我，无惧悲伤。」',
      'zh-TW': '「我，無懼悲傷。」',
      ja: '「我、悲しみを恐れるなかれ。」',
      en: '"I shall not fear sorrow."',
    },
    summary: {
      'zh-CN':
        '当暗夜假面舞会的帷幕拉起，温和的偶像戴上蕾丝半脸假面，化身为代号「悲叹（Doloris）」的哥特乐队主唱兼七弦主音吉他手。她亲笔为 Ave Mujica 撰写每一首叩问命运与伤痛的歌词，以极具穿透力的高亢声线与沉重轰鸣的七弦失真统御全场——将隐秘的爱意、惶恐与孤注一掷尽数熔铸进歌声之中。',
      'zh-TW':
        '當暗夜假面舞會的帷幕拉起，溫和的偶像戴上蕾絲半臉假面，化身為代號「悲嘆（Doloris）」的哥特樂團主唱兼七弦主音吉他手。她親筆為 Ave Mujica 撰寫每一首叩問命運與傷痛的歌詞，以極具穿透力的高亢聲線與沉重轟鳴的七弦失真統御全場。',
      ja:
        'マスカレードの幕が上がるとき、穏やかなアイドルは黒い仮面を纏い「悲しみ」の名を持つドロリスへと変貌する。7弦ギターの重低音と圧倒的なハイトーンボーカルでステージの中央に君臨し、Ave Mujicaの全楽曲の詞を紡ぐ作詞家として、秘めた執着と祈りをゴシックな劇音楽へと昇華させる。',
      en:
        'When the masquerade curtain rises, the gentle idol dons her black lace mask to become "Doloris" (Sorrow). Wielding a custom 7-string SCHECTER guitar at center stage and penning Ave Mujica\'s lyrics, she channels hidden longing and devotion into soaring gothic metal.',
    },
    rows: [
      {
        label: { 'zh-CN': '舞台代号', 'zh-TW': '舞台代號', ja: 'ステージネーム', en: 'Stage Name' },
        value: {
          'zh-CN': 'Doloris（拉丁语“悲叹 / 苦痛”，源自月球「悲湖 Lacus Doloris」）',
          'zh-TW': 'Doloris（拉丁語「悲嘆 / 苦痛」，源自月球「悲湖 Lacus Doloris」）',
          ja: 'ドロリス / Doloris（ラテン語で「悲しみ」・月の『悲しみの湖』に由来）',
          en: 'Doloris (Latin for "Sorrow", named after Lunar mare Lacus Doloris)',
        },
      },
      {
        label: { 'zh-CN': '乐队职责', 'zh-TW': '樂團職責', ja: 'バンドでの役割', en: 'Band Role' },
        value: {
          'zh-CN': '中央主唱 (Center Vocal)、七弦电吉他手 & 乐队全曲作词担当',
          'zh-TW': '中央主唱 (Center Vocal)、七弦電吉他手 & 樂團全曲作詞擔當',
          ja: 'センターボーカル・7弦ギター・Ave Mujica 作詞担当',
          en: 'Center Vocalist, 7-String Guitarist & Band Lyricist',
        },
      },
      {
        label: { 'zh-CN': '使用乐器', 'zh-TW': '使用樂器', ja: '使用ギター', en: 'Signature Guitar' },
        value: {
          'zh-CN': 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（定制金色护板七弦琴）',
          'zh-TW': 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（客製金色護板七弦琴）',
          ja: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（7弦フラッグシップ）',
          en: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG (7-String)',
        },
      },
      {
        label: { 'zh-CN': '词作美学', 'zh-TW': '詞作美學', ja: '作詞の世界観', en: 'Lyric Aesthetics' },
        value: {
          'zh-CN': '双月、提线人偶、伪装与真颜、囚笼中的救赎与献身',
          'zh-TW': '雙月、提線人偶、偽裝與真顏、囚籠中的救贖與獻身',
          ja: 'ふたつの月、操り人形、偽りと素顔、檻の中の祈りと献身',
          en: 'Twin moons, marionettes, masks vs. true faces, devotion within a cage',
        },
      },
    ],
  },
};

export const UIKA_BONDS: BondRelation[] = [
  {
    id: 'sakiko',
    charId: 10,
    name: {
      'zh-CN': '丰川 祥子 / Oblivionis',
      'zh-TW': '豐川 祥子 / Oblivionis',
      ja: '豊川 祥子 / オブリビオニス',
      en: 'Sakiko Togawa / Oblivionis',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Key. · 命运的引力中心', 'zh-TW': 'Ave Mujica Key. · 命運的引力中心', ja: 'Ave Mujica Key. · 運命の原点', en: 'Ave Mujica Key. · Childhood Star' },
    tag: { 'zh-CN': '幼驯染 / 共犯与救赎', 'zh-TW': '青梅竹馬 / 共犯與救贖', ja: '幼馴染・憧憬と献身', en: 'Childhood Bond & Devotion' },
    color: '#7799cc',
    avatarUrl: 'https://assets.bdon.moe/ja/Character/Image/10/character_face_icon/character_face_icon.webp',
    desc: {
      'zh-CN':
        '自幼在海岛夏夜一同仰望星空的特别存在。收到祥子组建 Ave Mujica 的邀约时毫不犹豫地答应，在乐队动摇与崩解之际始终渴望握紧祥子的手，将全部情感倾注进写给她的歌词之中。',
      'zh-TW':
        '自幼在海島夏夜一同仰望星空的特別存在。收到祥子組建 Ave Mujica 的邀約時毫不猶豫地答應，始終渴望留在祥子身邊並將情感傾注於歌詞之中。',
      ja:
        '幼い頃からの特別な存在。バンドへの勧誘に二つ返事で応え、どれほど嵐に見舞われても「さきちゃんの隣にいたい」と願い続け、その想いを歌詞と歌声に託す。',
      en:
        'Her irreplaceable childhood connection since gazing at the summer stars together. She joined Ave Mujica without hesitation, pouring her devotion to Sakiko into every lyric she writes.',
    },
  },
  {
    id: 'mana',
    name: {
      'zh-CN': '纯田 真奈 (Sumida Mana)',
      'zh-TW': '純田 真奈 (Sumida Mana)',
      ja: '純田 まな (CV. 反田葉月)',
      en: 'Mana Sumida (sumimi)',
    },
    affiliation: { 'zh-CN': '偶像组合 sumimi 搭档', 'zh-TW': '偶像組合 sumimi 搭檔', ja: 'アイドルユニット「sumimi」相方', en: 'Idol Duo "sumimi" Partner' },
    tag: { 'zh-CN': '白昼舞台的暖阳', 'zh-TW': '白晝舞台的暖陽', ja: '陽だまりの相棒', en: 'Daylight Idol Partner' },
    color: '#f59e0b',
    avatarUrl: 'https://anime.bang-dream.com/avemujica/wordpress/wp-content/themes/avemujica_0102/assets/images/common/character/nav_mana.jpg',
    desc: {
      'zh-CN':
        '与初华共同组成人气双人偶像团体「sumimi」的搭档（喜爱甜甜圈的天真元气少女）。无论初华多么忙碌或心事重重，真奈纯粹直率的关心总能照亮初华作为偶像的日常一侧。',
      'zh-TW':
        '與初華共同組成人氣雙人偶像團體「sumimi」的搭檔。真奈純粹直率的關心總能照亮初華作為偶像的日常一側。',
      ja:
        'アイドルユニット「sumimi」のパートナー。天真爛漫でドーナツ好きのまなの真っ直ぐな明るさは、多忙と秘密を抱える初華にとって日常を繋ぎ止める温かい光となっている。',
      en:
        'Uika\'s cheerful partner in the popular idol unit "sumimi". Mana\'s bright, unconditional warmth anchors Uika\'s everyday idol life.',
    },
  },
  {
    id: 'tomori',
    charId: 1,
    name: {
      'zh-CN': '高松 灯 (Takamatsu Tomori)',
      'zh-TW': '高松 燈 (Takamatsu Tomori)',
      ja: '高松 燈 (MyGO!!!!! Vo.)',
      en: 'Tomori Takamatsu (MyGO!!!!!)',
    },
    affiliation: { 'zh-CN': 'MyGO!!!!! Vo. · 羽丘女子学园', 'zh-TW': 'MyGO!!!!! Vo. · 羽丘女子學園', ja: 'MyGO!!!!! Vo. · 羽丘女子学園', en: "MyGO!!!!! Vo. · Haneoka Girls' High" },
    tag: { 'zh-CN': '星象馆的词作共鸣', 'zh-TW': '星象館的詞作共鳴', ja: '星と詩の共鳴', en: 'Stargazing & Poetry' },
    color: '#77BBDD',
    avatarUrl: 'https://assets.bdon.moe/ja/Character/Image/1/character_face_icon/character_face_icon.webp',
    desc: {
      'zh-CN':
        '在天文馆偶遇并展开对话的 MyGO!!!!! 主唱（羽丘女子学园学生）。初华“感觉写成歌就能传达出去呢”的温柔鼓励，不仅推了迷茫的灯一把，也映照着初华自己写词时的心境。',
      'zh-TW':
        '在天文館偶遇並展開對話的 MyGO!!!!! 主唱（羽丘女子學園學生）。初華「用詩感覺就能傳達出去了」的鼓勵推了迷茫的燈一把。',
      ja:
        'プラネタリウムで言葉を交わした羽丘女子学園のボーカリスト。「詩って伝わる気がするよね」という初華の言葉は燈の背中を押し、同時に初華自身の作詞観とも重なっている。',
      en:
        "MyGO!!!!!'s vocalist from Haneoka Girls' High, whom Uika met at the planetarium. Uika's gentle words that songs can reach people's hearts encouraged Tomori and mirror her own lyricwriting creed.",
    },
  },
  {
    id: 'mutsumi',
    charId: 7,
    name: {
      'zh-CN': '若叶 睦 / Mortis',
      'zh-TW': '若葉 睦 / Mortis',
      ja: '若葉 睦 / モーティス',
      en: 'Mutsumi Wakaba / Mortis',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Gt. · 双吉他搭档', 'zh-TW': 'Ave Mujica Gt. · 雙吉他搭檔', ja: 'Ave Mujica Gt. · ツインギター', en: 'Ave Mujica Gt. · Twin Guitar' },
    tag: { 'zh-CN': '镜面般的守护者', 'zh-TW': '鏡面般的守護者', ja: '祥子を巡る鏡像', en: 'Twin 7-String & Mirror Foil' },
    color: '#779977',
    avatarUrl: 'https://assets.bdon.moe/ja/Character/Image/7/character_face_icon/character_face_icon.webp',
    desc: {
      'zh-CN':
        '同样自幼熟识祥子、在舞台上与初华分立左右的双七弦吉他搭档。两人对祥子怀有不同形态却同样深重的关怀，在漫长的排练与动荡中逐渐建立起细腻的同伴羁绊。',
      'zh-TW':
        '同樣自幼熟識祥子、在舞台上與初華分立左右的雙七弦吉他搭檔。在漫長的排練與動盪中建立起細膩的同伴羈絆。',
      ja:
        'ステージで対をなす7弦ギターの相棒であり、同じく祥子を深く想う存在。ぶつかり合いや揺らぎを経ながら、スタジオや楽屋で穏やかに支え合う関係を築いていく。',
      en:
        'Her fellow 7-string guitarist in Ave Mujica who also shares a childhood history with Sakiko, forming a delicate, reflective bond on and off the stage.',
    },
  },
  {
    id: 'umiri',
    charId: 8,
    name: {
      'zh-CN': '八幡 海铃 / Timoris',
      'zh-TW': '八幡 海鈴 / Timoris',
      ja: '八幡 海鈴 / ティモリス',
      en: 'Umiri Yahata / Timoris',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Ba. · 1-B 同班同学', 'zh-TW': 'Ave Mujica Ba. · 1-B 同班同學', ja: 'Ave Mujica Ba. · 1-B クラスメイト', en: 'Ave Mujica Ba. · Class 1-B Friend' },
    tag: { 'zh-CN': '可靠的同班盟友', 'zh-TW': '可靠的同班盟友', ja: '頼れる同級生', en: 'Trusted Classmate' },
    color: '#335566',
    avatarUrl: 'https://assets.bdon.moe/ja/Character/Image/8/character_face_icon/character_face_icon.webp',
    desc: {
      'zh-CN':
        '花咲川 1-B 班的同班好友兼乐队贝斯手。在校园与繁忙的日程协调中总是给予初华务实而体贴的照顾，也是最清楚初华兼顾偶像与乐队有多拼命的人之一。',
      'zh-TW':
        '花咲川 1-B 班的同班好友兼樂團貝斯手。在校園與繁忙的日程協調中總是給予初華務實而體貼的照顧。',
      ja:
        '花咲川1-Bのクラスメイトであり、スケジュール管理から日常の気遣いまで初華を支える頼もしいベーシスト。多忙を極める初華の体調や様子を常に気にかけている。',
      en:
        'Both her Class 1-B classmate and Ave Mujica\'s steadfast bassist, looking out for Uika across packed idol and band schedules.',
    },
  },
  {
    id: 'nyamu',
    charId: 9,
    name: {
      'zh-CN': '祐天寺 若麦 / Amoris',
      'zh-TW': '祐天寺 若麥 / Amoris',
      ja: '祐天寺 にゃむ / アモーリス',
      en: 'Nyamu Yutenji / Amoris',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Dr. · 演艺圈前辈/同伴', 'zh-TW': 'Ave Mujica Dr. · 演藝圈同伴', ja: 'Ave Mujica Dr. · 芸能界の同志', en: 'Ave Mujica Dr. · Showbiz Peer' },
    tag: { 'zh-CN': '敏锐直率的舞台推手', 'zh-TW': '敏銳直率的舞台推手', ja: '鋭い観察眼のドラマー', en: 'Sharp-Eyed Showbiz Peer' },
    color: '#aa4477',
    avatarUrl: 'https://assets.bdon.moe/ja/Character/Image/9/character_face_icon/character_face_icon.webp',
    desc: {
      'zh-CN':
        '同样活跃于演艺与美妆视频领域的职业派同伴。若麦对人气、镜头与人心的敏锐直觉常常一针见血地刺破粉饰，却也在舞台表现力上与初华碰撞出炽烈火花。',
      'zh-TW':
        '同樣活躍於演藝領域的同伴。若麥對鏡頭與人心的敏銳直覺常與初華在舞台表現力上碰撞出熾烈火花。',
      ja:
        '同じ芸能の世界に身を置くプロ意識の高いドラマー。鋭い言葉で本質を突きつつも、初華のボーカルと華やかなタレント性を高く評価している。',
      en:
        'A fellow entertainment-industry professional whose sharp ambition and candid realism spark intense stage chemistry with Uika.',
    },
  },
];

export const MULTIMEDIA_CHRONICLE: ChronicleEntry[] = [
  {
    id: 'mc-2023-06',
    date: '2023.06 – 09',
    era: '2023-2024',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'TV动画《It\'s MyGO!!!!!》& 中野サンプラザ', 'zh-TW': 'TV動畫《It\'s MyGO!!!!!》& 中野サンプラザ', ja: 'TVアニメ『It\'s MyGO!!!!!』＆ 中野サンプラザ', en: 'Anime "It\'s MyGO!!!!!" & Nakano Sunplaza' },
    title: {
      'zh-CN': '0th LIVE「Primo die in scaena」、动画初登场与出道迷你专辑《Alea jacta est》',
      'zh-TW': '0th LIVE「Primo die in scaena」、動畫初登場與出道迷你專輯《Alea jacta est》',
      ja: '0th LIVE「Primo die in scaena」・アニメ初登場＆『Alea jacta est』発売',
      en: '0th LIVE "Primo die in scaena", Anime Debut & Mini Album "Alea jacta est"',
    },
    desc: {
      'zh-CN':
        '2023 年 6 月秘密举办蒙面首演 0th LIVE；7–9 月在《It\'s MyGO!!!!!》中以偶像组合 sumimi 成员三角初华身份登场，并于第 13 话正式揭晓其假面乐队 Ave Mujica 主唱 Doloris 的双重身份；9 月 13 日发行首张迷你专辑《Alea jacta est》。',
      'zh-TW':
        '2023 年 6 月舉辦首演 0th LIVE；於《It\'s MyGO!!!!!》中以 sumimi 成員初華登場，並於第 13 話揭曉 Ave Mujica 主唱 Doloris 身分；9 月發行《Alea jacta est》。',
      ja:
        '2023年6月に0th LIVEで衝撃の初舞台を踏み、『It\'s MyGO!!!!!』作中でsumimiの三角初華として登場したのち最終話でドロリスとしての正体を開示。9月に1stミニアルバム『Alea jacta est』を発売。',
      en:
        'Debuted in secret at 0th LIVE in June 2023, appeared as sumimi idol Uika Misumi throughout "It\'s MyGO!!!!!", unveiled her masked identity Doloris in Episode 13, and released "Alea jacta est" in September.',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2024-01',
    date: '2024.01 – 07',
    era: '2023-2024',
    domain: 'live',
    venueOrMedia: { 'zh-CN': '横须贺艺术剧场 · 神奈川 · 爱知', 'zh-TW': '橫須賀藝術劇場 · 神奈川 · 愛知', ja: '横須賀芸術劇場・神奈川・愛知', en: 'Yokosuka, Kanagawa & Aichi' },
    title: {
      'zh-CN': '1st LIVE「Perdere Omnia」、1st Single 与 2nd LIVE「Quaerere Lumina」',
      'zh-TW': '1st LIVE「Perdere Omnia」、1st Single 與 2nd LIVE「Quaerere Lumina」',
      ja: '1st LIVE「Perdere Omnia」・1st Single ＆ 2nd LIVE「Quaerere Lumina」',
      en: '1st LIVE "Perdere Omnia", 1st Single & 2nd LIVE "Quaerere Lumina"',
    },
    desc: {
      'zh-CN':
        '1 月于横须贺艺术剧场举办首场正式专场 1st LIVE，4 月发行首张单曲《素晴らしき世界 でも どこにもない場所》，6–7 月完成神奈川与爱知双城 2nd LIVE「Quaerere Lumina」，确立戏剧独白与七弦重型摇滚交融的舞台美学。',
      'zh-TW':
        '1 月於橫須賀舉辦 1st LIVE，4 月發行首張單曲，6–7 月完成雙城 2nd LIVE「Quaerere Lumina」，確立戲劇與七弦搖滾交融的舞台美學。',
      ja:
        '横須賀芸術劇場での1st LIVEに続き、1stシングル発売、神奈川・愛知を巡る2nd LIVE「Quaerere Lumina」を開催。演劇的幕間劇と7弦ギターの轟音が融合する独自のステージを確立。',
      en:
        'Held 1st LIVE at Yokosuka Arts Theatre, released 1st Single in April, and toured Kanagawa & Aichi for 2nd LIVE "Quaerere Lumina".',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2024-10',
    date: '2024.10 – 12',
    era: '2023-2024',
    domain: 'release',
    venueOrMedia: { 'zh-CN': '河口湖星光剧场 · 武藏野之森', 'zh-TW': '河口湖星光劇場 · 武藏野之森', ja: '河口湖ステラシアター・武蔵野の森', en: 'Kawaguchiko & Musashino Forest' },
    title: {
      'zh-CN': '概念五部曲《ELEMENTS》、3rd LIVE「Veritas」与 4th LIVE「Adventus」',
      'zh-TW': '概念五部曲《ELEMENTS》、3rd LIVE「Veritas」與 4th LIVE「Adventus」',
      ja: 'ミニAlbum『ELEMENTS』・3rd LIVE「Veritas」＆ 4th LIVE「Adventus」',
      en: 'Mini Album "ELEMENTS", 3rd LIVE "Veritas" & 4th LIVE "Adventus"',
    },
    desc: {
      'zh-CN':
        '10 月发行以火、风、水、地与第五元素「Ether」为概念的迷你专辑《ELEMENTS》并登台河口湖 3rd LIVE；12 月于武藏野之森综合体育广场举行 TV 动画开播前最大规模专场 4th LIVE「Adventus」。',
      'zh-TW':
        '10 月發行迷你專輯《ELEMENTS》並登台河口湖 3rd LIVE；12 月於武藏野之森舉行 4th LIVE「Adventus」。',
      ja:
        '五元素を冠したミニアルバム『ELEMENTS』を携え、河口湖ステラシアターでの3rd LIVEと武蔵野の森での大規模単独4th LIVE「Adventus」を完走。',
      en:
        'Released the five-element concept mini album "ELEMENTS", followed by 3rd LIVE "Veritas" at Kawaguchiko and 4th LIVE "Adventus" at Musashino Forest.',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2025-01',
    date: '2025.01 – 04',
    era: '2025',
    domain: 'anime',
    venueOrMedia: { 'zh-CN': 'TV动画全13话 · K-Arena横滨', 'zh-TW': 'TV動畫全13話 · K-Arena橫濱', ja: 'TVアニメ全13話放送・Kアリーナ横浜', en: 'TV Anime (13 Eps) & K-Arena Yokohama' },
    title: {
      'zh-CN': 'TV动画《BanG Dream! Ave Mujica》播映、《Completeness》与合同 LIVE「わかれ道の、その先へ」',
      'zh-TW': 'TV動畫《BanG Dream! Ave Mujica》播映、《Completeness》與合同 LIVE「わかれ道の、その先へ」',
      ja: 'TVアニメ『BanG Dream! Ave Mujica』放送・1st Album『Completeness』＆合同LIVE',
      en: 'TV Anime "BanG Dream! Ave Mujica", 1st Album "Completeness" & Joint Live',
    },
    desc: {
      'zh-CN':
        '2025 年 1 月至 3 月 TV 动画全 13 话播映，深入揭开初华的过往秘密、执念与重生；同期发行单曲《KiLLKiSS》与首张正规专辑《Completeness》，并于 4 月 26–27 日在 K-Arena 横滨与 MyGO!!!!! 共同献上载入史册的两日合同公演。',
      'zh-TW':
        '2025 年 1–3 月 TV 動畫全 13 話播映，深入揭開初華的過往與執念；4 月發行首張正規專輯《Completeness》並於 K-Arena 橫濱舉辦兩日合同公演。',
      ja:
        '2025年1月よりTVアニメ全13話が放送され、初華の秘められた過去と魂の独白が大きな反響を呼ぶ。4月には1stアルバム『Completeness』発売とKアリーナ横浜2DAYS合同ライブを達成。',
      en:
        'TV Anime "BanG Dream! Ave Mujica" aired across 13 episodes (Jan–Mar 2025), unveiling Uika\'s deepest backstory, followed by 1st Album "Completeness" and the historic 2-day K-Arena Joint Live.',
    },
    goodsEra: '2025',
  },
  {
    id: 'mc-2025-06',
    date: '2025.05 – 2026.01',
    era: '2025',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'LaLa arena · 东京国际论坛 · 大坂国际会议场', 'zh-TW': 'LaLa arena · 東京國際論壇 · 大阪國際會議場', ja: 'LaLa arena・東京国際フォーラム・グランキューブ大阪', en: 'LaLa arena, Tokyo & Osaka' },
    title: {
      'zh-CN': 'sumimi 特典 CD、5th LIVE「Nova Historia」与 6th LIVE「Ulterius Procedere」（东京 / 大阪）',
      'zh-TW': 'sumimi 特典 CD、5th LIVE「Nova Historia」與 6th LIVE「Ulterius Procedere」（東京 / 大阪）',
      ja: 'BD上下巻（sumimi特典CD）・5th LIVE「Nova Historia」＆ 6th LIVE（東京・大阪）',
      en: 'sumimi Bonus CD, 5th LIVE "Nova Historia" & 6th LIVE (Tokyo & Osaka)',
    },
    desc: {
      'zh-CN':
        '2025 年 5 月 TV 动画 BD 上下卷同购特典收录 sumimi《Here, the world! / Sweet Escape》；7 月 26–27 日在 LaLa arena TOKYO-BAY 举办 5th LIVE「Nova Historia」；12 月 10 日发行 3rd Single《\'S/\' The Way / Sophie》，并于 12 月 14 日（东京）与 2026 年 1 月 15 日（大阪）举办 6th LIVE「Ulterius Procedere」。',
      'zh-TW':
        '2025 年 5 月動畫 BD 特典收錄 sumimi 雙曲；7 月舉辦 5th LIVE；12 月發行 3rd Single 並於東京（2025/12/14）與大阪（2026/01/15）舉辦 6th LIVE。',
      ja:
        '2025年5月にsumimi特典CD付のアニメBD上下巻が発売。7月26・27日の5th LIVE「Nova Historia」、12月10日の3rdシングル発売を経て、12月14日東京・2026年1月15日大阪で6th LIVE「Ulterius Procedere」を開催。',
      en:
        'Released the TV Anime Blu-rays with sumimi\'s bonus CD (May 2025), headlined 5th LIVE "Nova Historia" (July 26–27), released 3rd Single (Dec 10), and performed 6th LIVE "Ulterius Procedere" in Tokyo (Dec 14) & Osaka (Jan 15, 2026).',
    },
    goodsEra: '2025',
  },
  {
    id: 'mc-2026-03',
    date: '2026.02 – 08',
    era: '2026',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'K-Arena横滨 · 台北 · 日本全国4城巡演', 'zh-TW': 'K-Arena橫濱 · 台北 · 日本全國4城巡演', ja: 'Kアリーナ横浜・台北・全国4都市ツアー', en: 'Yokohama, Taipei & 4-City Japan Tour' },
    title: {
      'zh-CN': '双团公演「“moment / memory”」、精选辑《Ave Música》与全国巡演 TOUR 2026「Exitus」',
      'zh-TW': '雙團公演「“moment / memory”」、精選輯《Ave Música》與全國巡演 TOUR 2026「Exitus」',
      ja: 'ツーマン「“moment / memory”」・Best Album『Ave Música』＆ 全国ツアー「Exitus」',
      en: 'Two-Man Live "moment / memory", Best Album "Ave Música" & Tour "Exitus"',
    },
    desc: {
      'zh-CN':
        '2026 年春季登上企划十周年公演、横滨及台北双团公演「“moment / memory”」，开启全国四城巡演「Exitus」；5 月发行《Completeness》黑胶盘，6 月发行精选专辑《Ave Música》并迎来 2026 初华生日纪念套装 vol.2。',
      'zh-TW':
        '2026 年春季登上橫濱及台北雙團公演「“moment / memory”」與全國巡演「Exitus」；6 月發行精選輯《Ave Música》與生日套裝 vol.2。',
      ja:
        '10周年LIVE、横浜・台北でのツーマン「“moment / memory”」、全国ツアー「Exitus」を開催。6月にはベストアルバム『Ave Música』と2026バースデーグッズvol.2が登場。',
      en:
        'Performed at 10th Anniversary Live, Yokohama & Taipei Two-Man Live "moment / memory", and nationwide Tour "Exitus", alongside Best Album "Ave Música" and Birthday Set Vol.2.',
    },
    goodsEra: '2026',
  },
  {
    id: 'mc-2026-10',
    date: '2026.09 – 12',
    era: '2026',
    domain: 'anime',
    venueOrMedia: { 'zh-CN': '日本全国院线 · 京王Arena TOKYO', 'zh-TW': '日本全國院線 · 京王Arena TOKYO', ja: '全国劇場公開・京王アリーナ TOKYO', en: 'Theaters Nationwide & Keio Arena Tokyo' },
    title: {
      'zh-CN': '新作剧场版《prima aurora》上映、7th LIVE「Virtus」、迷你专辑《神の名を》与《Our Notes》实装',
      'zh-TW': '新作劇場版《prima aurora》上映、7th LIVE「Virtus」、迷你專輯《神の名を》與《Our Notes》實裝',
      ja: '映画『prima aurora』公開・7th LIVE「Virtus」・ミニAlbum『神の名を』＆『Our Notes』展開',
      en: 'Movie "prima aurora", 7th LIVE "Virtus", Mini Album "Kami no Na wo" & GSC Nendoroid',
    },
    desc: {
      'zh-CN':
        '9 月 24 日在新作游戏《BanG Dream! Our Notes》正式实装登场；10 月 16 日完全新作电影《BanG Dream! Ave Mujica prima aurora》日本全国公映；10 月 21 日发行收录电影插曲的迷你专辑《神の名を》；10 月 24–25 日于京王アリーナ TOKYO 举办 7th LIVE「Virtus」；12 月 23 日发售剧场版 Blu-ray。',
      'zh-TW':
        '9 月 24 日於《Our Notes》正式登場；10 月 16 日新作電影《prima aurora》上映；10 月 21 日發行迷你專輯《神の名を》；10 月 24–25 日舉辦 7th LIVE「Virtus」；12 月 23 日發售劇場版 BD。',
      ja:
        '9月24日の新作ゲーム『Our Notes』配信開始に続き、10月16日に新作映画『prima aurora』公開、10月21日にミニアルバム『神の名を』発売、10月24・25日に京王アリーナ TOKYOにて7th LIVE「Virtus」開催、12月23日に劇場版Blu-ray発売。',
      en:
        'Launched in "Our Notes" (Sept 24), followed by theatrical film "prima aurora" (Oct 16), Mini Album "Kami no Na wo" (Oct 21), 7th LIVE "Virtus" at Keio Arena Tokyo (Oct 24–25), and Movie Blu-ray (Dec 23).',
    },
    goodsEra: '2026',
  },
];

export const ANIME_EPISODES: AnimeEpisodeRecord[] = [
  {
    id: 'mygo-arc',
    work: 'mygo',
    epCode: 'MyGO #07–#13',
    latinTitle: "It's MyGO!!!!! — Stargazer & Masked Curtain",
    meaning: {
      'zh-CN': '序章：天文馆的星光建议与第 13 话假面揭幕',
      'zh-TW': '序章：天文館的星光建議與第 13 話假面揭幕',
      ja: '前史：プラネタリウムの助言と第13話の仮面劇開幕',
      en: 'Prologue: Planetarium Advice & Ep.13 Masquerade Reveal',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '作为高一学生与人气偶像组合 sumimi 成员登场。在咖啡馆与阔别多年的祥子重逢，在天文馆温柔点醒迷茫的高松灯，最终在第 13 话舞台暗幕中戴上假面，作为 Doloris 唱响《Ave Mujica》。',
      'zh-TW':
        '作為 sumimi 成員登場，在天文館溫柔點醒迷茫的高松燈，並於第 13 話戴上假面作為 Doloris 唱響《Ave Mujica》。',
      ja:
        'sumimiのアイドルとして登場し、プラネタリウムで燈の背中を優しく押す一方、祥子からの誘いを受け入れ第13話で「ドロリス」として衝撃の初舞台を飾る。',
      en:
        'Introduced as sumimi\'s Uika Misumi; gently inspires Tomori at the planetarium before taking the stage in Episode 13 masked as Doloris.',
    },
    keyMoment: {
      'zh-CN': '「感觉写成歌的话，就能传达出去呢。」／「欢迎来到 Ave Mujica 的世界。」',
      'zh-TW': '「感覺寫成歌的話，就能傳達出去呢。」',
      ja: '「詩って伝わる気がするよね」',
      en: '"Poems feel like they can really reach people, don\'t they?"',
    },
  },
  {
    id: 'am-01-03',
    work: 'avemujica',
    epCode: 'EP.01 – EP.03',
    latinTitle: 'Sub rosa. / Exitus acta probat. / Quid faciam?',
    meaning: {
      'zh-CN': '蔷薇花下 ／ 结果证明手段 ／ 我该如何是好？',
      'zh-TW': '薔薇花下 ／ 結果證明手段 ／ 我該如何是好？',
      ja: '薔薇の下で ／ 結果が行動を証明する ／ どうすればいいのか？',
      en: 'Under the Rose / The End Justifies the Means / What Shall I Do?',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        'Ave Mujica 登上武道馆并掀起假面热潮，但面具揭开后乐队内部矛盾迅速激化。初华一边兼顾 sumimi 的演艺工作，一边始终试图维护祥子与乐队成员之间的关系。',
      'zh-TW':
        'Ave Mujica 登上武道館並掀起熱潮，但面具揭開後內部矛盾迅速激化，初華在兼顧 sumimi 工作的同時努力維繫樂團。',
      ja:
        '武道館公演を経て快進撃を続ける一方、仮面が外されたことでバンド内の亀裂が深まっていく。初華はsumimiの活動と並行しながら祥子を気遣い続ける。',
      en:
        'Following their Budokan triumph, cracks widen once the masks come off. Uika juggles sumimi commitments while trying to keep Sakiko and the band together.',
    },
    keyMoment: {
      'zh-CN': '华丽假面舞台背后的裂痕初现，初华坚定站在祥子一侧。',
      'zh-TW': '華麗舞台背後的裂痕初現，初華堅定站在祥子一側。',
      ja: '華やかなステージの裏で広がる亀裂と、祥子を支えようとする初華の眼差し。',
      en: 'First fractures behind the spectacle as Uika stands steadfastly beside Sakiko.',
    },
  },
  {
    id: 'am-04-05',
    work: 'avemujica',
    epCode: 'EP.04 – EP.05',
    latinTitle: 'Acta est fabula. / Facta fugis, facienda petis.',
    meaning: { 'zh-CN': '戏剧终幕 ／ 逃避已成事实，追寻未竟之愿', 'zh-TW': '戲劇終幕 ／ 逃避過往，追尋未竟', ja: '芝居は終わりだ ／ 過去から逃げ、未来を求める', en: 'The Play Is Over / Fleeing the Past, Seeking What Must Be Done' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        'Ave Mujica 在巡演途中宣告解散。失去联系祥子的渠道后，初华在镜头前依旧保持偶像的笑容，私下却陷入漫长的沉默与对祥子的深切思念。',
      'zh-TW':
        'Ave Mujica 在巡演途中宣告解散。失去聯繫祥子的管道後，初華在鏡頭前保持笑容，私下卻陷入深切思念。',
      ja:
        'ツアー途中でバンドが解散。祥子との連絡が途絶える中、初華はアイドルの笑顔を保ちながらも深い喪失感を抱え続ける。',
      en:
        'Ave Mujica disbands mid-tour. Cut off from Sakiko, Uika keeps smiling on camera for sumimi while quietly enduring deep loneliness.',
    },
    keyMoment: {
      'zh-CN': '停留在未读界面的消息与独自等待回复的夜晚。',
      'zh-TW': '停留在未讀介面的訊息與獨自等待回覆的夜晚。',
      ja: '既読のつかないメッセージと、返信を待ち続ける静かな時間。',
      en: 'Unanswered messages and quiet nights waiting for a reply.',
    },
  },
  {
    id: 'am-06-08',
    work: 'avemujica',
    epCode: 'EP.06 – EP.08',
    latinTitle: 'Animum reges. / Post nubila Phoebus. / Belua multorum es capitums.',
    meaning: {
      'zh-CN': '驾驭己心 ／ 乌云散尽见晴空 ／ 你乃多头巨兽',
      'zh-TW': '駕馭己心 ／ 烏雲散盡見晴空 ／ 你乃多頭巨獸',
      ja: '心を統べよ ／ 雲の向こうに太陽 ／ 汝は多頭の獣なり',
      en: 'Rule Your Mind / After Clouds, the Sun / You Are a Many-Headed Beast',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        '围绕睦 / Mortis 与 CRYCHIC 过往的纠葛全面爆发，前乐队成员各自直面伤痛与告别；在风暴渐息之际，重组 Ave Mujica 的呼声与暗流再次汇聚。',
      'zh-TW':
        '圍繞睦與 CRYCHIC 過往的糾葛爆發，各自直面告別後，重組 Ave Mujica 的暗流再次匯聚。',
      ja:
        '睦やCRYCHICを巡る過去の因縁が激しく交錯する中盤戦。それぞれの決別を経て、Ave Mujica再結成への動きが再び芽生える。',
      en:
        'Mid-season reckoning over Mutsumi and CRYCHIC\'s past brings closure to old ties while setting the stage for Ave Mujica\'s fraught reunion.',
    },
    keyMoment: {
      'zh-CN': '暴风眼之外始终注视着祥子动向的初华。',
      'zh-TW': '暴風眼之外始終注視著祥子動向的初華。',
      ja: '渦の外から祥子の行方を見つめ続ける初華。',
      en: 'Watching from the sidelines as Sakiko faces her past.',
    },
  },
  {
    id: 'am-09',
    work: 'avemujica',
    epCode: 'EP.09',
    latinTitle: 'Ne vivam si abis.',
    meaning: { 'zh-CN': '若你离去，我亦无法独活', 'zh-TW': '若你離去，我亦無法獨活', ja: '君が居なくなると私も生きていけない', en: 'May I Not Live If You Leave' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '初华人物塑造的核心转折回。面对重组与撕裂的漩涡，她那份温柔克制外壳下近乎窒息的依恋与恐惧终于决堤——只要能留在祥子身边，她愿意背负任何重量。',
      'zh-TW':
        '初華人物塑造的核心轉折回。溫柔外殼下對祥子近乎窒息的依戀與恐懼終於浮現。',
      ja:
        '初華の心の深淵が露わになる重要回。穏やかな微笑みの下に押し込めていた切実すぎる執着と恐怖が溢れ出す。',
      en:
        'A pivotal character episode exposing the breathtaking intensity of Uika\'s fear of abandonment beneath her composed exterior.',
    },
    keyMoment: {
      'zh-CN': '拉丁标题「Ne vivam si abis.」直指初华内心最深处的独白。',
      'zh-TW': '拉丁標題「Ne vivam si abis.」直指初華內心最深處的獨白。',
      ja: 'サブタイトルそのものが初華の魂の叫びを象徴。',
      en: 'The Latin title itself voices Uika\'s innermost cry.',
    },
  },
  {
    id: 'am-10',
    work: 'avemujica',
    epCode: 'EP.10',
    latinTitle: 'Odi et amo.',
    meaning: { 'zh-CN': '我恨且我爱（爱恨交织）', 'zh-TW': '我恨且我愛（愛恨交織）', ja: '憎み、そして愛す', en: 'I Hate and I Love' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        'Ave Mujica 重返舞台奏响《Imprisoned XII》与《Crucifix X》。初华将近乎病态的独占欲与祈求原谅的赤诚爱意毫无保留地倾泻在歌词与歌声之中。',
      'zh-TW':
        'Ave Mujica 重返舞台奏響《Imprisoned XII》與《Crucifix X》，初華將赤誠而沉重的愛意傾瀉於歌聲之中。',
      ja:
        '再集結のステージで『Imprisoned XII』を歌い上げる第10話。初華が紡いだ詞と歌声が、愛と痛みの境界を焼き付ける。',
      en:
        'Ave Mujica returns to the stage with "Imprisoned XII" — Uika pours her unfiltered longing, devotion, and vulnerability into every note.',
    },
    keyMoment: {
      'zh-CN': '《Imprisoned XII》舞台独唱中令人屏息的执念独白。',
      'zh-TW': '《Imprisoned XII》舞台獨唱中令人屏息的執念獨白。',
      ja: '『Imprisoned XII』に結晶した抑えきれない想い。',
      en: 'The hauntingly raw vocal performance of "Imprisoned XII".',
    },
  },
  {
    id: 'am-11',
    work: 'avemujica',
    epCode: 'EP.11',
    latinTitle: 'Te ustus amem.',
    meaning: { 'zh-CN': '纵使焚身，我仍爱你', 'zh-TW': '縱使焚身，我仍愛你', ja: '焼き尽くされても、あなたを愛す', en: 'Though Burned, May I Love You' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '独角戏与海岛真相全面揭晓的一话。在阁楼与星空记忆的交错中，关于「初华」的名字、身世、谎言与夏夜星辰的秘密彻底袒露，成就全季最具戏剧张力的独白篇章。',
      'zh-TW':
        '海島真相全面揭曉的一話。關於名字、身世、謊言與夏夜星辰的秘密徹底袒露，成就全季最具張力的獨白篇章。',
      ja:
        '島の記憶と「初華」にまつわる秘密が独白劇のように明かされる衝撃の第11話。嘘を背負いながらも本物の想いを抱き続けた少女の過去が語られる。',
      en:
        'The landmark monologue episode unveiling the truth of the summer island, her name, and the secret she carried to reach Sakiko\'s side.',
    },
    keyMoment: {
      'zh-CN': '纵使背负着谎言，唯有那片星空下的心意从未虚假。',
      'zh-TW': '縱使背負著謊言，唯有那片星空下的心意從未虛假。',
      ja: '偽りを背負いながらも、あの星空への想いだけは本物だった。',
      en: 'Even carrying a borrowed light, her feelings beneath those stars were utterly real.',
    },
  },
  {
    id: 'am-12-13',
    work: 'avemujica',
    epCode: 'EP.12 – EP.13',
    latinTitle: 'Fluctuat nec mergitur. / Per aspera ad astra.',
    meaning: { 'zh-CN': '颠簸而不沉没 ／ 穿越逆境，抵达群星', 'zh-TW': '顛簸而不沉沒 ／ 穿越逆境，抵達群星', ja: '揺らぎながらも、沈まず ／ 逆境を越えて星々へ', en: 'Tossed Yet Unsinkable / Through Hardship to the Stars' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '在祥子知晓一切并伸出手来之后，两人一同跨越过往的枷锁重返舞台。第 13 话中，初华将一切真实心绪化作《天球(そら)のMúsica》与《颜》等曲目的绝唱，在假面舞会中迎来新生。',
      'zh-TW':
        '在祥子伸出手後共同跨越枷鎖重返舞台。第 13 話以《天球のMúsica》唱響穿越逆境抵達星辰的終章。',
      ja:
        'すべてを受け止めた祥子と共に再び手を取り合い、最終話のステージへ。『天球(そら)のMúsica』の歌声とともに、五人は新たな世界へと漕ぎ出す。',
      en:
        'Accepted by Sakiko, Uika returns to center stage in Episode 13, pouring her liberated voice into "Sora no Música" — reaching the stars through hardship.',
    },
    keyMoment: {
      'zh-CN': '《天球(そら)のMúsica》响彻剧场，呼应「Per aspera ad astra」的星辰终点。',
      'zh-TW': '《天球のMúsica》響徹劇場，呼應抵達群星的終點。',
      ja: '『天球(そら)のMúsica』で結実する星々への到達。',
      en: 'Singing "Sora no Música" as the culmination of "Per aspera ad astra".',
    },
  },
  {
    id: 'movie-prima-aurora',
    work: 'movie',
    epCode: 'MOVIE 2026',
    latinTitle: 'BanG Dream! Ave Mujica prima aurora',
    meaning: { 'zh-CN': '破晓前夕（2026.10.16 日本全国剧场公映）', 'zh-TW': '破曉前夕（2026.10.16 日本全國劇場公映）', ja: '夜明け前（2026年10月16日 劇場公開）', en: 'Before Dawn (Oct 16, 2026 Theatrical Film)' },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '承接 TV 动画结局的完全新作剧场版。Ave Mujica 再出道已过半年有余，季节迎来春天，乐队人气不断攀升、成员各自的活动也步入正轨。祥子提出的下一个舞台是会员制假面舞会（Secret Masquerade）——「接下来为您呈现的，是怀揣秘密的她的故事」。',
      'zh-TW':
        '承接 TV 動畫結局的完全新作劇場版。Ave Mujica 再出道半年後的春天，祥子提出會員制秘密假面舞會（Secret Masquerade）——「接下來為您呈現的，是懷揣秘密的她的故事」。',
      ja:
        'TVアニメ『BanG Dream! Ave Mujica』の続編となる完全新作劇場版。再デビューから半年以上が過ぎた春、祥子が打ち出した次なる舞台は会員制のシークレットマスカレードであった――「これからご覧にいれますのは、秘密を抱えた、彼女の話」。',
      en:
        'Brand-new theatrical sequel set in spring over half a year after Ave Mujica\'s re-debut. As Sakiko unveils an exclusive members-only Secret Masquerade, the curtain rises on "the story of a girl carrying a secret."',
    },
    keyMoment: {
      'zh-CN': '官方宣传导语：「接下来为您呈现的，是怀揣秘密的她的故事。」（收录插曲《神の名を》等）',
      'zh-TW': '官方宣傳導語：「接下來為您呈現的，是懷揣秘密的她的故事。」',
      ja: '「――これからご覧にいれますのは、秘密を抱えた、彼女の話。」',
      en: '"—What we are about to show you is the story of a girl who holds a secret."',
    },
  },
];

export const DISCOGRAPHY_RELEASES: DiscographyRecord[] = [
  {
    id: 'disc-prima-aurora-bd',
    unit: 'Ave Mujica',
    kind: 'Blu-ray',
    releaseDate: '2026/12/23',
    catalogNo: 'BRMM-11117',
    title: '映画「BanG Dream! Ave Mujica prima aurora」Blu-ray',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BanGDream_AveMujicaprimaaurora_Blu-ray_BRMM-11117.jpg?v=1792565053',
    officialUrl: 'https://bushiroad-store.com/products/2000330471660',
    tracks: ['映画本編（5.1ch / 2.0ch）', '劇伴サウンドトラック CD（全13曲）', 'マナー講座劇場 & 舞台挨拶番組'],
    note: {
      'zh-CN': '2026 年 10 月 16 日公映完全新作剧场版《prima aurora》官方 Blu-ray，附带 5 语字幕与全 13 首剧伴原声 CD。',
      'zh-TW': '2026 年完全新作劇場版《prima aurora》官方 Blu-ray，附全 13 首劇伴原聲 CD。',
      ja: '2026年10月16日公開の完全新作映画本編に加え、劇伴全13曲収録のサウンドトラックCDを同梱したBlu-ray。',
      en: 'Official Blu-ray of the 2026 theatrical film "prima aurora" with 5-language subtitles and a 13-track original soundtrack CD.',
    },
  },
  {
    id: 'disc-kami-no-na-wo',
    unit: 'Ave Mujica',
    kind: 'Mini Album',
    releaseDate: '2026/10/21',
    catalogNo: 'BRMM-11071 / 11073',
    title: 'ミニAlbum「神の名を」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-11071__AveMujica_Album_5_000.jpg?v=1785224922',
    officialUrl: 'https://bushiroad-store.com/products/2000319940569',
    tracks: ['神の名を', 'A Song Of Romance Pt.2', 'BADDY BADDY', 'A Song Of Romance'],
    note: {
      'zh-CN': '收录 2026 剧场版《BanG Dream! Ave Mujica prima aurora》插曲的 4 曲迷你专辑；5,000 枚限定特装盘 Blu-ray 收录 TOUR 2026「Exitus」-FINAL- 公演影像。',
      'zh-TW': '收錄 2026 劇場版《prima aurora》插曲的 4 曲迷你專輯。',
      ja: '2026年10月16日公開の映画『BanG Dream! Ave Mujica prima aurora』挿入歌を収録した全4曲のミニアルバム。',
      en: '4-track mini album featuring insert songs from the 2026 theatrical film "prima aurora".',
    },
  },
  {
    id: 'disc-ave-musica',
    unit: 'Ave Mujica',
    kind: 'Best Album',
    releaseDate: '2026/06/17',
    catalogNo: 'BRMM-11046 / 11048',
    title: 'Best Album「Ave Música」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/CD_BRMM-11048.jpg?v=1775118255',
    officialUrl: 'https://bushiroad-store.com/products/2000281656611',
    tracks: ['KiLLKiSS', 'Symbol I : △', 'The Whole Blue World', '顔', 'Georgette Me, Georgette You', '天球(そら)のMúsica', 'Imprisoned XII', 'Ether', 'ほか全15曲'],
    note: {
      'zh-CN': '收录完全新曲《The Whole Blue World》及《KiLLKiSS》《Symbol I : △》《DIVINE》《碧い瞳の中に》等共 15 首曲目的精选专辑。',
      'zh-TW': '收錄完全新曲《The Whole Blue World》等共 15 首曲目的精選專輯。',
      ja: '完全新曲「The Whole Blue World」を含む全15曲を厳選収録したベストアルバム。',
      en: '15-track compilation featuring brand-new song "The Whole Blue World" alongside signature Ave Mujica tracks.',
    },
  },
  {
    id: 'disc-s-the-way',
    unit: 'Ave Mujica',
    kind: 'Single',
    releaseDate: '2025/12/10',
    catalogNo: 'BRMM-11001',
    title: '3rd Single「\'S/\' The Way / Sophie」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-11001_AveMujica.jpg?v=1755766891',
    officialUrl: 'https://bushiroad-store.com/products/2000251467643',
    tracks: ["'S/' The Way", 'Sophie'],
    note: {
      'zh-CN': 'TV 动画完结后发行的双 A 面 3rd 单曲，与年末 6th LIVE「Ulterius Procedere」同期引爆话题。',
      'zh-TW': 'TV 動畫完結後發行的雙 A 面 3rd 單曲。',
      ja: 'TVアニメ後の新章を切り拓いた両A面3rdシングル。',
      en: 'Double A-side 3rd single released ahead of 6th LIVE "Ulterius Procedere".',
    },
  },
  {
    id: 'disc-sumimi-special',
    unit: 'sumimi',
    kind: 'Special CD',
    releaseDate: '2025/05/28',
    catalogNo: 'BRMM-10924/10925 BD Bonus CD',
    title: 'sumimi Special CD「Here, the world! / Sweet Escape」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-10924_Ave-Mujica.jpg?v=1741325980',
    officialUrl: 'https://bushiroad-store.com/products/2000212968318',
    tracks: ['Here, the world!', 'Sweet Escape'],
    note: {
      'zh-CN': '三角初华与纯田真奈组成的双人偶像单元「sumimi」实体音源（TV 动画《Ave Mujica》Blu-ray 上下卷同购特典 CD），展现初华清亮甜美的流行声线。',
      'zh-TW': '三角初華與純田真奈組成的偶像單元「sumimi」實體特典 CD，展現初華清亮甜美的流行聲線。',
      ja: '三角初華＆純田まなによるアイドルユニット「sumimi」の楽曲2曲を収めたTVアニメBD上下巻同時購入特典CD。',
      en: 'Official physical bonus CD of Uika & Mana\'s idol unit "sumimi" bundled with the TV Anime Blu-ray Upper/Lower set.',
    },
  },
  {
    id: 'disc-completeness',
    unit: 'Ave Mujica',
    kind: 'Album',
    releaseDate: '2025/04/23',
    catalogNo: 'BRMM-10917 (+ 2026 LP)',
    title: '1st Album「Completeness」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/RMM-10917_Ave-Mujica-1st-Album.jpg?v=1739419750',
    officialUrl: 'https://bushiroad-store.com/products/2000217618089',
    tracks: ['KiLLKiSS', 'Georgette Me, Georgette You', 'Imprisoned XII', 'Crucifix X', '八芒星ダンス', '顔', '天球(そら)のMúsica'],
    note: {
      'zh-CN': '完整收录 TV 动画《BanG Dream! Ave Mujica》OP/ED 与全剧插曲的首张正规专辑（2026 年 5 月追加发行完全生产限定黑胶 LP）。',
      'zh-TW': '完整收錄 TV 動畫 OP/ED 與全劇插曲的首張正規專輯（2026 年追加發行限定黑膠 LP）。',
      ja: 'TVアニメOP/ED・挿入歌を完全収録した記念すべき1stフルアルバム（2026年5月にアナログ盤も発売）。',
      en: 'Landmark 1st full-length album compiling the TV anime OP, ED, and insert songs (vinyl LP released May 2026).',
    },
  },
  {
    id: 'disc-killkiss',
    unit: 'Ave Mujica',
    kind: 'Single',
    releaseDate: '2025/01/15',
    catalogNo: 'BRMM-10886 / 10887',
    title: '2nd Single「KiLLKiSS」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-10887_Ave-Mujica-2ndSG_9cceed09-76a8-40b6-addd-e08b8523ffc1.jpg?v=1729064691',
    officialUrl: 'https://bushiroad-store.com/products/2000195572601',
    tracks: ['KiLLKiSS', 'Georgette Me, Georgette You'],
    note: {
      'zh-CN': 'TV 动画《BanG Dream! Ave Mujica》片头曲《KiLLKiSS》与片尾曲《Georgette Me, Georgette You》双主打单曲。',
      'zh-TW': 'TV 動畫片頭曲《KiLLKiSS》與片尾曲雙主打單曲。',
      ja: 'TVアニメ『BanG Dream! Ave Mujica』OPテーマ＆EDテーマを収録した2ndシングル。',
      en: '2nd single featuring the TV anime opening theme "KiLLKiSS" and ending theme "Georgette Me, Georgette You".',
    },
  },
  {
    id: 'disc-elements',
    unit: 'Ave Mujica',
    kind: 'Mini Album',
    releaseDate: '2024/10/02',
    catalogNo: 'BRMM-10836 / 10837',
    title: 'ミニAlbum「ELEMENTS」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-10837_Ave-Mujica.jpg?v=1724029966',
    officialUrl: 'https://bushiroad-store.com/products/2000184853995',
    tracks: ['Symbol I : △', 'Symbol II : Air', 'Symbol III : ▽', 'Symbol IV : Earth', 'Ether'],
    note: {
      'zh-CN': '以古典炼金术四大元素与第五元素「Ether」构筑的宏大概念迷你专辑，展现 Doloris 从爆裂金属到圣咏抒情的宽广音域。',
      'zh-TW': '以古典四大元素與第五元素「Ether」構築的概念迷你專輯。',
      ja: '火・風・水・地・エーテルの五部作で構成されたコンセプトミニアルバム。',
      en: 'Five-part alchemical element concept mini album culminating in the luminous ballad "Ether".',
    },
  },
  {
    id: 'disc-subarashiki-sekai',
    unit: 'Ave Mujica',
    kind: 'Single',
    releaseDate: '2024/04/24',
    catalogNo: 'BRMM-10785 / 10786',
    title: '1st Single「素晴らしき世界 でも どこにもない場所」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-10786_Ave-Mujica-1st.jpg?v=1706162748',
    officialUrl: 'https://bushiroad-store.com/products/2000164117789',
    tracks: ['素晴らしき世界 でも どこにもない場所', 'Angles'],
    note: {
      'zh-CN': 'Ave Mujica 首张正式实体单曲，限定盘收录 1st LIVE「Perdere Omnia」横须贺艺术剧场完整公演蓝光影像。',
      'zh-TW': 'Ave Mujica 首張正式實體單曲，限定盤收錄 1st LIVE「Perdere Omnia」公演藍光。',
      ja: 'Ave Mujica 1stシングル。生産限定盤には1st LIVE「Perdere Omnia」のBlu-rayを収録。',
      en: 'Ave Mujica\'s 1st physical single; limited edition includes the 1st LIVE "Perdere Omnia" Blu-ray.',
    },
  },
  {
    id: 'disc-alea-jacta-est',
    unit: 'Ave Mujica',
    kind: 'Mini Album',
    releaseDate: '2023/09/13',
    catalogNo: 'BRMM-10671 / 10672',
    title: '1st ミニAlbum「Alea jacta est」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/BRMM-10672_Ave-Mujica_EP.jpg?v=1687745778',
    officialUrl: 'https://bushiroad-store.com/products/2000142031410',
    tracks: ['黒のバースデイ', 'ふたつの月 ~Deep Into The Forest~', 'Choir ‘S’ Choir', '神さま、バカ', 'Mas?uerade Rhapsody Re?uest', 'Ave Mujica'],
    note: {
      'zh-CN': '意为「骰子已经掷下」的出道首张迷你专辑，限定盘附带 0th LIVE「Primo die in scaena」完整现场蓝光影像。',
      'zh-TW': '意為「骰子已經擲下」的出道首張迷你專輯，限定盤附 0th LIVE 現場藍光影像。',
      ja: '「賽は投げられた」の名を冠したデビューミニアルバム。限定盤BDには0th LIVE映像を収録。',
      en: 'Debut mini album ("The die is cast"), bundling the 0th LIVE "Primo die in scaena" Blu-ray.',
    },
  },
];

export const LYRIC_MOTIFS: LyricMotif[] = [
  {
    id: 'motif-star',
    symbol: '✦',
    title: { 'zh-CN': '星辰、天球与遥远之光', 'zh-TW': '星辰、天球與遙遠之光', ja: '星々・天球と遠い光', en: 'Stars, Celestial Sphere & Distant Light' },
    subtitle: 'ASTRA & CAELUM',
    desc: {
      'zh-CN':
        '初华最核心的个人意象。从幼年海岛仰望的夏夜银河、天文馆的人造穹顶，到最终章唱响的《天球(そら)のMúsica》，星光既是她对祥子的憧憬投射，也是穿越黑夜的引路坐标。',
      'zh-TW':
        '初華最核心的個人意象。從海島夏夜銀河、天文館穹頂到《天球のMúsica》，星光既是憧憬也是引路座標。',
      ja:
        '幼い夏の夜空とプラネタリウムから連なる初華の核となるモチーフ。憧れへの思慕と、暗闇を抜けて辿り着く希望の象徴。',
      en:
        'Rooted in summer island stargazing and planetarium domes, starlight embodies Uika\'s longing and the celestial destination of "Sora no Música".',
    },
    representativeTracks: ['天球(そら)のMúsica', 'Ether', '八芒星ダンス'],
  },
  {
    id: 'motif-moon',
    symbol: '☾',
    title: { 'zh-CN': '双月、倒影与幽暗森林', 'zh-TW': '雙月、倒影與幽暗森林', ja: 'ふたつの月・水面の影と深い森', en: 'Twin Moons, Reflections & Deep Forest' },
    subtitle: 'LUNA & UMBRA',
    desc: {
      'zh-CN':
        '借太阳之光方能发亮的月亮，恰如初华眼中“借用身份与光芒”的自己。双月相映、真伪难辨的哥特森林意象贯穿《ふたつの月》与多篇留影手记。',
      'zh-TW':
        '借太陽之光方能發亮的月亮，恰如初華眼中「借用光芒」的自己，貫穿《ふたつの月》與留影手記。',
      ja:
        '自ら光を発せず太陽の光を映す「月」は、初華の秘めた自己認識とも重なり、『ふたつの月』をはじめとする幻想的な詞世界を形作る。',
      en:
        'Reflecting borrowed light in the dark, the moon mirrors Uika\'s secret self-perception across "Futatsu no Tsuki" and her poetic diaries.',
    },
    representativeTracks: ['ふたつの月  ~Deep Into The Forest~', '碧い瞳の中に', 'Symbol III : ▽'],
  },
  {
    id: 'motif-mask',
    symbol: '◈',
    title: { 'zh-CN': '假面、人偶与素颜之痛', 'zh-TW': '假面、人偶與素顏之痛', ja: '仮面・人形と素顔の痛み', en: 'Masquerade, Dolls & Unmasked Pain' },
    subtitle: 'PERSONA & MARIONETTE',
    desc: {
      'zh-CN':
        '白昼的完美偶像微笑与夜晚的蕾丝假面互为表里。当假面剥落、裸露真颜（《颜》），提线人偶对自我存在价值的追问化作最锋利的摇滚嘶吼。',
      'zh-TW':
        '白晝的偶像微笑與夜晚的蕾絲假面互為表裡。當假面剝落，對自我價值的追問化作最鋒利的搖滾嘶吼。',
      ja:
        '昼のアイドルの笑顔と夜の仮面。仮面を剥ぎ取られた『顔』やマスカレードのモチーフは、演じることと本当の自分の境界を鋭く問いかける。',
      en:
        'Idol smiles by day and lace masks by night — exploring the boundary between performance and raw identity in "Kao" and "Mas?uerade Rhapsody Re?uest".',
    },
    representativeTracks: ['Ave Mujica', 'Mas?uerade Rhapsody Re?uest', '顔', '黒のバースデイ'],
  },
  {
    id: 'motif-cage',
    symbol: '❖',
    title: { 'zh-CN': '囚笼、十字架与孤注一掷的爱', 'zh-TW': '囚籠、十字架與孤注一擲的愛', ja: '檻・十字架と狂おしい献身', en: 'Cages, Crosses & All-Consuming Devotion' },
    subtitle: 'CARCER & AMOR',
    desc: {
      'zh-CN':
        '甘愿困于名为思念的囚笼（《Imprisoned XII》）、背负罪责与谎言（《Crucifix X》），初华笔下最浓烈炙热的抒情曲往往流淌着近乎宗教献身般的纯粹爱意。',
      'zh-TW':
        '甘願困於思念的囚籠（《Imprisoned XII》）、背負謊言（《Crucifix X》），流淌著純粹而熾熱的獻身愛意。',
      ja:
        '自ら閉じ込められることを望む『Imprisoned XII』や罪を背負う『Crucifix X』など、痛みさえ厭わない一途な献身が結晶化した詞群。',
      en:
        'Willingly locked inside devotion ("Imprisoned XII") and bearing shared burdens ("Crucifix X") with fierce, unconditional intensity.',
    },
    representativeTracks: ['Imprisoned XII', 'Crucifix X', 'KiLLKiSS', '神の名を'],
  },
];

export const GUITAR_SPECS: GuitarSpec[] = [
  {
    id: 'sig',
    seriesTag: 'ARTIST COLLECTION // FLAGSHIP',
    model: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG',
    price: '715,000円(税込)',
    desc: {
      'zh-CN':
        'Doloris（三角初华 / CV. 佐佐木李子）本人舞台实装同款七弦旗舰电吉他。采用 Alder 琴体、Maple 琴颈与 24 品指板，搭载美产 MONSTERTONE-J-7st 与 SUPER ROCK-J-7st 拾音器，兼顾清澈琶音与重型降弦失真。',
      'zh-TW':
        'Doloris（三角初華 / CV. 佐佐木李子）本人舞台實裝同款七弦旗艦電吉他。採用 Alder 琴體、Maple 琴頸與 24 品指板，搭載美產拾音器。',
      ja:
        'ドロリス（三角初華 / CV.佐々木李子）本人使用仕様の7弦フラッグシップモデル。Alderボディ、Mapleネック＆指板（24F）、米国製 MONSTERTONE-J-7st & SUPER ROCK-J-7st ピックアップ搭載。',
      en:
        'Rico Sasaki\'s exact stage-spec 7-string flagship model for Doloris. Features an Alder body, 24-fret Maple neck/fingerboard, and USA-made MONSTERTONE-J-7st & SUPER ROCK-J-7st pickups.',
    },
    img: 'https://schecter.co.jp/wp-content/uploads/2025/08/doloris_fs2.png',
    fallbackImg: 'https://www.ikebe-gakki.com/Contents/ProductImages/0/837771_LL.jpg',
    specs: [
      { label: 'BODY / NECK', value: 'Alder / Maple (Ultra Access 4-Bolt)' },
      { label: 'FINGERBOARD / SCALE', value: 'Maple (305R, 24F) / 25 1/2" (648mm)' },
      { label: 'PICKUPS (7-STRING)', value: '(F) MONSTERTONE-J-7st / (R) SUPER ROCK-J-7st' },
      { label: 'BRIDGE & CASE', value: 'TOM Bridge 7Strings / S-SH/B Hard Case' },
    ],
    footnote: {
      'zh-CN': '12 品「Ave Mujica」定制镶嵌 · 蓄光 Luminlay 侧品记',
      'zh-TW': '12 品「Ave Mujica」客製鑲嵌 · 蓄光 Luminlay 側品記',
      ja: '12F「Ave Mujica」インレイ・蓄光 Luminlay サイドポジションマーク',
      en: '12th-fret "Ave Mujica" inlay & glow-in-the-dark Luminlay side dots',
    },
    officialUrl: 'https://schecter.co.jp/collaboration/4432/?products=ac-ar-07-avemujica%2Fdoloris%2Fsig',
  },
  {
    id: 'collab',
    seriesTag: 'COLLABORATION SERIES // OFFICIAL MODEL',
    model: 'SCHECTER BC-AveMujica/Doloris',
    price: '203,500円(税込)',
    desc: {
      'zh-CN':
        '忠实还原 Doloris 舞台七弦琴黑金哥特外观与咆哮音色的官方联动量产型号。配备标志性金色护板、12 品「Ave Mujica」镶嵌与双刀片 Twin Blade 七弦拾音器。',
      'zh-TW':
        '忠實還原 Doloris 舞台七弦琴黑金哥特外觀與音色的官方聯動量產型號，配備金色護板與雙刀片七弦拾音器。',
      ja:
        'ドロリスのステージギターのルックスと7弦サウンドを忠実に再現した公式コラボモデル。ゴールドピックガード、12F「Ave Mujica」インレイ、Twin Blade 7弦ピックアップ搭載。',
      en:
        'Official collaboration 7-string model faithfully recreating Doloris\'s gold-pickguard aesthetics and heavy tone with Twin Blade pickups.',
    },
    img: 'https://schecter.co.jp/wp-content/uploads/2025/08/071025-scaled-e1754445834850.webp',
    fallbackImg: 'https://schecter.co.jp/wp-content/uploads/2025/08/doloris_fs2.png',
    specs: [
      { label: 'BODY / NECK', value: 'Alder / Maple (Ultra Access 4-Bolt)' },
      { label: 'FINGERBOARD / SCALE', value: 'Maple (305R, 24F) / 25 1/2" (648mm)' },
      { label: 'PICKUPS (7-STRING)', value: 'Twin Blade Pick Up (F) & (R)' },
      { label: 'BRIDGE & CONTROL', value: 'TOM Type Bridge 7Strings / Vol, Tone, 3-Slide SW' },
    ],
    footnote: {
      'zh-CN': '支持直通开关与切单电路 · 附官方琴包',
      'zh-TW': '支援直通開關與切單電路 · 附官方琴包',
      ja: 'ダイレクトスイッチ＆コイルタップ対応・ソフトケース付属',
      en: 'Direct switch & coil-tap equipped · Gig bag included',
    },
    officialUrl: 'https://schecter.co.jp/collaboration/4432/?products=bc-avemujica%2Fdoloris',
  },
];

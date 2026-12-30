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
  era: '2023-2024' | '2025' | '2026' | '2027';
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
  featuredTrack?: string;
}

export interface LoreMotifCard {
  id: string;
  roman: string;
  latinTerm: string;
  title: I18nMap;
  summary: I18nMap;
  detail: I18nMap;
  relatedTerms: string[];
}

export interface SumimiDossier {
  unitName: string;
  partner: I18nMap;
  agency: I18nMap;
  positioning: I18nMap;
  summary: I18nMap;
  highlights: { label: I18nMap; value: I18nMap }[];
  tracks: { title: string; note: I18nMap; discId: string }[];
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
      ko: 'STARGAZER IN DAYLIGHT · 햇살과 별빛 아래의 소녀',
    },
    kicker: {
      'zh-CN': '三角 初华 · sumimi Gt.&Vo. / 花咲川女子学园 1-B',
      'zh-TW': '三角 初華 · sumimi Gt.&Vo. / 花咲川女子學園 1-B',
      ja: '三角 初華 · sumimi Gt.&Vo. / 花咲川女子学園 1-B',
      en: 'Uika Misumi · sumimi Gt.&Vo. / Hanasakigawa 1-B',
      ko: '미스미 우이카 · sumimi Gt.&Vo. / 하나사키가와 여학원 1-B',
    },
    quote: {
      'zh-CN': '「感觉用歌就能传达出去呢」',
      'zh-TW': '「用詩感覺就能傳達出去了。」',
      ja: '「詩って伝わる気がするよね」',
      en: '"Poems feel like they can really reach people, don\'t they?"',
      ko: '「노래라면 전해질 것 같은 기분이 들어」',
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
      ko:
        '하나사키가와 여학원 고등학교 1학년 B반 학생으로, 야하타 우미리, 시이나 타키와 같은 반이다. 2인조 아이돌 유닛 「sumimi」의 기타 겸 보컬로 활동 중이며, 플라네타리움 감상과 영화 감상, 독서를 좋아한다. 토가와 사키코와는 어릴 적부터 알고 지낸 사이로, 밴드 결성 제안을 받자 망설임 없이 승낙했다.',
    },
    rows: [
      {
        label: { 'zh-CN': '公开身份', 'zh-TW': '公開身分', ja: '表の顔', en: 'Public Role', ko: '대외적 활동' },
        value: {
          'zh-CN': '偶像组合「sumimi」成员（搭档：纯田真奈 / CV. 反田叶月）',
          'zh-TW': '偶像組合「sumimi」成員（搭檔：純田真奈 / CV. 反田葉月）',
          ja: 'アイドルユニット「sumimi」メンバー（相方：純田まな / CV. 反田葉月）',
          en: 'Idol Unit "sumimi" (with Mana Sumida / CV. Hazuki Tanda)',
          ko: '아이돌 유닛 「sumimi」 멤버 (파트너: 스미타 마나 / CV. 탄다 하즈키)',
        },
      },
      {
        label: { 'zh-CN': '学园日常', 'zh-TW': '學園日常', ja: '学園生活', en: 'School Life', ko: '학교생활' },
        value: {
          'zh-CN': '花咲川女子学园 高一 B 班（与八幡海铃、椎名立希同班）',
          'zh-TW': '花咲川女子學園 高一 B 班（與八幡海鈴、椎名立希同班）',
          ja: '花咲川女子学園 高校1年B組（海鈴・立希と同級）',
          en: "Hanasakigawa Girls' Academy Class 1-B (with Umiri & Taki)",
          ko: '하나사키가와 여학원 고등학교 1학년 B반 (야하타 우미리·시이나 타키와 같은 반)',
        },
      },
      {
        label: { 'zh-CN': '兴趣与喜好', 'zh-TW': '興趣與喜好', ja: '趣味・好きな食べ物', en: 'Hobbies & Favorites', ko: '취미 및 좋아하는 것' },
        value: {
          'zh-CN': '星象馆观星、电影鉴赏、读书 ／ 喜爱腌橄榄、鱼、素面',
          'zh-TW': '星象館觀星、電影欣賞、閱讀 ／ 喜愛醃漬橄欖、魚、素麵',
          ja: 'プラネタリウム鑑賞・映画鑑賞・読書 ／ オリーブのマリネ・魚・そうめん',
          en: 'Planetariums, films, reading · Loves pickled olives, fish & somen',
          ko: '플라네타리움 감상, 영화 감상, 독서 / 좋아하는 음식: 올리브 절임, 생선, 소면',
        },
      },
      {
        label: { 'zh-CN': '乐队契机', 'zh-TW': '樂團契機', ja: '加入の経緯', en: 'Joining the Band', ko: '밴드 합류 계기' },
        value: {
          'zh-CN': '与丰川祥子自幼相识，受到祥子邀约后毫不犹豫地加入 Ave Mujica',
          'zh-TW': '與豐川祥子自幼相識，受到祥子邀約後毫不猶豫加入 Ave Mujica',
          ja: '祥子とは幼い頃からの知り合いで、バンドへの勧誘に二つ返事で応えた',
          en: 'Known Sakiko since childhood and readily agreed when invited to join Ave Mujica',
          ko: '어릴 적부터 알고 지낸 토가와 사키코의 권유에 망설임 없이 Ave Mujica 합류를 결정',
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
      ko: 'MASQUERADE OF SORROW · 슬픔을 관장하는 가면의 가희',
    },
    kicker: {
      'zh-CN': 'Doloris / ドロリス · Ave Mujica Gt.&Vo. & 作词担当',
      'zh-TW': 'Doloris / ドロリス · Ave Mujica Gt.&Vo. & 作詞擔當',
      ja: 'ドロリス / Doloris · Ave Mujica Gt.&Vo.・作詞担当',
      en: 'Doloris · Ave Mujica Lead Vocal, 7-String Guitar & Lyricist',
      ko: '돌로리스 / Doloris · Ave Mujica Gt.&Vo. & 작사 담당',
    },
    quote: {
      'zh-CN': '「我，无惧悲伤。」',
      'zh-TW': '「我，無懼悲傷。」',
      ja: '「我、悲しみを恐れるなかれ。」',
      en: '"I shall not fear sorrow."',
      ko: '「나는 슬픔을 두려워하지 않노라.」',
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
      ko:
        '어둠 속 가면무도회의 막이 오르면, 온화한 아이돌은 검은 레이스 가면을 쓰고 「슬픔(Doloris)」의 이름을 지닌 돌로리스로 변모한다. 7현 기타의 묵직한 중저음과 압도적인 하이톤 보컬로 무대 중앙을 장악하며, Ave Mujica 전곡의 가사를 직접 써 내려가는 작사가로서 숨겨둔 집착과 기도를 고딕 극음악으로 승화시킨다.',
    },
    rows: [
      {
        label: { 'zh-CN': '舞台代号', 'zh-TW': '舞台代號', ja: 'ステージネーム', en: 'Stage Name', ko: '스테이지 네임' },
        value: {
          'zh-CN': 'Doloris（拉丁语“悲叹 / 苦痛”，源自月球「悲湖 Lacus Doloris」）',
          'zh-TW': 'Doloris（拉丁語「悲嘆 / 苦痛」，源自月球「悲湖 Lacus Doloris」）',
          ja: 'ドロリス / Doloris（ラテン語で「悲しみ」・月の『悲しみの湖』に由来）',
          en: 'Doloris (Latin for "Sorrow", named after Lunar mare Lacus Doloris)',
          ko: '돌로리스 / Doloris (라틴어로 「슬픔」, 달의 『슬픔의 호수(Lacus Doloris)』에서 유래)',
        },
      },
      {
        label: { 'zh-CN': '乐队职责', 'zh-TW': '樂團職責', ja: 'バンドでの役割', en: 'Band Role', ko: '밴드 포지션' },
        value: {
          'zh-CN': '中央主唱 (Center Vocal)、七弦电吉他手 & 乐队全曲作词担当',
          'zh-TW': '中央主唱 (Center Vocal)、七弦電吉他手 & 樂團全曲作詞擔當',
          ja: 'センターボーカル・7弦ギター・Ave Mujica 作詞担当',
          en: 'Center Vocalist, 7-String Guitarist & Band Lyricist',
          ko: '센터 보컬, 7현 기타 & Ave Mujica 작사 담당',
        },
      },
      {
        label: { 'zh-CN': '使用乐器', 'zh-TW': '使用樂器', ja: '使用ギター', en: 'Signature Guitar', ko: '사용 악기' },
        value: {
          'zh-CN': 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（定制金色护板七弦琴）',
          'zh-TW': 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（客製金色護板七弦琴）',
          ja: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG（7弦フラッグシップ）',
          en: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG (7-String)',
          ko: 'SCHECTER AC-AR-07-AveMujica/Doloris/SIG (7현 플래그십 시그니처)',
        },
      },
      {
        label: { 'zh-CN': '词作美学', 'zh-TW': '詞作美學', ja: '作詞の世界観', en: 'Lyric Aesthetics', ko: '가사 세계관' },
        value: {
          'zh-CN': '双月、提线人偶、伪装与真颜、囚笼中的救赎与献身',
          'zh-TW': '雙月、提線人偶、偽裝與真顏、囚籠中的救贖與獻身',
          ja: 'ふたつの月、操り人形、偽りと素顔、檻の中の祈りと献身',
          en: 'Twin moons, marionettes, masks vs. true faces, devotion within a cage',
          ko: '두 개의 달, 꼭두각시 인형, 거짓과 민낯, 새장 속의 기도와 헌신',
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
      ko: '토가와 사키코 / 오블리비오니스',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Key. · 命运的引力中心', 'zh-TW': 'Ave Mujica Key. · 命運的引力中心', ja: 'Ave Mujica Key. · 運命の原点', en: 'Ave Mujica Key. · Childhood Star', ko: 'Ave Mujica Key. · 운명의 원점' },
    tag: { 'zh-CN': '幼驯染 / 共犯与救赎', 'zh-TW': '青梅竹馬 / 共犯與救贖', ja: '幼馴染・憧憬と献身', en: 'Childhood Bond & Devotion', ko: '소꿉친구 · 동경과 헌신' },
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
      ko:
        '어릴 적 섬의 여름밤에 함께 별을 올려다보던 특별한 존재. 사키코의 Ave Mujica 합류 제안에 망설임 없이 응했으며, 어떤 폭풍이 몰아쳐도 사키코의 곁에 머물고 싶다는 간절한 마음을 가사와 노랫소리에 담아낸다.',
    },
  },
  {
    id: 'mana',
    name: {
      'zh-CN': '纯田 真奈 (Sumida Mana)',
      'zh-TW': '純田 真奈 (Sumida Mana)',
      ja: '純田 まな (CV. 反田葉月)',
      en: 'Mana Sumida (sumimi)',
      ko: '스미타 마나 (sumimi)',
    },
    affiliation: { 'zh-CN': '偶像组合 sumimi 搭档', 'zh-TW': '偶像組合 sumimi 搭檔', ja: 'アイドルユニット「sumimi」相方', en: 'Idol Duo "sumimi" Partner', ko: '아이돌 유닛 「sumimi」 파트너' },
    tag: { 'zh-CN': '白昼舞台的暖阳', 'zh-TW': '白晝舞台的暖陽', ja: '陽だまりの相棒', en: 'Daylight Idol Partner', ko: '햇살 같은 파트너' },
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
      ko:
        '우이카와 함께 인기 2인조 아이돌 유닛 「sumimi」로 활동하는 파트너. 도넛을 좋아하는 천진난만한 마나의 솔직하고 밝은 에너지는, 바쁜 일정과 비밀을 안고 살아가는 우이카의 일상을 지탱해 주는 따뜻한 빛이 된다.',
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
      ko: '타카마츠 토모리 (MyGO!!!!!)',
    },
    affiliation: { 'zh-CN': 'MyGO!!!!! Vo. · 羽丘女子学园', 'zh-TW': 'MyGO!!!!! Vo. · 羽丘女子學園', ja: 'MyGO!!!!! Vo. · 羽丘女子学園', en: "MyGO!!!!! Vo. · Haneoka Girls' High", ko: 'MyGO!!!!! Vo. · 하네오카 여학원' },
    tag: { 'zh-CN': '星象馆的词作共鸣', 'zh-TW': '星象館的詞作共鳴', ja: '星と詩の共鳴', en: 'Stargazing & Poetry', ko: '별과 시의 공명' },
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
      ko:
        '플라네타리움에서 우연히 만나 대화를 나눈 하네오카 여학원 소속 MyGO!!!!!의 보컬. 「노래라면 전해질 것 같은 기분이 들어」라는 우이카의 다정한 한마디는 방황하던 토모리의 등을 밀어주었으며, 우이카 자신의 작사관과도 맞닿아 있다.',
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
      ko: '와카바 무츠미 / 모르티스',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Gt. · 双吉他搭档', 'zh-TW': 'Ave Mujica Gt. · 雙吉他搭檔', ja: 'Ave Mujica Gt. · ツインギター', en: 'Ave Mujica Gt. · Twin Guitar', ko: 'Ave Mujica Gt. · 트윈 기타' },
    tag: { 'zh-CN': '镜面般的守护者', 'zh-TW': '鏡面般的守護者', ja: '祥子を巡る鏡像', en: 'Twin 7-String & Mirror Foil', ko: '사키코를 향한 거울상' },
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
      ko:
        '무대 위에서 짝을 이루는 7현 기타 파트너이자, 마찬가지로 어릴 적부터 사키코를 깊이 아껴온 존재. 충돌과 흔들림을 거치며 합주실과 무대 뒤에서 서로를 섬세하게 지탱하는 유대를 쌓아간다.',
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
      ko: '야하타 우미리 / 티모리스',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Ba. · 1-B 同班同学', 'zh-TW': 'Ave Mujica Ba. · 1-B 同班同學', ja: 'Ave Mujica Ba. · 1-B クラスメイト', en: 'Ave Mujica Ba. · Class 1-B Friend', ko: 'Ave Mujica Ba. · 1-B 같은 반 친구' },
    tag: { 'zh-CN': '可靠的同班盟友', 'zh-TW': '可靠的同班盟友', ja: '頼れる同級生', en: 'Trusted Classmate', ko: '믿음직한 동급생' },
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
      ko:
        '하나사키가와 1-B반 같은 반 친구이자 밴드의 믿음직한 베이시스트. 스케줄 조율부터 일상 속 세심한 배려까지 아이돌과 밴드 활동을 병행하느라 바쁜 우이카의 컨디션을 늘 챙겨준다.',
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
      ko: '유텐지 냐무 / 아모리스',
    },
    affiliation: { 'zh-CN': 'Ave Mujica Dr. · 演艺圈前辈/同伴', 'zh-TW': 'Ave Mujica Dr. · 演藝圈同伴', ja: 'Ave Mujica Dr. · 芸能界の同志', en: 'Ave Mujica Dr. · Showbiz Peer', ko: 'Ave Mujica Dr. · 연예계 동료' },
    tag: { 'zh-CN': '敏锐直率的舞台推手', 'zh-TW': '敏銳直率的舞台推手', ja: '鋭い観察眼のドラマー', en: 'Sharp-Eyed Showbiz Peer', ko: '예리한 관찰력의 드러머' },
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
      ko:
        '같은 연예계에 몸담고 있는 프로 의식 강한 드러머. 날카로운 말로 본질을 찌르곤 하지만, 우이카의 보컬 실력과 화려한 스타성만큼은 누구보다 높이 평가한다.',
    },
  },
];

export const MULTIMEDIA_CHRONICLE: ChronicleEntry[] = [
  {
    id: 'mc-2023-06',
    date: '2023.06 – 09',
    era: '2023-2024',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'TV动画《It\'s MyGO!!!!!》& 中野サンプラザ', 'zh-TW': 'TV動畫《It\'s MyGO!!!!!》& 中野サンプラザ', ja: 'TVアニメ『It\'s MyGO!!!!!』＆ 中野サンプラザ', en: 'Anime "It\'s MyGO!!!!!" & Nakano Sunplaza', ko: 'TV 애니메이션 『It\'s MyGO!!!!!』 & 나카노 선플라자' },
    title: {
      'zh-CN': '0th LIVE「Primo die in scaena」、动画初登场与出道迷你专辑《Alea jacta est》',
      'zh-TW': '0th LIVE「Primo die in scaena」、動畫初登場與出道迷你專輯《Alea jacta est》',
      ja: '0th LIVE「Primo die in scaena」・アニメ初登場＆『Alea jacta est』発売',
      en: '0th LIVE "Primo die in scaena", Anime Debut & Mini Album "Alea jacta est"',
      ko: '0th LIVE 「Primo die in scaena」, 애니메이션 첫 등장 & 1st 미니 앨범 『Alea jacta est』 발매',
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
      ko:
        '2023년 6월 0th LIVE로 충격적인 첫 무대를 선보였으며, 『It\'s MyGO!!!!!』 작중에서 sumimi의 미스미 우이카로 등장한 뒤 최종화에서 가면 밴드 Ave Mujica의 보컬 돌로리스라는 정체를 공개했다. 9월 13일에는 1st 미니 앨범 『Alea jacta est』를 발매했다.',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2024-01',
    date: '2024.01 – 07',
    era: '2023-2024',
    domain: 'live',
    venueOrMedia: { 'zh-CN': '横须贺艺术剧场 · 神奈川 · 爱知', 'zh-TW': '橫須賀藝術劇場 · 神奈川 · 愛知', ja: '横須賀芸術劇場・神奈川・愛知', en: 'Yokosuka, Kanagawa & Aichi', ko: '요코스카 예술극장 · 가나가와 · 아이치' },
    title: {
      'zh-CN': '1st LIVE「Perdere Omnia」、1st Single 与 2nd LIVE「Quaerere Lumina」',
      'zh-TW': '1st LIVE「Perdere Omnia」、1st Single 與 2nd LIVE「Quaerere Lumina」',
      ja: '1st LIVE「Perdere Omnia」・1st Single ＆ 2nd LIVE「Quaerere Lumina」',
      en: '1st LIVE "Perdere Omnia", 1st Single & 2nd LIVE "Quaerere Lumina"',
      ko: '1st LIVE 「Perdere Omnia」, 1st Single & 2nd LIVE 「Quaerere Lumina」',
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
      ko:
        '1월 요코스카 예술극장에서 1st LIVE를 개최하고, 4월 첫 번째 싱글 『素晴らしき世界 でも どこにもない場所』를 발매했으며, 6~7월 가나가와·아이치 2개 도시에서 2nd LIVE 「Quaerere Lumina」를 성황리에 마쳤다. 연극적 막간극과 7현 기타의 굉음이 어우러지는 독자적인 무대 미학을 확립했다.',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2024-10',
    date: '2024.10 – 12',
    era: '2023-2024',
    domain: 'release',
    venueOrMedia: { 'zh-CN': '河口湖星光剧场 · 武藏野之森', 'zh-TW': '河口湖星光劇場 · 武藏野之森', ja: '河口湖ステラシアター・武蔵野の森', en: 'Kawaguchiko & Musashino Forest', ko: '가와구치코 스텔라 시어터 · 무사시노노모리' },
    title: {
      'zh-CN': '概念五部曲《ELEMENTS》、3rd LIVE「Veritas」与 4th LIVE「Adventus」',
      'zh-TW': '概念五部曲《ELEMENTS》、3rd LIVE「Veritas」與 4th LIVE「Adventus」',
      ja: 'ミニAlbum『ELEMENTS』・3rd LIVE「Veritas」＆ 4th LIVE「Adventus」',
      en: 'Mini Album "ELEMENTS", 3rd LIVE "Veritas" & 4th LIVE "Adventus"',
      ko: '미니 앨범 『ELEMENTS』, 3rd LIVE 「Veritas」 & 4th LIVE 「Adventus」',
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
      ko:
        '10월 불·바람·물·땅과 제5원소 「Ether」를 콘셉트로 한 미니 앨범 『ELEMENTS』를 발매하고 가와구치코 스텔라 시어터에서 3rd LIVE 「Veritas」를 개최했다. 12월에는 무사시노노모리 종합 스포츠 플라자에서 TV 애니메이션 방영 전 최대 규모의 단독 공연 4th LIVE 「Adventus」를 완주했다.',
    },
    goodsEra: '2023-2024',
  },
  {
    id: 'mc-2025-01',
    date: '2025.01 – 04',
    era: '2025',
    domain: 'anime',
    venueOrMedia: { 'zh-CN': 'TV动画全13话 · K-Arena横滨', 'zh-TW': 'TV動畫全13話 · K-Arena橫濱', ja: 'TVアニメ全13話放送・Kアリーナ横浜', en: 'TV Anime (13 Eps) & K-Arena Yokohama', ko: 'TV 애니메이션 전 13화 · K-아레나 요코하마' },
    title: {
      'zh-CN': 'TV动画《BanG Dream! Ave Mujica》播映、《Completeness》与合同 LIVE「わかれ道の、その先へ」',
      'zh-TW': 'TV動畫《BanG Dream! Ave Mujica》播映、《Completeness》與合同 LIVE「わかれ道の、その先へ」',
      ja: 'TVアニメ『BanG Dream! Ave Mujica』放送・1st Album『Completeness』＆合同LIVE',
      en: 'TV Anime "BanG Dream! Ave Mujica", 1st Album "Completeness" & Joint Live',
      ko: 'TV 애니메이션 『BanG Dream! Ave Mujica』 방영, 1st 앨범 『Completeness』 & 합동 LIVE 「わかれ道の、その先へ」',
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
      ko:
        '2025년 1월부터 3월까지 TV 애니메이션 전 13화가 방영되며 우이카의 숨겨진 과거와 집착, 영혼의 독백이 큰 반향을 일으켰다. 싱글 『KiLLKiSS』와 첫 정규 앨범 『Completeness』 발매에 이어, 4월 26~27일 K-아레나 요코하마에서 MyGO!!!!!와 함께 역사적인 양일 합동 공연을 성사시켰다.',
    },
    goodsEra: '2025',
  },
  {
    id: 'mc-2025-06',
    date: '2025.05 – 2026.01',
    era: '2025',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'LaLa arena · 东京国际论坛 · 大阪国际会议场', 'zh-TW': 'LaLa arena · 東京國際論壇 · 大阪國際會議場', ja: 'LaLa arena・東京国際フォーラム・グランキューブ大阪', en: 'LaLa arena, Tokyo & Osaka', ko: 'LaLa arena · 도쿄 국제포럼 · 그랑큐브 오사카' },
    title: {
      'zh-CN': 'sumimi 特典 CD、5th LIVE「Nova Historia」与 6th LIVE「Ulterius Procedere」（东京 / 大阪）',
      'zh-TW': 'sumimi 特典 CD、5th LIVE「Nova Historia」與 6th LIVE「Ulterius Procedere」（東京 / 大阪）',
      ja: 'BD上下巻（sumimi特典CD）・5th LIVE「Nova Historia」＆ 6th LIVE（東京・大阪）',
      en: 'sumimi Bonus CD, 5th LIVE "Nova Historia" & 6th LIVE (Tokyo & Osaka)',
      ko: 'sumimi 특전 CD, 5th LIVE 「Nova Historia」 & 6th LIVE 「Ulterius Procedere」 (도쿄 / 오사카)',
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
      ko:
        '2025년 5월 sumimi 특전 CD(『Here, the world! / Sweet Escape』)가 동봉된 TV 애니메이션 BD 상·하권이 발매되었다. 7월 26~27일 LaLa arena TOKYO-BAY에서의 5th LIVE 「Nova Historia」와 12월 10일 3rd 싱글 발매를 거쳐, 12월 14일(도쿄)과 2026년 1월 15일(오사카)에 6th LIVE 「Ulterius Procedere」를 개최했다.',
    },
    goodsEra: '2025',
  },
  {
    id: 'mc-2026-03',
    date: '2026.02 – 08',
    era: '2026',
    domain: 'live',
    venueOrMedia: { 'zh-CN': 'K-Arena横滨 · 台北 · 日本全国4城巡演', 'zh-TW': 'K-Arena橫濱 · 台北 · 日本全國4城巡演', ja: 'Kアリーナ横浜・台北・全国4都市ツアー', en: 'Yokohama, Taipei & 4-City Japan Tour', ko: 'K-아레나 요코하마 · 타이베이 · 일본 전국 4도시 투어' },
    title: {
      'zh-CN': '双团公演「“moment / memory”」、精选辑《Ave Música》与全国巡演 TOUR 2026「Exitus」',
      'zh-TW': '雙團公演「“moment / memory”」、精選輯《Ave Música》與全國巡演 TOUR 2026「Exitus」',
      ja: 'ツーマン「“moment / memory”」・Best Album『Ave Música』＆ 全国ツアー「Exitus」',
      en: 'Two-Man Live "moment / memory", Best Album "Ave Música" & Tour "Exitus"',
      ko: '투맨 라이브 「“moment / memory”」, 베스트 앨범 『Ave Música』 & 전국 투어 TOUR 2026 「Exitus」',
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
      ko:
        '2026년 봄 프로젝트 10주년 라이브, 요코하마·타이베이 투맨 라이브 「“moment / memory”」 및 일본 전국 4도시 투어 「Exitus」를 전개했다. 5월 『Completeness』 아날로그 LP 발매에 이어 6월에는 베스트 앨범 『Ave Música』와 2026 우이카 생일 기념 굿즈 vol.2가 출시되었다.',
    },
    goodsEra: '2026',
  },
  {
    id: 'mc-2026-10',
    date: '2026.09 – 12',
    era: '2026',
    domain: 'anime',
    venueOrMedia: { 'zh-CN': '日本全国院线 · 京王Arena TOKYO', 'zh-TW': '日本全國院線 · 京王Arena TOKYO', ja: '全国劇場公開・京王アリーナ TOKYO', en: 'Theaters Nationwide & Keio Arena Tokyo', ko: '일본 전국 극장 개봉 · 게이오 아레나 TOKYO' },
    title: {
      'zh-CN': '新作剧场版《prima aurora》上映、7th LIVE「Virtus」、迷你专辑《神の名を》与《Our Notes》实装',
      'zh-TW': '新作劇場版《prima aurora》上映、7th LIVE「Virtus」、迷你專輯《神の名を》與《Our Notes》實裝',
      ja: '映画『prima aurora』公開・7th LIVE「Virtus」・ミニAlbum『神の名を』＆『Our Notes』展開',
      en: 'Movie "prima aurora", 7th LIVE "Virtus", Mini Album "Kami no Na wo" & "Our Notes" Debut',
      ko: '극장판 『prima aurora』 개봉, 7th LIVE 「Virtus」, 미니 앨범 『神の名を』 & 『Our Notes』 출시',
    },
    desc: {
      'zh-CN':
        '9 月 24 日在新作游戏《BanG Dream! Our Notes》正式实装登场；10 月 16 日完全新作电影《BanG Dream! Ave Mujica prima aurora》日本全国公映；10 月 21 日发行收录电影插曲的迷你专辑《神の名を》；10 月 24–25 日于京王アリーナ TOKYO 举办 7th LIVE「Virtus」；12 月上旬担任「EVANESCENCE 2026 JAPAN」东京/大阪公演暖场嘉宾；12 月 23 日发售剧场版 Blu-ray。',
      'zh-TW':
        '9 月 24 日於《Our Notes》正式登場；10 月 16 日新作電影《prima aurora》上映；10 月 21 日發行迷你專輯《神の名を》；10 月 24–25 日舉辦 7th LIVE「Virtus」；12 月上旬擔任「EVANESCENCE 2026 JAPAN」東京/大阪公演暖場嘉賓；12 月 23 日發售劇場版 BD。',
      ja:
        '9月24日の新作ゲーム『Our Notes』配信開始に続き、10月16日に新作映画『prima aurora』公開、10月21日にミニアルバム『神の名を』発売、10月24・25日に京王アリーナ TOKYOにて7th LIVE「Virtus」開催。12月上旬には「EVANESCENCE 2026 JAPAN」東京・大阪公演にサポートアクト出演し、12月23日に劇場版Blu-rayを発売。',
      en:
        'Launched in "Our Notes" (Sept 24), followed by theatrical film "prima aurora" (Oct 16), Mini Album "Kami no Na wo" (Oct 21), 7th LIVE "Virtus" at Keio Arena Tokyo (Oct 24–25), supporting Evanescence\'s 2026 Japan tour in Tokyo & Osaka (early Dec), and Movie Blu-ray (Dec 23).',
      ko:
        '9월 24일 신작 게임 『BanG Dream! Our Notes』 서비스 개시에 이어, 10월 16일 극장판 『prima aurora』 개봉, 10월 21일 미니 앨범 『神の名を』 발매, 10월 24~25일 7th LIVE 「Virtus」 개최. 12월 초에는 「EVANESCENCE 2026 JAPAN」 도쿄·오사카 공연 서포트 액트로 출연했으며 12월 23일 극장판 Blu-ray가 발매되었다.',
    },
    goodsEra: '2026',
  },
  {
    id: 'mc-2027-01',
    date: '2027.01 – 05',
    era: '2027',
    domain: 'live',
    venueOrMedia: {
      'zh-CN': 'TV动画续篇 · duo MUSIC EXCHANGE · Kアリーナ横浜',
      'zh-TW': 'TV動畫續篇 · duo MUSIC EXCHANGE · Kアリーナ横浜',
      ja: '続編TVアニメ・duo MUSIC EXCHANGE・Kアリーナ横浜',
      en: 'Sequel TV Anime · duo MUSIC EXCHANGE · K-Arena Yokohama',
      ko: '속편 TV 애니 · duo MUSIC EXCHANGE · K-아레나 요코하마',
    },
    title: {
      'zh-CN': '续篇动画《MyGO!!!!! // Ave Mujica》、4th Single《Vertigo》、「Anima Incorrupta」、台北公演 BD 与 8th LIVE「Discrimen Fati」',
      'zh-TW': '續篇動畫《MyGO!!!!! // Ave Mujica》、4th Single《Vertigo》、「Anima Incorrupta」、台北公演 BD 與 8th LIVE「Discrimen Fati」',
      ja: '続編アニメ『MyGO!!!!! // Ave Mujica』・4th Single『Vertigo』・「Anima Incorrupta」・台北公演BD・8th LIVE「Discrimen Fati」',
      en: 'Sequel Anime "MyGO!!!!! // Ave Mujica", 4th Single "Vertigo", "Anima Incorrupta", Taipei BDs & 8th LIVE "Discrimen Fati"',
      ko: '속편 애니 『MyGO!!!!! // Ave Mujica』, 4th Single 『Vertigo』, 「Anima Incorrupta」, 타이베이 BD & 8th LIVE 「Discrimen Fati」',
    },
    desc: {
      'zh-CN':
        '2027 年 1 月 27 日同日发售收录续篇 TV 动画《BanG Dream! MyGO!!!!! // Ave Mujica》OP 的 4th Single《Vertigo》（BRMM-11139）与「“moment / memory”」台北追加公演 BD；2 月 27 日于 duo MUSIC EXCHANGE 举办发售纪念 LIVE「Anima Incorrupta」；3 月 10 日发售《Exitus》台北追加公演 2DAYS Blu-ray（BRMM-11142）；5 月 29–30 日登陆 K-Arena 横滨举办 8th LIVE「Discrimen Fati」。',
      'zh-TW':
        '2027 年 1 月 27 日同日發售收錄續篇 TV 動畫《BanG Dream! MyGO!!!!! // Ave Mujica》OP 的 4th Single《Vertigo》（BRMM-11139）與「“moment / memory”」台北追加公演 BD；2 月 27 日於 duo MUSIC EXCHANGE 舉辦發售紀念 LIVE「Anima Incorrupta」；3 月 10 日發售《Exitus》台北追加公演 2DAYS Blu-ray（BRMM-11142）；5 月 29–30 日於 K-Arena 橫濱舉辦 8th LIVE「Discrimen Fati」。',
      ja:
        '2027年1月27日に続編TVアニメOP収録の4th Single『Vertigo』（BRMM-11139）と「“moment / memory”」台北追加公演BDを同時発売。2月27日にduo MUSIC EXCHANGEでリリース記念ライブ「Anima Incorrupta」、3月10日に『Exitus』台北追加公演Blu-ray（BRMM-11142）発売、5月29・30日にはKアリーナ横浜にて8th LIVE「Discrimen Fati」を開催予定。',
      en:
        '4th Single "Vertigo" (BRMM-11139, OP for sequel TV anime "BanG Dream! MyGO!!!!! // Ave Mujica") and "moment / memory" Taipei BD release Jan 27, 2027, followed by Release Live "Anima Incorrupta" at duo MUSIC EXCHANGE (Feb 27), "Exitus" Taipei 2DAYS Blu-ray (Mar 10), and 8th LIVE "Discrimen Fati" at K-Arena Yokohama (May 29–30).',
      ko:
        '2027년 1월 27일 속편 TV 애니 OP를 수록한 4th Single 『Vertigo』(BRMM-11139)와 「“moment / memory”」 타이베이 추가 공연 BD가 동시 발매된다. 2월 27일 duo MUSIC EXCHANGE 발매 기념 라이브 「Anima Incorrupta」, 3월 10일 『Exitus』 타이베이 2DAYS Blu-ray(BRMM-11142) 발매에 이어 5월 29~30일 K-아레나 요코하마에서 8th LIVE 「Discrimen Fati」가 개최된다.',
    },
    goodsEra: '2027',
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
      ko: '서장: 플라네타리움의 조언과 13화 가면극 개막',
    },
    uikaFocus: true,
    featuredTrack: 'Ave Mujica',
    summary: {
      'zh-CN':
        '作为花咲川女子学园高一学生与人气双人偶像组合 sumimi 成员登场。在咖啡馆与阔别多年的祥子重逢，在天文馆温柔点醒迷茫的高松灯，最终在第 13 话剧场暗幕中戴上假面，作为 Doloris 唱响《Ave Mujica》。',
      'zh-TW':
        '作為花咲川女子學園高一學生與人氣偶像組合 sumimi 成員登場。在天文館溫柔點醒迷茫的高松燈，並於第 13 話戴上假面作為 Doloris 唱響《Ave Mujica》。',
      ja:
        'sumimiのアイドルとして登場し、プラネタリウムで燈の背中を優しく押す一方、祥子からの誘いを受け入れ第13話で「ドロリス」として衝撃の初舞台を飾る。',
      en:
        'Introduced as sumimi\'s Uika Misumi; gently inspires Tomori at the planetarium before taking the stage in Episode 13 masked as Doloris.',
      ko:
        'sumimi의 아이돌 미스미 우이카로 등장해 플라네타리움에서 방황하는 타카마츠 토모리의 등을 다정하게 밀어주는 한편, 사키코의 권유를 받아들여 13화에서 가면을 쓴 「돌로리스」로서 충격적인 첫 무대를 장식한다.',
    },
    keyMoment: {
      'zh-CN': '「感觉写成歌的话，就能传达出去呢。」／「欢迎来到 Ave Mujica 的世界。」',
      'zh-TW': '「感覺寫成歌的話，就能傳達出去呢。」',
      ja: '「詩って伝わる気がするよね」',
      en: '"Poems feel like they can really reach people, don\'t they?"',
      ko: '「노래라면 전해질 것 같은 기분이 들어.」 / 「Ave Mujica의 세계에 오신 것을 환영합니다.」',
    },
  },
  {
    id: 'am-01',
    work: 'avemujica',
    epCode: 'EP.01',
    latinTitle: 'Sub rosa.',
    meaning: {
      'zh-CN': '蔷薇花下（秘密之中）',
      'zh-TW': '薔薇花下（秘密之中）',
      ja: '薔薇の下で（秘密のうちに）',
      en: 'Under the Rose (In Secret)',
      ko: '장미 아래에서 (비밀리에)',
    },
    uikaFocus: true,
    featuredTrack: 'KiLLKiSS',
    summary: {
      'zh-CN':
        'Ave Mujica 以史上最快速度登上日本武道馆舞台，以《KiLLKiSS》掀起社会级假面热潮。舞台落幕之际，若麦突发摘下面具，乐队五人真容暴露在镜头之下，原本被假面封存的秩序瞬间出现裂缝。',
      'zh-TW':
        'Ave Mujica 以史上最快速度登上日本武道館，以《KiLLKiSS》掀起假面熱潮。演出尾聲若麥突發摘下面具，五人真容曝光，原本封存的秩序出現裂縫。',
      ja:
        '史上最速で日本武道館のステージに立ち、『KiLLKiSS』で社会現象級の熱狂を巻き起こす。しかし終演間際、にゃむの独断で仮面が外され、五人の素顔が世に晒されてしまう。',
      en:
        'Ave Mujica storms Nippon Budokan at record speed with "KiLLKiSS", only for Nyamu to unmask the band onstage—shattering the anonymity that bound them together.',
      ko:
        '사상 최단 기록으로 일본 부도칸 무대에 올라 『KiLLKiSS』로 열광을 일으키지만, 공연 막바지 냐무의 돌발 행동으로 가면이 벗겨지며 다섯 사람의 본모습이 세상에 드러난다.',
    },
    keyMoment: {
      'zh-CN': '武道馆聚光灯下假面骤然脱落，初华下意识望向身旁的祥子。',
      'zh-TW': '武道館聚光燈下假面驟然脫落，初華下意識望向身旁的祥子。',
      ja: '武道館のスポットライトの下、仮面が剥がれた瞬間に祥子を見つめる初華。',
      en: 'As the masks fall beneath Budokan spotlights, Uika\'s eyes turn immediately to Sakiko.',
      ko: '부도칸 조명 아래 가면이 벗겨진 순간, 본능적으로 사키코를 바라보는 우이카.',
    },
  },
  {
    id: 'am-02',
    work: 'avemujica',
    epCode: 'EP.02',
    latinTitle: 'Exitus acta probat.',
    meaning: {
      'zh-CN': '结果证明手段',
      'zh-TW': '結果證明手段',
      ja: '結果が行動を証明する',
      en: 'The End Justifies the Means',
      ko: '결과가 행동을 증명한다',
    },
    uikaFocus: false,
    featuredTrack: 'Georgette Me, Georgette You',
    summary: {
      'zh-CN':
        '素颜曝光引发爆炸性话题，事务所顺势为乐队铺开密集通告。初华在 sumimi 行程与 Ave Mujica 排练之间两头奔波，并接纳无处可去的祥子暂住自己公寓，默默承担起照顾与支撑的角色。',
      'zh-TW':
        '素顏曝光引發爆炸話題，初華在 sumimi 行程與樂團排練間奔波，並接納祥子暫住自己公寓，默默承擔支撐的角色。',
      ja:
        '素顔公開が爆発的な話題を呼び、怒涛のメディア露出が始まる。初華はsumimiの仕事と並行しながら、行き場を失った祥子を自宅に迎え入れて支え続ける。',
      en:
        'Viral unmasking triggers a media blitz. Balancing sumimi schedules with band rehearsals, Uika opens her apartment to a displaced Sakiko and quietly cares for her.',
      ko:
        '본모습 공개가 폭발적인 화제를 불러오며 숨 가쁜 스케줄이 이어진다. 우이카는 sumimi 활동을 병행하면서도 갈 곳을 잃은 사키코를 자신의 집에 머물게 하며 묵묵히 곁을 지킨다.',
    },
    keyMoment: {
      'zh-CN': '结束繁忙行程回到灯光温暖的公寓，只要祥子在身旁便感到安心。',
      'zh-TW': '結束繁忙行程回到公寓，只要祥子在身旁便感到安心。',
      ja: '多忙な仕事の合間、同じ部屋で祥子と過ごすささやかな安らぎ。',
      en: 'Finding quiet solace simply sharing an apartment with Sakiko between hectic schedules.',
      ko: '바쁜 일정 속에서도 같은 공간에서 사키코와 함께 지내는 소박한 안도감.',
    },
  },
  {
    id: 'am-03',
    work: 'avemujica',
    epCode: 'EP.03',
    latinTitle: 'Quid faciam?',
    meaning: {
      'zh-CN': '我该如何是好？',
      'zh-TW': '我該如何是好？',
      ja: 'どうすればいいのか？',
      en: 'What Shall I Do?',
      ko: '어찌해야 하는가?',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        '乐队围绕演出方向、演技戏份与睦逐渐失控的精神状态产生剧烈摩擦。在若麦咄咄逼人与睦濒临崩溃的夹缝中，初华始终尝试缓和气氛，将所有注意力倾注在维系祥子所建立的舞台上。',
      'zh-TW':
        '樂團圍繞演出方向與睦失控的狀態爆發摩擦。初華在裂縫間嘗試緩和氣氛，竭力維繫祥子建立的舞台。',
      ja:
        '演出方針の対立と睦の変調によって、バンド内の空気は限界に近づく。初華は亀裂を取り成そうとしながらも、祥子の築いた世界を守ることへ意識を集中させていく。',
      en:
        'Creative clashes and Mutsumi\'s unraveling push tensions to the brink. Uika tries to smooth over the friction, single-mindedly focused on preserving Sakiko\'s stage.',
      ko:
        '연출 노선 갈등과 무츠미의 이상 징후로 밴드 내부 분위기가 한계에 다다른다. 우이카는 균열을 봉합하려 애쓰며 사키코가 세운 무대를 지키는 데 온 힘을 쏟는다.',
    },
    keyMoment: {
      'zh-CN': '巡演排练室里弥漫的不安气息，初华仍坚定选择相信祥子的决定。',
      'zh-TW': '排練室瀰漫不安氣息，初華仍堅定選擇相信祥子的決定。',
      ja: '不穏な空気の中でも、迷わず祥子の側を選び続ける初華の眼差し。',
      en: 'Standing firmly beside Sakiko even as unrest engulfs rehearsal.',
      ko: '불안한 기운이 감도는 합주실에서도 흔들림 없이 사키코의 편에 서는 우이카.',
    },
  },
  {
    id: 'am-04',
    work: 'avemujica',
    epCode: 'EP.04',
    latinTitle: 'Acta est fabula.',
    meaning: {
      'zh-CN': '戏剧终幕',
      'zh-TW': '戲劇終幕',
      ja: '芝居は終わりだ',
      en: 'The Play Is Over',
      ko: '연극은 끝났다',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '全国巡演途中，Mortis 接管舞台、成员矛盾彻底摊牌，Ave Mujica 在众人眼前宣告解散。初华还来不及挽留，维系自己与祥子之间最重要的羁绊便骤然中断。',
      'zh-TW':
        '巡演途中 Mortis 接管舞台、成員矛盾徹底攤牌，Ave Mujica 宣告解散，初華與祥子間最珍視的羈絆驟然中斷。',
      ja:
        'ツアーの最中、モーティスの台頭とメンバー間の衝突が頂点に達し、Ave Mujicaは解散を宣言。初華が手を伸ばす間もなく、祥子と結ばれた舞台は幕を下ろす。',
      en:
        'Mid-tour turmoil and Mortis\'s takeover shatter Ave Mujica into sudden disbandment—severing the bond Uika prized above all else before she can hold on.',
      ko:
        '투어 도중 모르티스의 등장과 멤버 간 갈등이 폭발하며 Ave Mujica는 끝내 해산을 선언한다. 우이카가 붙잡을 새도 없이 사키코와 이어진 무대의 막이 내려 버린다.',
    },
    keyMoment: {
      'zh-CN': '乐队解散宣告落地，初华脸上凝固的错愕与无声失落。',
      'zh-TW': '樂團解散宣告落地，初華臉上凝固的錯愕與無聲失落。',
      ja: '解散宣言を受け、言葉を失い立ち尽くす初華。',
      en: 'Left speechless as the disbandment announcement brings the curtain down.',
      ko: '해산 선언 앞에서 말을 잃고 얼어붙은 우이카의 표정.',
    },
  },
  {
    id: 'am-05',
    work: 'avemujica',
    epCode: 'EP.05',
    latinTitle: 'Facta fugis, facienda petis.',
    meaning: {
      'zh-CN': '逃避既成事实，追寻未竟之愿',
      'zh-TW': '逃避既成事實，追尋未竟之願',
      ja: '過去から逃げ、為すべきことを求める',
      en: 'Fleeing the Past, Seeking What Must Be Done',
      ko: '과거에서 도망치고, 해야 할 일을 좇다',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '乐队解散后祥子搬离公寓并断绝联系。初华回到 sumimi 镜头前继续扮演光鲜温柔的人气偶像，却在日复一日的未读消息与空荡房间里，悄然滋长出难以言说的思念与焦灼。',
      'zh-TW':
        '解散後祥子搬離並斷聯。初華回到 sumimi 鏡頭前保持微笑，卻在未讀訊息與空蕩房間中滋長出深沉思念。',
      ja:
        '解散後、祥子が部屋を去り連絡も途絶える。初華はsumimiとして完璧な笑顔を保ち続ける一方、既読のつかないメッセージ画面を見つめながら孤独を深めていく。',
      en:
        'After Sakiko moves out and cuts off contact, Uika resumes her radiant sumimi smile on camera—while quiet longing festers over unanswered texts in an empty room.',
      ko:
        '해산 후 사키코가 집을 떠나 연락마저 끊긴다. 우이카는 sumimi로서 완벽한 미소를 지어 보이지만, 읽음 표시가 뜨지 않는 메시지와 빈 방 속에서 그리움과 불안을 키워 간다.',
    },
    keyMoment: {
      'zh-CN': '停留在未读界面的消息，与独自等待回复的漫长夜晚。',
      'zh-TW': '停留在未讀介面的訊息，與獨自等待回覆的漫長夜晚。',
      ja: '既読のつかないメッセージと、返信を待ち続ける静かな夜。',
      en: 'Staring at unread messages through long, silent nights.',
      ko: '읽음 표시가 뜨지 않는 메시지 화면과 답장을 기다리는 고요한 밤.',
    },
  },
  {
    id: 'am-06',
    work: 'avemujica',
    epCode: 'EP.06',
    latinTitle: 'Animum reges.',
    meaning: {
      'zh-CN': '驾驭己心',
      'zh-TW': '駕馭己心',
      ja: '心を統べよ',
      en: 'Rule Your Mind',
      ko: '마음을 다스려라',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        '睦与 Mortis 的内心危机持续发酵，祥子在愧疚与逃避间挣扎。初华虽身处 CRYCHIC 过往纠葛的圈外，却始终在远处安静注视着祥子的一举一动，渴望重新找到靠近她的契机。',
      'zh-TW':
        '睦與 Mortis 的危機持續發酵。初華雖身處 CRYCHIC 過往的圈外，仍始終在遠處靜靜注視祥子的動向。',
      ja:
        '睦とモーティスを巡る危機が深まる中、初華はCRYCHICの記憶を持たぬ外側から祥子の様子を案じ続け、再び寄り添う機会を待ち望む。',
      en:
        'As Mutsumi and Mortis\'s crisis deepens, Uika watches from outside CRYCHIC\'s history—anxiously waiting for any chance to reach Sakiko again.',
      ko:
        '무츠미와 모르티스의 위기가 깊어지는 가운데, CRYCHIC의 과거 바깥에 선 우이카는 멀리서 사키코의 행방을 애타게 지켜보며 다시 다가갈 계기를 기다린다.',
    },
    keyMoment: {
      'zh-CN': '站在过往记忆圈外，却比任何人都更在意祥子去向的视线。',
      'zh-TW': '站在過往記憶圈外，卻比任何人都更在意祥子去向的視線。',
      ja: '過去の輪の外にいながら、誰よりも祥子を見つめ続ける眼差し。',
      en: 'Outside the circle of old memories, yet watching Sakiko closer than anyone.',
      ko: '과거의 기억 바깥에 있으면서도 누구보다 사키코를 놓치지 않으려는 시선.',
    },
  },
  {
    id: 'am-07',
    work: 'avemujica',
    epCode: 'EP.07',
    latinTitle: 'Post nubila Phoebus.',
    meaning: {
      'zh-CN': '乌云散尽见晴空',
      'zh-TW': '烏雲散盡見晴空',
      ja: '雲の向こうに太陽',
      en: 'After Clouds, the Sun',
      ko: '먹구름 너머의 태양',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        'CRYCHIC 五人终于齐聚一堂奏响告别之曲，为尘封的裂痕画上句号。然而对初华而言，看着祥子与旧日同伴重归于好、却唯独没有自己的位置，那份被留下的不安也随之悄然积聚。',
      'zh-TW':
        'CRYCHIC 五人終於奏響告別之曲。看著祥子與舊友和解卻沒有自己位置的初華，內心被留下的不安悄然積聚。',
      ja:
        'CRYCHICの五人がようやく過去と向き合い、別れの演奏を果たす。その光景の傍らで、初華の胸には「自分だけが取り残されるのではないか」という焦燥が静かに募っていく。',
      en:
        'CRYCHIC finally reunites for a cathartic farewell performance—leaving Uika on the outside with a quiet, growing dread of being left behind.',
      ko:
        'CRYCHIC 다섯 사람이 마침내 과거와 마주하며 이별의 연주를 마친다. 그 곁에서 우이카의 마음속에는 자신만 홀로 남겨질지도 모른다는 불안이 조용히 쌓여 간다.',
    },
    keyMoment: {
      'zh-CN': '风暴看似停歇，初华心底的阴影却正悄然逼近临界点。',
      'zh-TW': '風暴看似停歇，初華心底的陰影卻正逼近臨界點。',
      ja: '晴れ間の裏側で、静かに臨界点へと近づく初華の不安。',
      en: 'Beneath the clearing skies, Uika\'s quiet dread nears its breaking point.',
      ko: '먹구름이 걷힌 듯한 순간, 오히려 임계점에 가까워지는 우이카의 불안.',
    },
  },
  {
    id: 'am-08',
    work: 'avemujica',
    epCode: 'EP.08',
    latinTitle: 'Belua multorum es capitums.',
    meaning: {
      'zh-CN': '你乃多头巨兽',
      'zh-TW': '你乃多頭巨獸',
      ja: '汝は多頭の獣なり',
      en: 'You Are a Many-Headed Beast',
      ko: '그대는 머리가 여럿 달린 짐승',
    },
    uikaFocus: false,
    summary: {
      'zh-CN':
        '海铃主动奔走试图重组 Ave Mujica，众人在利益、执念与愧疚之间反复拉扯。当重聚的可能再次浮现，初华毫不犹豫地抓住这根稻草，只为让祥子与乐队回到自己触手可及的地方。',
      'zh-TW':
        '海鈴奔走試圖重組 Ave Mujica。當重聚的可能浮現，初華毫不猶豫抓住這根稻草，只為再次回到祥子身邊。',
      ja:
        '海鈴がAve Mujica再結成へ動き出し、各々の思惑が交錯する。再会の糸口が見えた瞬間、初華は迷わずその可能性へと手を伸ばす。',
      en:
        'Umiri campaigns to revive Ave Mujica amidst tangled motives. Seeing a chance to reunite with Sakiko, Uika seizes it without hesitation.',
      ko:
        '우미리가 Ave Mujica 재결성을 위해 움직이며 각자의 속내가 교차한다. 다시 만날 실마리가 보이자 우이카는 망설임 없이 그 가능성에 손을 뻗는다.',
    },
    keyMoment: {
      'zh-CN': '面对重组的微光，初华眼中重新燃起近乎偏执的渴望。',
      'zh-TW': '面對重組的微光，初華眼中重新燃起近乎偏執的渴望。',
      ja: '再結成の兆しに、再び強く反応する初華の想い。',
      en: 'The faintest prospect of reunion reignites Uika\'s fierce longing.',
      ko: '재결성의 조짐 앞에서 다시금 강렬하게 타오르는 우이카의 갈망.',
    },
  },
  {
    id: 'am-09',
    work: 'avemujica',
    epCode: 'EP.09',
    latinTitle: 'Ne vivam si abis.',
    meaning: {
      'zh-CN': '若你离去，我亦无法独活',
      'zh-TW': '若你離去，我亦無法獨活',
      ja: '君が居なくなると私も生きていけない',
      en: 'May I Not Live If You Leave',
      ko: '네가 떠나면 나도 살 수 없어',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '初华人物塑造的核心转折回。面对重组波折与可能再次失去祥子的恐惧，她那份温柔克制外壳下近乎窒息的依恋与极端情绪终于决堤——只要能留在祥子身边，她愿意背负任何代价。',
      'zh-TW':
        '初華人物塑造的核心轉折回。溫柔外殼下對祥子近乎窒息的依戀與恐懼終於決堤——只要能留在祥子身邊，她願背負任何代價。',
      ja:
        '初華の心の深淵が露わになる重要回。穏やかな微笑みの下に押し込めていた切実すぎる執着と喪失への恐怖がついに溢れ出す。',
      en:
        'A pivotal character turning point exposing the breathtaking intensity of Uika\'s devotion and fear of abandonment beneath her composed exterior.',
      ko:
        '우이카의 내면 심연이 드러나는 핵심 전환점 에피소드. 온화한 미소 뒤에 억눌러 왔던 숨 막힐 듯한 집착과 버림받을지 모른다는 공포가 마침내 터져 나온다.',
    },
    keyMoment: {
      'zh-CN': '拉丁标题「Ne vivam si abis.」直指初华内心最深处的呐喊。',
      'zh-TW': '拉丁標題「Ne vivam si abis.」直指初華內心最深處的吶喊。',
      ja: 'サブタイトルそのものが初華の魂の叫びを象徴する一話。',
      en: 'The Latin title itself voices Uika\'s innermost cry.',
      ko: '라틴어 부제 「Ne vivam si abis.」 자체가 우이카 영혼의 절규를 상징한다.',
    },
  },
  {
    id: 'am-10',
    work: 'avemujica',
    epCode: 'EP.10',
    latinTitle: 'Odi et amo.',
    meaning: {
      'zh-CN': '我恨且我爱（爱恨交织）',
      'zh-TW': '我恨且我愛（愛恨交織）',
      ja: '憎み、そして愛す',
      en: 'I Hate and I Love',
      ko: '미워하고, 그리고 사랑한다',
    },
    uikaFocus: true,
    featuredTrack: 'Imprisoned XII',
    summary: {
      'zh-CN':
        'Ave Mujica 重返舞台奏响《Imprisoned XII》与《Crucifix X》。初华亲笔写下的词句将近乎失控的独占欲、自责与祈求原谅的赤诚爱意毫无保留地倾泻在歌声之中，震撼了舞台上的祥子。',
      'zh-TW':
        'Ave Mujica 重返舞台奏響《Imprisoned XII》與《Crucifix X》，初華將赤誠而沉重的愛意毫無保留傾瀉於歌聲之中。',
      ja:
        '再集結のステージで『Imprisoned XII』『Crucifix X』を演奏する第10話。初華が紡いだ詞と歌声が、愛と痛みの境界を生々しく焼き付ける。',
      en:
        'Ave Mujica returns to the stage with "Imprisoned XII" and "Crucifix X"—Uika pours her unfiltered longing, guilt, and devotion into every note.',
      ko:
        '재집결한 무대에서 『Imprisoned XII』와 『Crucifix X』를 연주하는 10화. 우이카가 직접 써 내려간 가사와 노랫소리가 사랑과 고통의 경계를 선명하게 새겨 넣는다.',
    },
    keyMoment: {
      'zh-CN': '《Imprisoned XII》舞台独唱中令人屏息的赤诚执念。',
      'zh-TW': '《Imprisoned XII》舞台獨唱中令人屏息的赤誠執念。',
      ja: '『Imprisoned XII』に結晶した抑えきれない想い。',
      en: 'The hauntingly raw vocal performance of "Imprisoned XII".',
      ko: '『Imprisoned XII』 무대에서 숨을 멎게 하는 절절한 집착의 열창.',
    },
  },
  {
    id: 'am-11',
    work: 'avemujica',
    epCode: 'EP.11',
    latinTitle: 'Te ustus amem.',
    meaning: {
      'zh-CN': '纵使焚身，我仍爱你',
      'zh-TW': '縱使焚身，我仍愛你',
      ja: '焼き尽くされても、あなたを愛す',
      en: 'Though Burned, May I Love You',
      ko: '불타 재가 되어도, 너를 사랑하리',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '全季最具舞台剧张力的独角戏回。在阁楼与海岛夏夜记忆的交错中，关于「初华」的名字、身世、借来的身份与星空下的秘密被彻底袒露——纵使以谎言为起点，望向那片星空的爱意却无比真实。',
      'zh-TW':
        '全季最具張力的獨角戲回。海島記憶中關於名字、身世、借來的身分與星空下的秘密徹底袒露，成就最震撼的獨白篇章。',
      ja:
        '島の記憶と「初華」という名にまつわる秘密が独白劇のように明かされる衝撃の第11話。嘘を背負いながらも本物の想いを抱き続けた少女の過去が語られる。',
      en:
        'The landmark solo-monologue episode unveiling the truth of the summer island, her name, and the secret she carried just to stand beside Sakiko.',
      ko:
        '섬의 기억과 「우이카」라는 이름에 얽힌 비밀이 1인극 같은 독백으로 밝혀지는 충격의 11화. 거짓을 짊어지면서도 진심 어린 마음을 품고 살아온 소녀의 과거가 낱낱이 드러난다.',
    },
    keyMoment: {
      'zh-CN': '纵使背负着谎言，唯有那片星空下的心意从未虚假。',
      'zh-TW': '縱使背負著謊言，唯有那片星空下的心意從未虛假。',
      ja: '偽りを背負いながらも、あの星空への想いだけは本物だった。',
      en: 'Even carrying a borrowed light, her feelings beneath those stars were utterly real.',
      ko: '거짓을 짊어졌을지언정, 그 밤하늘의 별빛 아래 품었던 마음만은 진짜였다.',
    },
  },
  {
    id: 'am-12',
    work: 'avemujica',
    epCode: 'EP.12',
    latinTitle: 'Fluctuat nec mergitur.',
    meaning: {
      'zh-CN': '颠簸而不沉没',
      'zh-TW': '顛簸而不沉沒',
      ja: '揺らぎながらも、沈まず',
      en: 'Tossed by the Waves, Yet Never Sunk',
      ko: '흔들릴지언정 가라앉지 않으리',
    },
    uikaFocus: true,
    summary: {
      'zh-CN':
        '秘密揭晓后初华回到海岛，做好了失去一切的觉悟。然而知晓全部真相的祥子跨越阻碍追寻而至，向她伸出手宣告「以后的人生也请你交给我」，两人在风浪中真正彼此接纳。',
      'zh-TW':
        '秘密揭曉後初華回到海島，知曉真相的祥子跨越阻礙追尋而至並伸出手，兩人在風浪中真正彼此接納。',
      ja:
        'すべてを明かし島へ戻った初華のもとへ、真実を受け止めた祥子が駆けつける。差し伸べられた手を取り合い、二人は揺らぎながらも沈まない覚悟を分かち合う。',
      en:
        'Returning to the island braced to lose everything, Uika is met by Sakiko—who knows every secret yet still reaches out her hand, binding them through the storm.',
      ko:
        '비밀이 드러난 뒤 모든 것을 잃을 각오로 섬으로 돌아간 우이카 앞에, 진실을 모두 받아들인 사키코가 찾아와 손을 내민다. 두 사람은 거센 파도 속에서도 서로를 온전히 받아들인다.',
    },
    keyMoment: {
      'zh-CN': '在真相大白之后依然紧握的双手，让漂泊的心首次落地。',
      'zh-TW': '在真相大白之後依然緊握的雙手，讓漂泊的心首次落地。',
      ja: '真実を知ったうえで重ねられた手が、二人の未来を繋ぎ止める。',
      en: 'Hands clasped even after every truth is laid bare.',
      ko: '모든 진실이 밝혀진 뒤에도 굳게 맞잡은 두 손.',
    },
  },
  {
    id: 'am-13',
    work: 'avemujica',
    epCode: 'EP.13',
    latinTitle: 'Per aspera ad astra.',
    meaning: {
      'zh-CN': '穿越逆境，抵达群星',
      'zh-TW': '穿越逆境，抵達群星',
      ja: '逆境を越えて星々へ',
      en: 'Through Hardship to the Stars',
      ko: '역경을 넘어 별들에게로',
    },
    uikaFocus: true,
    featuredTrack: '天球(そら)のMúsica',
    summary: {
      'zh-CN':
        '卸下畏惧、直面真实的 Ave Mujica 重登盛大舞台。初华以焕然一新的神情领唱《八芒星ダンス》《颜》与《天球(そら)のMúsica》，将过往的伤痕与星辰记忆悉数化作抵达群星的凯歌。',
      'zh-TW':
        '直面真實的 Ave Mujica 重登盛大舞台，初華領唱《八芒星ダンス》《顏》與《天球のMúsica》，將傷痕化作抵達群星的凱歌。',
      ja:
        '迷いを振り切った五人が再び大舞台へ。初華は『八芒星ダンス』『顔』『天球(そら)のMúsica』を堂々と歌い上げ、逆境の果てにある星々へと到達する。',
      en:
        'Reborn without disguise, Ave Mujica commands the grand finale stage as Uika leads "Hachibousei Dance", "Kao", and "Sora no Música"—reaching the stars through hardship.',
      ko:
        '망설임을 떨쳐낸 Ave Mujica가 성대한 최종 무대에 오른다. 우이카는 『八芒星ダンス』, 『顔』, 『天球(そら)のMúsica』를 열창하며 역경 끝에 별들에 닿는 피날레를 완성한다.',
    },
    keyMoment: {
      'zh-CN': '《天球(そら)のMúsica》响彻剧场，呼应「Per aspera ad astra」的星辰终点。',
      'zh-TW': '《天球のMúsica》響徹劇場，呼應抵達群星的終點。',
      ja: '『天球(そら)のMúsica』で結実する星々への到達。',
      en: 'Singing "Sora no Música" as the culmination of "Per aspera ad astra".',
      ko: '『天球(そら)のMúsica』로 결실을 맺는 「Per aspera ad astra」의 별빛 종착지.',
    },
  },
  {
    id: 'movie-prima-aurora',
    work: 'movie',
    epCode: 'MOVIE 2026',
    latinTitle: 'BanG Dream! Ave Mujica prima aurora',
    meaning: {
      'zh-CN': '破晓前夕（2026.10.16 日本全国剧场公映）',
      'zh-TW': '破曉前夕（2026.10.16 日本全國劇場公映）',
      ja: '夜明け前（2026年10月16日 劇場公開）',
      en: 'Before Dawn (Oct 16, 2026 Theatrical Film)',
      ko: '여명 전 (2026.10.16 일본 전국 극장 개봉)',
    },
    uikaFocus: true,
    featuredTrack: '神の名を',
    summary: {
      'zh-CN':
        '承接 TV 动画结局的完全新作剧场版。Ave Mujica 再出道已过半年有余，季节迎来春天，乐队人气不断攀升、成员各自的活动也步入正轨。祥子提出的下一个舞台是会员制假面舞会（Secret Masquerade）——「接下来为您呈现的，是怀揣秘密的她的故事」。',
      'zh-TW':
        '承接 TV 動畫結局的完全新作劇場版。Ave Mujica 再出道半年後的春天，祥子提出會員制秘密假面舞會（Secret Masquerade）——「接下來為您呈現的，是懷揣秘密的她的故事」。',
      ja:
        'TVアニメ『BanG Dream! Ave Mujica』の続編となる完全新作劇場版。再デビューから半年以上が過ぎた春、祥子が打ち出した次なる舞台は会員制のシークレットマスカレードであった――「これからご覧にいれますのは、秘密を抱えた、彼女の話」。',
      en:
        'Brand-new theatrical sequel set in spring over half a year after Ave Mujica\'s re-debut. As Sakiko unveils an exclusive members-only Secret Masquerade, the curtain rises on "the story of a girl carrying a secret."',
      ko:
        'TV 애니메이션 『BanG Dream! Ave Mujica』의 속편에 해당하는 완전 신작 극장판. 재데뷔로부터 반년 이상이 지난 봄, 사키코가 내건 다음 무대는 회원제 시크릿 마스커레이드였다――「지금부터 보여드릴 이야기는, 비밀을 품은 그녀의 이야기」.',
    },
    keyMoment: {
      'zh-CN': '官方宣传导语：「接下来为您呈现的，是怀揣秘密的她的故事。」（收录插曲《神の名を》等）',
      'zh-TW': '官方宣傳導語：「接下來為您呈現的，是懷揣秘密的她的故事。」',
      ja: '「――これからご覧にいれますのは、秘密を抱えた、彼女の話。」',
      en: '"—What we are about to show you is the story of a girl who holds a secret."',
      ko: '공식 캐치프레이즈: 「――지금부터 보여드릴 이야기는, 비밀을 품은 그녀의 이야기.」 (삽입곡 『神の名を』 등 수록)',
    },
  },
  {
    id: 'tv-mygo-avemujica-2027',
    work: 'movie',
    epCode: 'TV SEQUEL 2027',
    latinTitle: 'BanG Dream! MyGO!!!!! // Ave Mujica',
    meaning: {
      'zh-CN': '续篇 TV 动画（2027 年新章 · Ave Mujica 担当 OP 主题曲）',
      'zh-TW': '續篇 TV 動畫（2027 年新章 · Ave Mujica 擔當 OP 主題曲）',
      ja: '続編TVアニメ（2027年新章・Ave MujicaがOP主題歌を担当）',
      en: 'Sequel TV Anime (2027 Chapter · Opening Theme by Ave Mujica)',
      ko: '속편 TV 애니메이션 (2027년 신장 · Ave Mujica OP 테마 담당)',
    },
    uikaFocus: true,
    featuredTrack: 'Vertigo',
    summary: {
      'zh-CN':
        '《It\'s MyGO!!!!!》与《Ave Mujica》双乐队交汇的全新续篇 TV 动画企划。Ave Mujica 4th Single（2027 年 1 月 27 日发售）已确定收录本作片头曲（OP），延续剧场版《prima aurora》之后的全新物语。',
      'zh-TW':
        '《It\'s MyGO!!!!!》與《Ave Mujica》雙樂團交會的全新續篇 TV 動畫企劃。Ave Mujica 4th Single（2027 年 1 月 27 日發售）已確定收錄本作片頭曲（OP），延續劇場版《prima aurora》之後的全新物語。',
      ja:
        '『It\'s MyGO!!!!!』と『Ave Mujica』が交差する続編TVアニメシリーズ。Ave Mujica 4th Single（2027年1月27日発売）が本作オープニングテーマに決定し、劇場版『prima aurora』の先へと物語が繋がる。',
      en:
        'Upcoming sequel TV anime uniting "It\'s MyGO!!!!!" and "Ave Mujica". Ave Mujica\'s 4th Single (releasing Jan 27, 2027) serves as the series opening theme, continuing the narrative beyond theatrical film "prima aurora".',
      ko:
        '『It\'s MyGO!!!!!』와 『Ave Mujica』 두 밴드가 교차하는 속편 TV 애니메이션. Ave Mujica 4th Single(2027년 1월 27일 발매)이 오프닝 테마로 결정되어 극장판 『prima aurora』 이후의 새로운 이야기를 이어간다.',
    },
    keyMoment: {
      'zh-CN': 'Ave Mujica 4th Single《Vertigo》（BRMM-11139）确认为本作 OP 主题曲，2027/01/27 发售。',
      'zh-TW': 'Ave Mujica 4th Single《Vertigo》（BRMM-11139）確認為本作 OP 主題曲，2027/01/27 發售。',
      ja: 'Ave Mujica 4th Single『Vertigo』（BRMM-11139）がオープニングテーマに決定（2027年1月27日発売）。',
      en: 'Ave Mujica 4th Single "Vertigo" (BRMM-11139) announced as the Opening Theme (Jan 27, 2027).',
      ko: 'Ave Mujica 4th Single 『Vertigo』(BRMM-11139)가 오프닝 테마로 확정 (2027.01.27 발매).',
    },
  },
];

export const UIKA_LORE_MOTIFS: LoreMotifCard[] = [
  {
    id: 'lore-lacus-doloris',
    roman: 'MOTIF I',
    latinTerm: 'LACUS DOLORIS',
    title: {
      'zh-CN': '拉丁代号 Doloris 与月球「悲湖」',
      'zh-TW': '拉丁代號 Doloris 與月球「悲湖」',
      ja: 'ラテン語コードネーム Doloris と月の「悲しみの湖」',
      en: 'Latin Codename "Doloris" & Lunar Lake of Sorrow',
      ko: '라틴어 코드네임 Doloris와 달의 「슬픔의 호수」',
    },
    summary: {
      'zh-CN': 'Ave Mujica 五位成员的舞台代号均取自月球月海/月湖拉丁名；Doloris 对应月球正面的「悲湖（Lacus Doloris）」。',
      'zh-TW': 'Ave Mujica 五位成員的舞台代號皆取自月球月海/月湖拉丁名；Doloris 對應月球正面的「悲湖（Lacus Doloris）」。',
      ja: 'Ave Mujicaの5人のステージ名は月の海・湖のラテン語名に由来し、ドロリスは月の表側にある「悲しみの湖（Lacus Doloris）」に対応する。',
      en: 'Each Ave Mujica member takes her stage name from a lunar mare or lake; Doloris corresponds to Lacus Doloris ("Lake of Sorrow") on the near side of the Moon.',
      ko: 'Ave Mujica 다섯 멤버의 활동명은 모두 달의 바다·호수 라틴어 명칭에서 유래했으며, 돌로리스는 달 앞면의 「슬픔의 호수(Lacus Doloris)」에 대응한다.',
    },
    detail: {
      'zh-CN': '在拉丁语中 dolor 意为「悲伤、痛楚」，属格形式 Doloris 即「悲伤的」。她的舞台宣誓语「我，无惧悲伤（悲しみを恐れるなかれ）」正与乐队开篇人偶剧的咏叹一脉相承，将难以启齿的思念与脆弱直接升华为高亢的摇滚乐章。',
      'zh-TW': '拉丁語 dolor 意為「悲傷、痛楚」，屬格 Doloris 意為「悲傷的」。她的舞台宣誓語「我，無懼悲傷」正呼應人偶劇開篇咏嘆，將脆弱與思念昇華為歌聲。',
      ja: 'ラテン語 dolor（悲しみ・痛み）の属格である Doloris。口上「我、悲しみを恐れるなかれ」は、言葉にできない切なさや脆さをそのまま歌声へと昇華させる姿勢を象徴している。',
      en: 'The genitive of Latin "dolor" (sorrow/pain), her vow "I do not fear sorrow" turns unspoken vulnerability and longing directly into soaring rock vocals.',
      ko: '라틴어 dolor(슬픔·고통)의 소유격인 Doloris. 무대 선언 「나는 슬픔을 두려워하지 않는다」는 말로 다 못할 그리움과 연약함을 곧장 노래로 승화시키는 정체성을 상징한다.',
    },
    relatedTerms: ['Lacus Doloris', '17.1°N 9.0°E', '「我、悲しみを恐れるなかれ。」'],
  },
  {
    id: 'lore-twin-moons',
    roman: 'MOTIF II',
    latinTerm: 'PER ASPERA AD ASTRA',
    title: {
      'zh-CN': '双月、星象馆与海岛夏夜',
      'zh-TW': '雙月、星象館與海島夏夜',
      ja: 'ふたつの月・プラネタリウム・島の夏夜',
      en: 'Twin Moons, Planetarium & Island Starlight',
      ko: '두 개의 달, 플라네타리움과 섬의 여름밤',
    },
    summary: {
      'zh-CN': '仰望星空既是初华最真实的个人爱好，也是串联起海岛童年、天文馆重逢与《ふたつの月》《天球のMúsica》词作的核心意象。',
      'zh-TW': '仰望星空既是初華最真實的個人愛好，也是串聯起海島童年、天文館重逢與多首詞作的核心意象。',
      ja: '星を眺めることは初華の素の趣味であると同時に、島の記憶・プラネタリウムでの出会い・『ふたつの月』『天球のMúsica』を貫く最重要モチーフ。',
      en: 'Stargazing is both Uika\'s genuine pastime and the recurring thread linking her summer island memories, planetarium encounter with Tomori, and lyrics like "Futatsu no Tsuki" and "Sora no Música".',
      ko: '밤하늘을 올려다보는 취미는 우이카의 가장 진실한 일상인 동시에 섬의 추억, 플라네타리움에서의 만남, 그리고 『ふたつの月』·『天球のMúsica』 가사를 관통하는 핵심 모티프다.',
    },
    detail: {
      'zh-CN': '与高松灯在星象馆里的对话「感觉写成歌的话，就能传达出去呢」，点明了她用词句寄托心意的创作底色；而在《Ave Mujica》第 13 话标题「Per aspera ad astra（穿越逆境，抵达群星）」中，星辰意象最终完成闭环。',
      'zh-TW': '與高松燈在星象館的對話「感覺寫成歌就能傳達出去」，點明了她以詞寄情的底色；直至第 13 話「穿越逆境，抵達群星」完成意象閉環。',
      ja: '燈との会話「詩って伝わる気がするよね」に表れる言葉への信頼は、やがて第13話『Per aspera ad astra（逆境を越えて星々へ）』で壮大な結実を迎える。',
      en: 'Her planetarium remark to Tomori—"poems feel like they can reach people"—reveals her faith in lyricism, culminating in Episode 13\'s "Per aspera ad astra".',
      ko: '토모리에게 건넨 「노래라면 전해질 것 같아」라는 말에 담긴 언어에 대한 믿음은 최종화 『Per aspera ad astra(역경을 넘어 별들에게로)』에서 웅장한 결실을 맺는다.',
    },
    relatedTerms: ['プラネタリウム', 'ふたつの月', '天球(そら)のMúsica'],
  },
  {
    id: 'lore-masquerade',
    roman: 'MOTIF III',
    latinTerm: 'SUB ROSA · PERSONA',
    title: {
      'zh-CN': '蕾丝假面、名字与舞台叙事',
      'zh-TW': '蕾絲假面、名字與舞台敘事',
      ja: 'レースの仮面・名前・仮面劇の二重構造',
      en: 'The Lace Mask, Borrowed Name & Theatrical Persona',
      ko: '레이스 가면, 이름, 그리고 가면극의 이중 구조',
    },
    summary: {
      'zh-CN': '「假面」既是 Ave Mujica 初期匿名演出的商业包装，也是第 11 话揭晓身世秘密后最具宿命感的双关隐喻。',
      'zh-TW': '「假面」既是 Ave Mujica 初期匿名演出的商業包裝，也是第 11 話揭曉身世秘密後最具宿命感的雙關隱喻。',
      ja: '「仮面」は当初の匿名バンド演出にとどまらず、第11話で明かされる名前と秘密の物語を照らし出す二重のメタファーとなっている。',
      en: 'More than an early anonymous-band gimmick, the "mask" becomes a resonant metaphor once Episode 11 unveils the secret behind her name and past.',
      ko: '「가면」은 초기 익명 밴드 콘셉트를 넘어, 11화에서 밝혀지는 이름과 과거의 비밀을 비추는 중의적 메타포로 기능한다.',
    },
    detail: {
      'zh-CN': '平日以 sumimi 成员「三角初华」面对聚光灯，夜晚化作 Ave Mujica 主唱「Doloris」执起七弦吉他。两套截然不同的舞台语言背后，藏着同一份执着而柔软的内心。',
      'zh-TW': '平日以 sumimi 成員面對聚光燈，夜晚化作 Doloris 執起七弦吉他。兩套截然不同的舞台語言背後，藏著同一份執著而柔軟的內心。',
      ja: '昼はsumimiのアイドルとして爽やかな笑顔を届け、夜はドロリスとして7弦ギターを鳴らす。対照的な表現の奥に、一途で繊細な素顔が息づいている。',
      en: 'Delivering bright pop harmonies by day in sumimi and wielding a 7-string guitar by night as Doloris—two contrasting stage idioms anchored by one fiercely devoted heart.',
      ko: '낮에는 sumimi의 아이돌로 밝은 미소를 전하고, 밤에는 돌로리스로 7현 기타를 연주한다. 대조적인 두 무대 언어 너머에는 한결같고 섬세한 본심이 자리하고 있다.',
    },
    relatedTerms: ['Sub rosa', 'Te ustus amem', '7-String Vocalist'],
  },
];

export const SUMIMI_DOSSIER: SumimiDossier = {
  unitName: 'sumimi',
  partner: {
    'zh-CN': '纯田真奈（CV. 反田叶月） × 三角初华（CV. 佐佐木李子）',
    'zh-TW': '純田真奈（CV. 反田葉月） × 三角初華（CV. 佐佐木李子）',
    ja: '純田まな（CV. 反田葉月） × 三角初華（CV. 佐々木李子）',
    en: 'Mana Sumita (CV. Hazuki Tanda) × Uika Misumi (CV. Rico Sasaki)',
    ko: '스미타 마나 (CV. 탄다 하즈키) × 미스미 우이카 (CV. 사사키 리코)',
  },
  agency: {
    'zh-CN': '主流演艺事务所旗下 · 当红新生代女子双人偶像组合',
    'zh-TW': '主流演藝事務所旗下 · 當紅新生代女子雙人偶像組合',
    ja: '大手芸能事務所所属・注目を集める2人組アイドルユニット',
    en: 'Major Talent Agency · Rising Pop Idol Duo',
    ko: '대형 연예기획사 소속 · 주목받는 2인조 아이돌 유닛',
  },
  positioning: {
    'zh-CN': '初华负责吉他演奏与主唱和声，以清新明快的流行曲风活跃于电视综艺、杂志拍摄与商业活动。',
    'zh-TW': '初華負責吉他演奏與主唱和聲，以清新明快的流行曲風活躍於電視綜藝、雜誌拍攝與商業活動。',
    ja: '初華はギター＆ボーカルを担当。爽やかなポップサウンドでテレビ・雑誌・イベントへと幅広く活躍する。',
    en: 'Uika handles guitar and vocals, bringing crisp, upbeat pop melodies to TV broadcasts, magazine shoots, and promotional stages.',
    ko: '우이카가 기타와 보컬을 맡아 청량한 팝 사운드로 TV·잡지·이벤트 등 다방면에서 활약한다.',
  },
  summary: {
    'zh-CN':
      '在加入 Ave Mujica 之前，三角初华便已作为双人偶像组合「sumimi」成员在主流演艺圈崭露头角。与开朗直率的搭档纯田真奈默契配合，让她在聚光灯下练就了极高的职业素养与舞台掌控力；即便在 Ave Mujica 剧烈动荡期间，sumimi 的日常工作仍是维系她与外界连结的重要支点。',
    'zh-TW':
      '在加入 Ave Mujica 之前，三角初華便已作為雙人偶像組合「sumimi」成員在演藝圈嶄露頭角。與搭檔純田真奈默契配合，造就了她極高的職業素養與舞台掌控力。',
    ja:
      'Ave Mujica加入以前から、三角初華は2人組ユニット「sumimi」としてメジャーシーンで活動していた。天真爛漫な相棒・純田まなとの掛け合いで培ったプロ意識と表現力は、Ave Mujicaの激動期にも彼女を支える日常の軸となっている。',
    en:
      'Before joining Ave Mujica, Uika had already risen in mainstream entertainment as half of the idol duo "sumimi." Performing alongside bright, outgoing partner Mana Sumita honed her professionalism and stage poise—providing a steady anchor even amid Ave Mujica\'s storms.',
    ko:
      'Ave Mujica에 합류하기 전부터 미스미 우이카는 2인조 아이돌 유닛 「sumimi」로 메이저 무대에서 활약해 왔다. 밝고 솔직한 파트너 스미타 마나와의 호흡으로 다진 프로 의식과 무대 장악력은 Ave Mujica의 격동기에도 일상을 지탱하는 축이 된다.',
  },
  highlights: [
    {
      label: { 'zh-CN': '组合定位', 'zh-TW': '組合定位', ja: 'ユニット構成', en: 'Unit Format', ko: '유닛 구성' },
      value: {
        'zh-CN': '双人流行偶像组合（吉他主唱 × 唱跳搭档）',
        'zh-TW': '雙人流行偶像組合（吉他主唱 × 唱跳搭檔）',
        ja: '2人組ポップアイドルユニット（Gt.&Vo. × パフォーマー）',
        en: '2-Member Pop Idol Duo (Gt. & Vo. × Vocal/Performer)',
        ko: '2인조 팝 아이돌 유닛 (Gt.&Vo. × 보컬·퍼포머)',
      },
    },
    {
      label: { 'zh-CN': '乐队并行', 'zh-TW': '樂團並行', ja: '兼任活動', en: 'Parallel Activity', ko: '병행 활동' },
      value: {
        'zh-CN': '同时兼顾 sumimi 演艺通告与 Ave Mujica 乐队巡演',
        'zh-TW': '同時兼顧 sumimi 演藝通告與 Ave Mujica 樂團巡演',
        ja: 'sumimiのタレント活動とAve Mujicaのライブ活動を両立',
        en: 'Balances mainstream sumimi media schedules with Ave Mujica live tours',
        ko: 'sumimi 방송·연예 스케줄과 Ave Mujica 라이브 투어를 병행',
      },
    },
    {
      label: { 'zh-CN': '代表特征', 'zh-TW': '代表特徵', ja: '象徴的モチーフ', en: 'Signature Contrast', ko: '상징적 대조' },
      value: {
        'zh-CN': '晴朗流行吉他旋律，与 Doloris 的暗黑交响金属形成鲜明对照',
        'zh-TW': '晴朗流行吉他旋律，與 Doloris 的暗黑交響金屬形成鮮明對照',
        ja: '透明感あるポップギターが、ドロリスのゴシックメタルと鮮やかに対比を成す',
        en: 'Bright pop-guitar clarity contrasting sharply with Doloris\'s dark symphonic metal',
        ko: '청량한 팝 기타 선율이 돌로리스의 다크 심포닉 메탈과 선명한 대비를 이룬다',
      },
    },
  ],
  tracks: [
    {
      title: 'Here, the world!',
      note: {
        'zh-CN': 'sumimi 代表出道曲，收录于《It\'s MyGO!!!!!》BD 特典 CD',
        'zh-TW': 'sumimi 代表出道曲，收錄於《It\'s MyGO!!!!!》BD 特典 CD',
        ja: 'sumimiの代表曲。『It\'s MyGO!!!!!』BD特典CD収録',
        en: 'Signature sumimi debut song featured on the "It\'s MyGO!!!!!" BD bonus CD',
        ko: 'sumimi 대표 데뷔곡, 『It\'s MyGO!!!!!』 BD 특전 CD 수록',
      },
      discId: 'sumimi-bd-bonus',
    },
    {
      title: 'Sweet Escape',
      note: {
        'zh-CN': 'TV 动画《Ave Mujica》剧中登场的 sumimi 新曲',
        'zh-TW': 'TV 動畫《Ave Mujica》劇中登場的 sumimi 新曲',
        ja: 'TVアニメ『Ave Mujica』劇中を彩るsumimi楽曲',
        en: 'Upbeat sumimi track featured in the "Ave Mujica" TV anime series',
        ko: 'TV 애니메이션 『Ave Mujica』 극중에 등장하는 sumimi 곡',
      },
      discId: 'sumimi-bd-bonus',
    },
  ],
};

export const DISCOGRAPHY_RELEASES: DiscographyRecord[] = [
  {
    id: 'disc-exitus-taipei-bd',
    unit: 'Ave Mujica',
    kind: 'Blu-ray',
    releaseDate: '2027/03/10',
    catalogNo: 'BRMM-11142',
    title: 'Ave Mujica LIVE TOUR 2026「Exitus」台北追加公演 Blu-ray',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/AveMujicaLIVETOUR2026_Exitus_Blu-ray_BRMM-11142.jpg',
    officialUrl: 'https://bushiroad-store.com/products/2000336467421',
    tracks: ['DAY1 全編（Mas?uerade Rhapsody Re?uest / Sophie / Crucifix X 等）', 'DAY2 全編（2026.08.08–09 台北・林口體育館）'],
    note: {
      'zh-CN': 'Ave Mujica 首次海外单独公演映像化！完整收录 2026 年 8 月 8–9 日于台北林口体育馆举行的「Exitus」台北追加公演 2DAYS 全篇。',
      'zh-TW': 'Ave Mujica 首次海外單獨公演映像化！完整收錄 2026 年 8 月 8–9 日於台北國立體育大學綜合體育館（林口體育館）舉行的「Exitus」台北追加公演 2DAYS 全篇。',
      ja: 'Ave Mujica初の海外単独公演を映像化。2026年8月8日・9日に台北・林口體育館で開催された「Exitus」台北追加公演2DAYS全編を収録。',
      en: 'Ave Mujica\'s first overseas solo concert on Blu-ray, capturing both nights of LIVE TOUR 2026 "Exitus" Taipei Additional Performance (Aug 8–9, 2026 at NTSU Arena).',
      ko: 'Ave Mujica 첫 해외 단독 공연 영상화! 2026년 8월 8~9일 타이베이 린커우 체육관에서 열린 「Exitus」 타이베이 추가 공연 2DAYS 전편 수록.',
    },
  },
  {
    id: 'disc-4th-single',
    unit: 'Ave Mujica',
    kind: 'Single',
    releaseDate: '2027/01/27',
    catalogNo: 'BRMM-11139',
    title: 'Ave Mujica 4th Single「Vertigo」',
    coverUrl: 'https://cdn.shopify.com/s/files/1/0557/9761/2751/files/Ave-Mujica-4th-Single_Vertigo_BRMM-11139.jpg',
    officialUrl: 'https://bushiroad-store.com/products/2000333008511',
    tracks: ['Vertigo（TVアニメ「BanG Dream! MyGO!!!!! // Ave Mujica」OP）', 'Vertigo -instrumental-'],
    note: {
      'zh-CN': '续篇 TV 动画《BanG Dream! MyGO!!!!! // Ave Mujica》OP 主题曲《Vertigo》，以陌生而令人眩晕的诡谲旋律展现 Ave Mujica 独有的翻弄美学；初回封入发售纪念 LIVE「Anima Incorrupta」抽选券。',
      'zh-TW': '續篇 TV 動畫《BanG Dream! MyGO!!!!! // Ave Mujica》OP 主題曲《Vertigo》，以陌生而令人眩暈的詭譎旋律展現 Ave Mujica 獨有的翻弄美學；初回封入發售紀念 LIVE「Anima Incorrupta」抽選券。',
      ja: 'TVアニメ「BanG Dream! MyGO!!!!! // Ave Mujica」オープニングテーマ『Vertigo』。聞き馴染みのない不思議なメロディで衝撃と困惑を与える1曲。初回生産分にはリリース記念ライブ「Anima Incorrupta」抽選申込券を封入。',
      en: 'Opening theme single "Vertigo" for sequel TV anime "BanG Dream! MyGO!!!!! // Ave Mujica", crafted around an uncanny, disorienting melody. First press includes lottery code for Release Live "Anima Incorrupta".',
      ko: 'TV 애니메이션 『BanG Dream! MyGO!!!!! // Ave Mujica』 오프닝 테마 『Vertigo』. 낯설고 기묘한 멜로디로 충격과 현기증을 안기는 한 곡. 초회 생산분에 발매 기념 라이브 「Anima Incorrupta」 추첨 응모권 봉입.',
    },
  },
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
      ko: '2026년 10월 16일 개봉한 완전 신작 극장판 『prima aurora』 본편과 극반 사운드트랙 CD(전 13곡) 및 5개 국어 자막이 수록된 공식 Blu-ray.',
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
      ko: '2026년 극장판 『BanG Dream! Ave Mujica prima aurora』 삽입곡을 수록한 4곡 구성 미니 앨범. 5,000장 한정 특장반 Blu-ray에는 TOUR 2026 「Exitus」 -FINAL- 공연 영상이 수록되었다.',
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
      ko: '완전 신곡 「The Whole Blue World」를 비롯해 「KiLLKiSS」, 「Symbol I : △」 등 대표곡 총 15곡을 엄선 수록한 베스트 앨범.',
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
      ko: 'TV 애니메이션 완결 이후 새로운 장을 열어젖힌 더블 A사이드 3rd 싱글. 연말 6th LIVE 「Ulterius Procedere」와 맞물려 큰 화제를 모았다.',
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
      ko: '미스미 우이카와 스미타 마나의 2인조 아이돌 유닛 「sumimi」의 두 곡을 수록한 TV 애니메이션 Blu-ray 상·하권 동시 구매 특전 CD. 우이카의 맑고 상큼한 팝 보컬을 만날 수 있다.',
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
      ko: 'TV 애니메이션 『BanG Dream! Ave Mujica』의 OP/ED 및 삽입곡을 완전 수록한 첫 정규 앨범 (2026년 5월 완전 생산 한정 아날로그 LP 발매).',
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
      ko: 'TV 애니메이션 『BanG Dream! Ave Mujica』 오프닝 테마 「KiLLKiSS」와 엔딩 테마 「Georgette Me, Georgette You」를 수록한 2nd 싱글.',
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
      ko: '불·바람·물·땅의 4원소와 제5원소 「Ether」 5부작으로 구성된 콘셉트 미니 앨범. 격렬한 메탈부터 서정적인 발라드까지 돌로리스의 폭넓은 음역대를 보여준다.',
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
      ko: 'Ave Mujica의 첫 번째 정식 싱글. 생산 한정반에는 요코스카 예술극장 1st LIVE 「Perdere Omnia」 공연 Blu-ray가 수록되었다.',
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
      ko: '「주사위는 던져졌다」라는 뜻의 데뷔 미니 앨범. 한정반 Blu-ray에는 0th LIVE 「Primo die in scaena」 공연 영상이 수록되었다.',
    },
  },
];

export const LYRIC_MOTIFS: LyricMotif[] = [
  {
    id: 'motif-star',
    symbol: '✦',
    title: { 'zh-CN': '星辰、天球与遥远之光', 'zh-TW': '星辰、天球與遙遠之光', ja: '星々・天球と遠い光', en: 'Stars, Celestial Sphere & Distant Light', ko: '별빛, 천구와 아득한 빛' },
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
      ko:
        '어린 시절 여름밤의 은하수와 플라네타리움에서 이어지는 우이카의 핵심 모티프. 사키코를 향한 동경의 투영이자, 어둠을 뚫고 다다르는 『天球(そら)のMúsica』 속 희망의 이정표다.',
    },
    representativeTracks: ['天球(そら)のMúsica', 'Ether', '八芒星ダンス'],
  },
  {
    id: 'motif-moon',
    symbol: '☾',
    title: { 'zh-CN': '双月、倒影与幽暗森林', 'zh-TW': '雙月、倒影與幽暗森林', ja: 'ふたつの月・水面の影と深い森', en: 'Twin Moons, Reflections & Deep Forest', ko: '두 개의 달, 수면의 그림자와 깊은 숲' },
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
      ko:
        '스스로 빛나지 못하고 태양의 빛을 빌려 비추는 「달」은 우이카의 숨겨진 자기 인식과 겹쳐지며, 『ふたつの月』을 비롯한 환상적인 가사 세계를 빚어낸다.',
    },
    representativeTracks: ['ふたつの月  ~Deep Into The Forest~', '碧い瞳の中に', 'Symbol III : ▽'],
  },
  {
    id: 'motif-mask',
    symbol: '◈',
    title: { 'zh-CN': '假面、人偶与素颜之痛', 'zh-TW': '假面、人偶與素顏之痛', ja: '仮面・人形と素顔の痛み', en: 'Masquerade, Dolls & Unmasked Pain', ko: '가면, 인형과 민낯의 아픔' },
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
      ko:
        '낮의 아이돌 미소와 밤의 레이스 가면. 가면이 벗겨진 『顔』과 마스커레이드의 모티프는 연기하는 나와 진짜 나 사이의 경계를 날카롭게 되묻는다.',
    },
    representativeTracks: ['Ave Mujica', 'Mas?uerade Rhapsody Re?uest', '顔', '黒のバースデイ'],
  },
  {
    id: 'motif-cage',
    symbol: '❖',
    title: { 'zh-CN': '囚笼、十字架与孤注一掷的爱', 'zh-TW': '囚籠、十字架與孤注一擲的愛', ja: '檻・十字架と狂おしい献身', en: 'Cages, Crosses & All-Consuming Devotion', ko: '새장, 십자가와 모든 것을 건 헌신' },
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
      ko:
        '스스로 갇히기를 바라는 『Imprisoned XII』와 죄를 짊어지는 『Crucifix X』 등, 아픔마저 기꺼이 감내하는 일편단심의 헌신이 응축된 가사들.',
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
      ko:
        '돌로리스(미스미 우이카 / CV. 사사키 리코) 본인이 실제 무대에서 사용하는 동일 사양의 7현 플래그십 일렉 기타. 앨더(Alder) 바디와 24프렛 메이플(Maple) 넥·지판, 미국산 MONSTERTONE-J-7st & SUPER ROCK-J-7st 픽업을 탑재했다.',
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
      ko: '12프렛 「Ave Mujica」 커스텀 인레이 · 축광 Luminlay 사이드 포지션 마크',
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
      ko:
        '돌로리스의 무대용 7현 기타의 블랙&골드 고딕 비주얼과 묵직한 사운드를 충실히 재현한 공식 컬래버레이션 모델. 골드 픽가드, 12프렛 「Ave Mujica」 인레이, Twin Blade 7현 픽업을 장착했다.',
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
      ko: '다이렉트 스위치 & 코일 탭 지원 · 공식 긱백 포함',
    },
    officialUrl: 'https://schecter.co.jp/collaboration/4432/?products=bc-avemujica%2Fdoloris',
  },
];

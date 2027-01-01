"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { categories, cities } from "./data";
import type { Venue } from "./types";

export type Lang = "en" | "ja" | "zh" | "zh-TW" | "hi" | "vi";

export const LANGUAGES: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "hi", label: "हिन्दी" },
  { code: "vi", label: "Tiếng Việt" },
];

const en = {
  logo: "Japan Venue Guide",
  logoSub: "Adult venue info for foreigners",
  navCities: "Cities",
  navCategories: "Categories",
  navVenues: "Venues",
  navGuide: "First-time guide",
  navReport: "Report / correction",
  language: "Language",
  footer1:
    "18+ only. Listings are based on official sources; no venue is endorsed.",
  footer2:
    "Always confirm foreigner acceptance, total price and ID requirements with the venue's official source before visiting.",
  ageEyebrow: "18+ only",
  ageTitle: "Are you 18 or older?",
  ageBody:
    "This site contains information about adult entertainment venues in Japan. You must be at least 18 years old to enter.",
  ageEnter: "I am 18 or older — Enter",
  ageExit: "I am under 18 — Exit",
  heroEyebrow: "For foreign men visiting or living in Japan · 18+",
  heroTitle: "Which adult venues in Japan actually accept foreign customers?",
  heroLead:
    "Search by city and venue type, and check foreigner acceptance, English support, ID requirements and total-price guidance — each listing shows how it was verified, when it was last checked, and the source.",
  heroNoticeSample:
    "Prototype notice: listings below are sample data for design review (local sample data — Supabase not connected yet). No real shop is listed yet.",
  heroNoticeSupabase:
    "Listings are based on official venue websites, checked on the date shown. 'Unverified' means foreigner acceptance is not confirmed — always check the official source before visiting.",
  heroSearch: "Search venues",
  heroGuide: "Read the first-time guide",
  venuesHeading: "Venues",
  search: "Search",
  searchPlaceholder: "Area, city, type…",
  city: "City",
  allCities: "All cities",
  category: "Category",
  allCategories: "All categories",
  foreignerAcceptance: "Foreigner acceptance",
  anyStatus: "Any status",
  englishSupport: "English support",
  any: "Any",
  listingsShown: (n: number) =>
    `${n} listing(s) shown. Sample listings are marked and are not real venues.`,
  sample: "Sample",
  sampleListing: "Sample listing",
  verified: "✓ Verified",
  officialSite: "Official site states",
  portalDeclared: "Listed for foreigners",
  portalDeclaredDesc: "Listed on a foreigner-facing portal (e.g. YOASOBI HEAVEN) as accepting foreign customers. Not confirmed on the official site.",
  unverified: "Unverified",
  englishFull: "English: Full",
  englishBasic: "English: Basic",
  englishNone: "English: None",
  englishUnknown: "English: Unknown",
  englishLevelFull: "Full",
  englishLevelBasic: "Basic",
  englishLevelNone: "None",
  englishLevelUnknown: "Unknown",
  acceptanceAccepted: "Accepted",
  acceptanceNotAccepted: "Not accepted",
  acceptanceUnknown: "Unknown",
  idRequired: "ID required",
  reservation: "Reservation",
  lastChecked: "Last checked",
  source: "Source",
  notYetChecked: "Not yet checked",
  viewDetails: "View details →",
  noResults:
    "No listings match these filters yet. Verified listings will appear here once shops are checked against official sources.",
  verificationHeading: "How verification works",
  verifiedDesc:
    "Foreigner acceptance confirmed directly with the venue or an authoritative source, with the check date recorded.",
  officialSiteDesc:
    "The venue's official website states its policy for foreign customers. Not yet confirmed directly.",
  unverifiedDesc:
    "Policy unknown. Do not assume foreign customers are accepted — check the official source first.",
  citiesHeading: "Cities",
  citiesNote:
    "Nationwide coverage is planned, starting with major cities and Okayama.",
  categoriesHeading: "Categories",
  storeBased: "Store-based",
  dispatch: "Dispatch",
  guideEyebrow: "First-time guide",
  guideTitle: "Using adult venues in Japan for the first time",
  guideSections: [
    {
      title: "1. Before you go",
      ordered: false,
      items: [
        "You must be **18 or older**. Bring photo ID — a passport is the safest option for visitors.",
        "Check whether the venue accepts foreign customers. Policies differ by shop and can change; this site marks how each policy was verified and when.",
        "Confirm the **total** price in advance, including course fee, options, nomination fees, hotel fees (dispatch types) and taxes.",
      ],
    },
    {
      title: "2. Booking flow",
      ordered: true,
      items: [
        "Choose a city and category, then check the verification badge and last-checked date.",
        "Reserve through the venue's official channel (phone, official website or official messaging account).",
        "State clearly that you are a foreign customer and ask about ID, English support and the total price.",
        "Arrive on time. If you must cancel, contact the venue as early as possible — cancellation fees may apply.",
      ],
    },
    {
      title: "3. Rules and etiquette",
      ordered: false,
      items: [
        "Follow staff instructions and the venue's rules. Services differ by category and shop; nothing beyond the agreed course is guaranteed.",
        "Consent and boundaries matter: agree on what is included beforehand, and stop if either side is uncomfortable.",
        "Do not take photos or recordings. Respect privacy — yours and theirs.",
        "Being drunk or aggressive can get you refused or removed.",
      ],
    },
    {
      title: "4. Avoiding scams and touts",
      ordered: false,
      items: [
        "Ignore street touts (客引き) who promise cheap prices or foreigner-friendly shops — rip-offs are common.",
        "Be wary of prices that change after you enter, or bills presented only at the end.",
        "Use official websites and listed phone numbers, not links sent by strangers.",
        "If something goes wrong, leave calmly and, if necessary, contact the police (110) or a consumer hotline.",
      ],
    },
  ],
  guideNotice:
    "This guide is general information for adults, not legal advice. Venue policies and local rules vary — always confirm with the official source.",
  backToVenues: "← Back to venues",
  sampleNotice:
    "This is a sample listing for design review. It is not a real venue and does not claim that any real shop accepts foreign customers.",
  detailCityArea: "City / area",
  detailCategory: "Category",
  detailAcceptance: "Foreigner acceptance",
  detailId: "ID requirements",
  detailPrice: "Price range",
  detailReservation: "Reservation",
  detailPayment: "Payment",
  detailStation: "Nearest station",
  detailHours: "Hours",
  detailLastVerified: "Last verified",
  detailSource: "Verification source",
  toBeConfirmed: "To be confirmed",
  officialWebsite: "Official website",
  officialWebsitePending: "Official website: to be added after verification.",
  correctionNote:
    "Found outdated information? A correction-report form is planned for the public launch.",
  sampleVenue: "Sample Venue",
  sampleWord: "sample",
  areaWord: "area",
  centralWord: "Central",
  stationAreaWord: "Station area",
  sampleStation: "Sample station",
  sampleNotes: "Sample listing for design review only. Not a real venue.",
};

export type Dict = typeof en;

const ja: Dict = {
  logo: "Japan Venue Guide",
  logoSub: "外国人向け風俗情報",
  navCities: "都市",
  navCategories: "業種",
  navVenues: "店舗を探す",
  navGuide: "初めての方へ",
  navReport: "修正・報告",
  language: "言語",
  footer1: "18歳以上限定。掲載情報は公式情報をもとにしています。特定の店舗を推薦するものではありません。",
  footer2: "来店前に、外国人受け入れ・総額料金・身分証の要否を必ず店舗の公式情報で確認してください。",
  ageEyebrow: "18歳以上限定",
  ageTitle: "18歳以上ですか？",
  ageBody: "このサイトは日本の成人向け風俗店に関する情報サイトです。入場には18歳以上であることが必要です。",
  ageEnter: "18歳以上です — 入る",
  ageExit: "18歳未満です — 退出する",
  heroEyebrow: "日本在住・訪日外国人男性向け · 18歳以上",
  heroTitle: "日本の風俗店のうち、実際に外国人客を受け入れているのはどこ？",
  heroLead:
    "都市と業種で検索し、外国人受け入れ、英語対応、身分証の要否、総額料金の目安を確認できます。各掲載には確認方法・最終確認日・情報源を表示します。",
  heroNoticeSample:
    "試作版のお知らせ：以下の掲載はデザイン確認用のサンプルデータです（ローカルのサンプルデータ — Supabase未接続）。実店舗はまだ掲載されていません。",
  heroNoticeSupabase:
    "掲載情報は各店舗の公式サイトをもとに、表示の確認日に調べたものです。「未確認」は外国人受け入れが確認できていないという意味です。来店前に必ず公式情報を確認してください。",
  heroSearch: "店舗を探す",
  heroGuide: "初めての方へガイドを読む",
  venuesHeading: "店舗を探す",
  search: "検索",
  searchPlaceholder: "エリア・都市・業種…",
  city: "都市",
  allCities: "すべての都市",
  category: "業種",
  allCategories: "すべての業種",
  foreignerAcceptance: "外国人受け入れ",
  anyStatus: "すべてのステータス",
  englishSupport: "英語対応",
  any: "すべて",
  listingsShown: (n) => `${n}件を表示中。サンプル掲載には印があり、実店舗ではありません。`,
  sample: "サンプル",
  sampleListing: "サンプル掲載",
  verified: "✓ 確認済み",
  officialSite: "公式サイトに記載",
  portalDeclared: "外国人向け掲載",
  portalDeclaredDesc: "YOASOBI HEAVENなど外国人向けポータルに、外国人客を受け入れる店として掲載されています。公式サイトでの確認はまだです。",
  unverified: "未確認",
  englishFull: "英語：十分に対応",
  englishBasic: "英語：簡単に対応",
  englishNone: "英語：対応なし",
  englishUnknown: "英語：不明",
  englishLevelFull: "十分に対応",
  englishLevelBasic: "簡単に対応",
  englishLevelNone: "対応なし",
  englishLevelUnknown: "不明",
  acceptanceAccepted: "受け入れ可",
  acceptanceNotAccepted: "受け入れ不可",
  acceptanceUnknown: "不明",
  idRequired: "身分証",
  reservation: "予約",
  lastChecked: "最終確認",
  source: "情報源",
  notYetChecked: "未確認",
  viewDetails: "詳細を見る →",
  noResults:
    "この条件に合う掲載はまだありません。公式情報で確認できた店舗から順に掲載します。",
  verificationHeading: "確認方法について",
  verifiedDesc: "店舗または信頼できる情報源に直接確認し、確認日を記録しています。",
  officialSiteDesc: "店舗の公式サイトに外国人客への方針が記載されています。直接確認はまだです。",
  unverifiedDesc: "方針は不明です。外国人客を受け入れると思い込まず、まず公式情報を確認してください。",
  citiesHeading: "都市",
  citiesNote: "主要都市と岡山から始め、全国対応を予定しています。",
  categoriesHeading: "業種",
  storeBased: "店舗型",
  dispatch: "派遣型",
  guideEyebrow: "初めての方へ",
  guideTitle: "日本の風俗店を初めて利用するとき",
  guideSections: [
    {
      title: "1. 行く前に",
      ordered: false,
      items: [
        "**18歳以上**であることが必要です。写真付き身分証を持参してください。訪日客はパスポートが最も確実です。",
        "その店が外国人客を受け入れているか確認してください。方針は店ごとに異なり、変わることもあります。このサイトでは確認方法と確認日を表示します。",
        "コース料金、オプション、指名料、ホテル代（派遣型）、税金を含めた**総額**を事前に確認してください。",
      ],
    },
    {
      title: "2. 予約の流れ",
      ordered: true,
      items: [
        "都市と業種を選び、確認バッジと最終確認日をチェックします。",
        "店舗の公式窓口（電話、公式サイト、公式メッセージアカウント）から予約します。",
        "外国人客であることをはっきり伝え、身分証、英語対応、総額料金を聞いてください。",
        "時間通りに到着してください。キャンセルが必要な場合はできるだけ早く連絡を。キャンセル料がかかる場合があります。",
      ],
    },
    {
      title: "3. ルールとマナー",
      ordered: false,
      items: [
        "スタッフの指示と店のルールに従ってください。サービス内容は業種・店舗で異なり、合意したコース以外は保証されません。",
        "同意と境界が大切です。含まれる内容を事前に合意し、どちらかが不快に感じたら止めてください。",
        "写真撮影や録音は禁止です。自分と相手のプライバシーを尊重してください。",
        "泥酔や攻撃的な態度は、入店拒否や退店の理由になります。",
      ],
    },
    {
      title: "4. 詐欺と客引きを避ける",
      ordered: false,
      items: [
        "安い料金や外国人に優しい店をうたう街の客引きは無視してください。ぼったくりがよくあります。",
        "入店後に料金が変わる、最後にだけ請求書が出る、といった店には注意してください。",
        "知らない人から送られたリンクではなく、公式サイトと掲載された電話番号を使ってください。",
        "何か起きたら落ち着いて店を出て、必要なら警察（110）や消費者ホットラインに連絡してください。",
      ],
    },
  ],
  guideNotice:
    "このガイドは成人向けの一般情報で、法律相談ではありません。店舗の方針や地域のルールは異なるため、必ず公式情報で確認してください。",
  backToVenues: "← 店舗一覧へ戻る",
  sampleNotice:
    "これはデザイン確認用のサンプル掲載です。実店舗ではなく、実在の店が外国人客を受け入れると主張するものではありません。",
  detailCityArea: "都市 / エリア",
  detailCategory: "業種",
  detailAcceptance: "外国人受け入れ",
  detailId: "身分証",
  detailPrice: "料金目安",
  detailReservation: "予約方法",
  detailPayment: "支払い方法",
  detailStation: "最寄り駅",
  detailHours: "営業時間",
  detailLastVerified: "最終確認日",
  detailSource: "確認情報源",
  toBeConfirmed: "要確認",
  officialWebsite: "公式サイト",
  officialWebsitePending: "公式サイト：確認後に追加予定です。",
  correctionNote: "古い情報を見つけましたか？修正報告フォームは正式公開時に用意する予定です。",
  sampleVenue: "サンプル店舗",
  sampleWord: "サンプル",
  areaWord: "エリア",
  centralWord: "中心部",
  stationAreaWord: "駅エリア",
  sampleStation: "サンプル駅",
  sampleNotes: "デザイン確認用のサンプル掲載です。実店舗ではありません。",
};

const zh: Dict = {
  logo: "Japan Venue Guide",
  logoSub: "面向外国人的日本成人娱乐信息",
  navCities: "城市",
  navCategories: "业种",
  navVenues: "查找店铺",
  navGuide: "新手指南",
  navReport: "报告/更正",
  language: "语言",
  footer1: "仅限18岁以上。信息基于官方来源；本站不推荐任何特定店铺。",
  footer2: "前往之前，请务必通过店铺官方信息确认是否接待外国客人、总价以及身份证件要求。",
  ageEyebrow: "仅限18岁以上",
  ageTitle: "您已满18岁吗？",
  ageBody: "本站包含日本成人娱乐场所的信息。进入本站须年满18岁。",
  ageEnter: "我已满18岁 — 进入",
  ageExit: "我未满18岁 — 退出",
  heroEyebrow: "面向在日及访日外国男性 · 18岁以上",
  heroTitle: "日本的成人娱乐场所中，哪些真的接待外国客人？",
  heroLead:
    "按城市和业种搜索，确认是否接待外国人、英语支持、身份证件要求和总价参考——每条信息都标注确认方式、最后确认日期和信息来源。",
  heroNoticeSample:
    "试作版说明：以下为设计确认用的示例数据（本地示例数据 — 尚未连接Supabase）。尚未刊登任何真实店铺。",
  heroNoticeSupabase:
    "信息基于各店铺官方网站，并于所示日期确认。“未确认”表示尚未确认是否接待外国客人——前往之前请务必查看官方信息。",
  heroSearch: "查找店铺",
  heroGuide: "阅读新手指南",
  venuesHeading: "查找店铺",
  search: "搜索",
  searchPlaceholder: "区域、城市、业种…",
  city: "城市",
  allCities: "所有城市",
  category: "业种",
  allCategories: "所有业种",
  foreignerAcceptance: "是否接待外国人",
  anyStatus: "所有状态",
  englishSupport: "英语支持",
  any: "全部",
  listingsShown: (n) => `显示 ${n} 条。示例信息有标记，并非真实店铺。`,
  sample: "示例",
  sampleListing: "示例信息",
  verified: "✓ 已确认",
  officialSite: "官网有记载",
  portalDeclared: "面向外国人刊登",
  portalDeclaredDesc: "在YOASOBI HEAVEN等面向外国人的门户上作为接待外国客人的店铺刊登。尚未在官网确认。",
  unverified: "未确认",
  englishFull: "英语：充分支持",
  englishBasic: "英语：基础支持",
  englishNone: "英语：不支持",
  englishUnknown: "英语：不明",
  englishLevelFull: "充分支持",
  englishLevelBasic: "基础支持",
  englishLevelNone: "不支持",
  englishLevelUnknown: "不明",
  acceptanceAccepted: "可接待",
  acceptanceNotAccepted: "不接待",
  acceptanceUnknown: "不明",
  idRequired: "身份证件",
  reservation: "预约",
  lastChecked: "最后确认",
  source: "来源",
  notYetChecked: "尚未确认",
  viewDetails: "查看详情 →",
  noResults: "暂无符合条件的店铺。经官方信息确认的店铺将陆续刊登于此。",
  verificationHeading: "确认方式说明",
  verifiedDesc: "已直接向店铺或权威来源确认，并记录确认日期。",
  officialSiteDesc: "店铺官网记载了对外国客人的政策，尚未直接确认。",
  unverifiedDesc: "政策不明。不要假定接待外国客人——请先查看官方信息。",
  citiesHeading: "城市",
  citiesNote: "计划从主要城市和冈山开始，逐步覆盖全国。",
  categoriesHeading: "业种",
  storeBased: "店铺型",
  dispatch: "派遣型",
  guideEyebrow: "新手指南",
  guideTitle: "第一次在日本使用成人娱乐场所",
  guideSections: [
    {
      title: "1. 出发前",
      ordered: false,
      items: [
        "必须**年满18岁**。请携带带照片的身份证件——访日游客以护照最稳妥。",
        "确认该店是否接待外国客人。各店政策不同且可能变化；本站会标注确认方式和日期。",
        "提前确认**总价**，包括课程费、选项费、指名费、酒店费（派遣型）和税费。",
      ],
    },
    {
      title: "2. 预约流程",
      ordered: true,
      items: [
        "选择城市和业种，查看确认徽章和最后确认日期。",
        "通过店铺官方渠道预约（电话、官网或官方消息账号）。",
        "明确说明自己是外国客人，并询问身份证件、英语支持和总价。",
        "请准时到达。如需取消，请尽早联系店铺——可能收取取消费。",
      ],
    },
    {
      title: "3. 规则与礼仪",
      ordered: false,
      items: [
        "遵守工作人员指示和店铺规则。服务内容因业种和店铺而异，约定课程以外的内容不保证。",
        "同意与界限很重要：事先确认包含内容，任何一方感到不适时应停止。",
        "禁止拍照和录音。尊重彼此的隐私。",
        "醉酒或态度粗暴可能被拒绝入店或请出店外。",
      ],
    },
    {
      title: "4. 避免诈骗与拉客",
      ordered: false,
      items: [
        "无视街头拉客（客引き）许诺的低价或外国人友好店铺——宰客很常见。",
        "警惕进店后价格变化、或最后才出示账单的店铺。",
        "使用官网和刊登的电话号码，不要用陌生人发来的链接。",
        "如发生问题，请冷静离开，必要时联系警察（110）或消费者热线。",
      ],
    },
  ],
  guideNotice: "本指南为面向成人的一般信息，并非法律意见。各店政策和地方规则不同——请务必以官方信息为准。",
  backToVenues: "← 返回店铺列表",
  sampleNotice: "这是设计确认用的示例信息。并非真实店铺，也不表示任何真实店铺接待外国客人。",
  detailCityArea: "城市 / 区域",
  detailCategory: "业种",
  detailAcceptance: "是否接待外国人",
  detailId: "身份证件要求",
  detailPrice: "价格参考",
  detailReservation: "预约方式",
  detailPayment: "支付方式",
  detailStation: "最近车站",
  detailHours: "营业时间",
  detailLastVerified: "最后确认",
  detailSource: "确认来源",
  toBeConfirmed: "待确认",
  officialWebsite: "官方网站",
  officialWebsitePending: "官方网站：确认后添加。",
  correctionNote: "发现信息过时？正式上线时计划提供更正报告表单。",
  sampleVenue: "示例店铺",
  sampleWord: "示例",
  areaWord: "区域",
  centralWord: "中心",
  stationAreaWord: "车站区域",
  sampleStation: "示例车站",
  sampleNotes: "仅供设计确认的示例信息，并非真实店铺。",
};

const zhTW: Dict = {
  logo: "Japan Venue Guide",
  logoSub: "面向外國人的日本成人娛樂信息",
  navCities: "城市",
  navCategories: "業種",
  navVenues: "查找店鋪",
  navGuide: "新手指南",
  navReport: "報告/更正",
  language: "語言",
  footer1: "僅限18歲以上。信息基於官方來源；本站不推薦任何特定店鋪。",
  footer2: "前往之前，請務必通過店鋪官方信息確認是否接待外國客人、總價以及身份證件要求。",
  ageEyebrow: "僅限18歲以上",
  ageTitle: "您已滿18歲嗎？",
  ageBody: "本站包含日本成人娛樂場所的信息。進入本站須年滿18歲。",
  ageEnter: "我已滿18歲 — 進入",
  ageExit: "我未滿18歲 — 退出",
  heroEyebrow: "面向在日及訪日外國男性 · 18歲以上",
  heroTitle: "日本的成人娛樂場所中，哪些真的接待外國客人？",
  heroLead:
    "按城市和業種搜索，確認是否接待外國人、英語支持、身份證件要求和總價參考——每條信息都標註確認方式、最後確認日期和信息來源。",
  heroNoticeSample:
    "試作版說明：以下爲設計確認用的示例數據（本地示例數據 — 尚未連接Supabase）。尚未刊登任何真實店鋪。",
  heroNoticeSupabase:
    "信息基於各店鋪官方網站，並於所示日期確認。“未確認”表示尚未確認是否接待外國客人——前往之前請務必查看官方信息。",
  heroSearch: "查找店鋪",
  heroGuide: "閱讀新手指南",
  venuesHeading: "查找店鋪",
  search: "搜索",
  searchPlaceholder: "區域、城市、業種…",
  city: "城市",
  allCities: "所有城市",
  category: "業種",
  allCategories: "所有業種",
  foreignerAcceptance: "是否接待外國人",
  anyStatus: "所有狀態",
  englishSupport: "英語支持",
  any: "全部",
  listingsShown: (n) => `顯示 ${n} 條。示例信息有標記，並非真實店鋪。`,
  sample: "示例",
  sampleListing: "示例信息",
  verified: "✓ 已確認",
  officialSite: "官網有記載",
  portalDeclared: "面向外國人刊登",
  portalDeclaredDesc: "在YOASOBI HEAVEN等面向外國人的入口網站上作為接待外國客人的店鋪刊登。尚未在官網確認。",
  unverified: "未確認",
  englishFull: "英語：充分支持",
  englishBasic: "英語：基礎支持",
  englishNone: "英語：不支持",
  englishUnknown: "英語：不明",
  englishLevelFull: "充分支持",
  englishLevelBasic: "基礎支持",
  englishLevelNone: "不支持",
  englishLevelUnknown: "不明",
  acceptanceAccepted: "可接待",
  acceptanceNotAccepted: "不接待",
  acceptanceUnknown: "不明",
  idRequired: "身份證件",
  reservation: "預約",
  lastChecked: "最後確認",
  source: "來源",
  notYetChecked: "尚未確認",
  viewDetails: "查看詳情 →",
  noResults: "暫無符合條件的店鋪。經官方信息確認的店鋪將陸續刊登於此。",
  verificationHeading: "確認方式說明",
  verifiedDesc: "已直接向店鋪或權威來源確認，並記錄確認日期。",
  officialSiteDesc: "店鋪官網記載了對外國客人的政策，尚未直接確認。",
  unverifiedDesc: "政策不明。不要假定接待外國客人——請先查看官方信息。",
  citiesHeading: "城市",
  citiesNote: "計劃從主要城市和岡山開始，逐步覆蓋全國。",
  categoriesHeading: "業種",
  storeBased: "店鋪型",
  dispatch: "派遣型",
  guideEyebrow: "新手指南",
  guideTitle: "第一次在日本使用成人娛樂場所",
  guideSections: [
    {
      title: "1. 出發前",
      ordered: false,
      items: [
        "必須**年滿18歲**。請攜帶帶照片的身份證件——訪日遊客以護照最穩妥。",
        "確認該店是否接待外國客人。各店政策不同且可能變化；本站會標註確認方式和日期。",
        "提前確認**總價**，包括課程費、選項費、指名費、酒店費（派遣型）和稅費。",
      ],
    },
    {
      title: "2. 預約流程",
      ordered: true,
      items: [
        "選擇城市和業種，查看確認徽章和最後確認日期。",
        "通過店鋪官方渠道預約（電話、官網或官方消息賬號）。",
        "明確說明自己是外國客人，並詢問身份證件、英語支持和總價。",
        "請準時到達。如需取消，請儘早聯繫店鋪——可能收取取消費。",
      ],
    },
    {
      title: "3. 規則與禮儀",
      ordered: false,
      items: [
        "遵守工作人員指示和店鋪規則。服務內容因業種和店鋪而異，約定課程以外的內容不保證。",
        "同意與界限很重要：事先確認包含內容，任何一方感到不適時應停止。",
        "禁止拍照和錄音。尊重彼此的隱私。",
        "醉酒或態度粗暴可能被拒絕入店或請出店外。",
      ],
    },
    {
      title: "4. 避免詐騙與拉客",
      ordered: false,
      items: [
        "無視街頭拉客（客引き）許諾的低價或外國人友好店鋪——宰客很常見。",
        "警惕進店後價格變化、或最後纔出示賬單的店鋪。",
        "使用官網和刊登的電話號碼，不要用陌生人發來的鏈接。",
        "如發生問題，請冷靜離開，必要時聯繫警察（110）或消費者熱線。",
      ],
    },
  ],
  guideNotice: "本指南爲面向成人的一般信息，並非法律意見。各店政策和地方規則不同——請務必以官方信息爲準。",
  backToVenues: "← 返回店鋪列表",
  sampleNotice: "這是設計確認用的示例信息。並非真實店鋪，也不表示任何真實店鋪接待外國客人。",
  detailCityArea: "城市 / 區域",
  detailCategory: "業種",
  detailAcceptance: "是否接待外國人",
  detailId: "身份證件要求",
  detailPrice: "價格參考",
  detailReservation: "預約方式",
  detailPayment: "支付方式",
  detailStation: "最近車站",
  detailHours: "營業時間",
  detailLastVerified: "最後確認",
  detailSource: "確認來源",
  toBeConfirmed: "待確認",
  officialWebsite: "官方網站",
  officialWebsitePending: "官方網站：確認後添加。",
  correctionNote: "發現信息過時？正式上線時計劃提供更正報告表單。",
  sampleVenue: "示例店鋪",
  sampleWord: "示例",
  areaWord: "區域",
  centralWord: "中心",
  stationAreaWord: "車站區域",
  sampleStation: "示例車站",
  sampleNotes: "僅供設計確認的示例信息，並非真實店鋪。",
};

const hi: Dict = {
  logo: "Japan Venue Guide",
  logoSub: "विदेशियों के लिए जापान वयस्क मनोरंजन जानकारी",
  navCities: "शहर",
  navCategories: "श्रेणियाँ",
  navVenues: "स्थल खोजें",
  navGuide: "पहली बार के लिए गाइड",
  navReport: "रिपोर्ट / सुधार",
  language: "भाषा",
  footer1:
    "केवल 18+। जानकारी आधिकारिक स्रोतों पर आधारित है; किसी स्थल की सिफ़ारिश नहीं की जाती।",
  footer2:
    "जाने से पहले विदेशी ग्राहकों की स्वीकृति, कुल कीमत और पहचान-पत्र की शर्तें स्थल के आधिकारिक स्रोत से ज़रूर पुष्टि करें।",
  ageEyebrow: "केवल 18+",
  ageTitle: "क्या आप 18 वर्ष या उससे अधिक के हैं?",
  ageBody:
    "इस साइट पर जापान के वयस्क मनोरंजन स्थलों की जानकारी है। प्रवेश के लिए आपकी आयु कम से कम 18 वर्ष होनी चाहिए।",
  ageEnter: "मैं 18 या उससे अधिक हूँ — प्रवेश करें",
  ageExit: "मैं 18 से कम हूँ — बाहर निकलें",
  heroEyebrow: "जापान आने वाले या रहने वाले विदेशी पुरुषों के लिए · 18+",
  heroTitle: "जापान के कौन-से वयस्क स्थल सचमुच विदेशी ग्राहकों को स्वीकार करते हैं?",
  heroLead:
    "शहर और स्थल के प्रकार से खोजें, और विदेशी स्वीकृति, अंग्रेज़ी सहायता, पहचान-पत्र की शर्तें और कुल कीमत की जानकारी देखें — हर सूची में सत्यापन का तरीका, अंतिम जाँच की तारीख और स्रोत दिखता है।",
  heroNoticeSample:
    "प्रोटोटाइप सूचना: नीचे की सूची डिज़ाइन समीक्षा के लिए नमूना डेटा है (स्थानीय नमूना डेटा — Supabase अभी जुड़ा नहीं है)। कोई असली दुकान अभी सूचीबद्ध नहीं है।",
  heroNoticeSupabase:
    "जानकारी स्थलों की आधिकारिक वेबसाइटों पर आधारित है, दिखाई गई तारीख को जाँची गई। 'असत्यापित' का मतलब है कि विदेशी स्वीकृति की पुष्टि नहीं हुई है — जाने से पहले आधिकारिक स्रोत ज़रूर देखें।",
  heroSearch: "स्थल खोजें",
  heroGuide: "पहली बार की गाइड पढ़ें",
  venuesHeading: "स्थल",
  search: "खोजें",
  searchPlaceholder: "क्षेत्र, शहर, प्रकार…",
  city: "शहर",
  allCities: "सभी शहर",
  category: "श्रेणी",
  allCategories: "सभी श्रेणियाँ",
  foreignerAcceptance: "विदेशी स्वीकृति",
  anyStatus: "कोई भी स्थिति",
  englishSupport: "अंग्रेज़ी सहायता",
  any: "कोई भी",
  listingsShown: (n) =>
    `${n} सूची दिखाई जा रही है। नमूना सूची चिह्नित है और असली स्थल नहीं है।`,
  sample: "नमूना",
  sampleListing: "नमूना सूची",
  verified: "✓ सत्यापित",
  officialSite: "आधिकारिक साइट पर लिखा है",
  portalDeclared: "विदेशियों के लिए सूचीबद्ध",
  portalDeclaredDesc: "YOASOBI HEAVEN जैसे विदेशी-उन्मुख पोर्टल पर विदेशी ग्राहकों को स्वीकार करने वाले स्थान के रूप में सूचीबद्ध है। आधिकारिक साइट पर पुष्टि नहीं हुई है।",
  unverified: "असत्यापित",
  englishFull: "अंग्रेज़ी: पूर्ण",
  englishBasic: "अंग्रेज़ी: बुनियादी",
  englishNone: "अंग्रेज़ी: नहीं",
  englishUnknown: "अंग्रेज़ी: अज्ञात",
  englishLevelFull: "पूर्ण",
  englishLevelBasic: "बुनियादी",
  englishLevelNone: "नहीं",
  englishLevelUnknown: "अज्ञात",
  acceptanceAccepted: "स्वीकार किया जाता है",
  acceptanceNotAccepted: "स्वीकार नहीं किया जाता",
  acceptanceUnknown: "अज्ञात",
  idRequired: "पहचान-पत्र",
  reservation: "आरक्षण",
  lastChecked: "अंतिम जाँच",
  source: "स्रोत",
  notYetChecked: "अभी जाँच नहीं हुई",
  viewDetails: "विवरण देखें →",
  noResults:
    "इन फ़िल्टर से मेल खाने वाली सूची अभी नहीं है। आधिकारिक स्रोतों से जाँच के बाद सत्यापित सूची यहाँ आएगी।",
  verificationHeading: "सत्यापन कैसे काम करता है",
  verifiedDesc:
    "विदेशी स्वीकृति की पुष्टि सीधे स्थल या विश्वसनीय स्रोत से की गई है, जाँच की तारीख दर्ज है।",
  officialSiteDesc:
    "स्थल की आधिकारिक वेबसाइट पर विदेशी ग्राहकों की नीति लिखी है। सीधे पुष्टि अभी नहीं हुई है।",
  unverifiedDesc:
    "नीति अज्ञात है। यह न मानें कि विदेशी ग्राहक स्वीकार किए जाते हैं — पहले आधिकारिक स्रोत देखें।",
  citiesHeading: "शहर",
  citiesNote: "प्रमुख शहरों और ओकायामा से शुरू करके देशभर में विस्तार की योजना है।",
  categoriesHeading: "श्रेणियाँ",
  storeBased: "दुकान-आधारित",
  dispatch: "डिस्पैच (बाहर भेजा जाने वाला)",
  guideEyebrow: "पहली बार के लिए गाइड",
  guideTitle: "जापान में पहली बार वयस्क स्थल का उपयोग",
  guideSections: [
    {
      title: "1. जाने से पहले",
      ordered: false,
      items: [
        "आपकी आयु **18 या उससे अधिक** होनी चाहिए। फोटो पहचान-पत्र साथ रखें — आगंतुकों के लिए पासपोर्ट सबसे सुरक्षित है।",
        "जाँचें कि स्थल विदेशी ग्राहकों को स्वीकार करता है या नहीं। नीति हर दुकान की अलग होती है और बदल सकती है; यह साइट सत्यापन का तरीका और तारीख दिखाती है।",
        "**कुल** कीमत पहले से पुष्टि करें, जिसमें कोर्स शुल्क, विकल्प, नामांकन शुल्क, होटल शुल्क (डिस्पैच प्रकार) और कर शामिल हों।",
      ],
    },
    {
      title: "2. बुकिंग की प्रक्रिया",
      ordered: true,
      items: [
        "शहर और श्रेणी चुनें, फिर सत्यापन बैज और अंतिम जाँच की तारीख देखें।",
        "स्थल के आधिकारिक माध्यम (फ़ोन, आधिकारिक वेबसाइट या आधिकारिक मैसेजिंग खाता) से आरक्षण करें।",
        "स्पष्ट बताएँ कि आप विदेशी ग्राहक हैं और पहचान-पत्र, अंग्रेज़ी सहायता व कुल कीमत के बारे में पूछें।",
        "समय पर पहुँचें। रद्द करना पड़े तो जितनी जल्दी हो सके संपर्क करें — रद्दीकरण शुल्क लग सकता है।",
      ],
    },
    {
      title: "3. नियम और शिष्टाचार",
      ordered: false,
      items: [
        "कर्मचारियों के निर्देश और स्थल के नियमों का पालन करें। सेवा श्रेणी और दुकान के अनुसार अलग होती है; तय कोर्स से आगे कुछ गारंटी नहीं है।",
        "सहमति और सीमाएँ महत्वपूर्ण हैं: क्या शामिल है, पहले तय करें, और किसी भी पक्ष को असहज लगे तो रोकें।",
        "फोटो या रिकॉर्डिंग न करें। अपनी और उनकी गोपनीयता का सम्मान करें।",
        "नशे में या आक्रामक होने पर प्रवेश से मना या बाहर किया जा सकता है।",
      ],
    },
    {
      title: "4. ठगी और दलालों से बचें",
      ordered: false,
      items: [
        "सस्ती कीमत या विदेशी-अनुकूल दुकान का वादा करने वाले सड़क के दलालों (客引き) को नज़रअंदाज़ करें — ठगी आम है।",
        "अंदर जाने के बाद कीमत बदलने, या अंत में ही बिल दिखाने वाली दुकानों से सावधान रहें।",
        "अजनबियों के भेजे लिंक नहीं, आधिकारिक वेबसाइट और सूचीबद्ध फ़ोन नंबर इस्तेमाल करें।",
        "कुछ गड़बड़ हो तो शांति से निकलें और ज़रूरत पड़े तो पुलिस (110) या उपभोक्ता हॉटलाइन से संपर्क करें।",
      ],
    },
  ],
  guideNotice:
    "यह गाइड वयस्कों के लिए सामान्य जानकारी है, कानूनी सलाह नहीं। स्थल की नीति और स्थानीय नियम अलग होते हैं — हमेशा आधिकारिक स्रोत से पुष्टि करें।",
  backToVenues: "← स्थलों पर वापस",
  sampleNotice:
    "यह डिज़ाइन समीक्षा के लिए नमूना सूची है। यह असली स्थल नहीं है और यह दावा नहीं करती कि कोई असली दुकान विदेशी ग्राहकों को स्वीकार करती है।",
  detailCityArea: "शहर / क्षेत्र",
  detailCategory: "श्रेणी",
  detailAcceptance: "विदेशी स्वीकृति",
  detailId: "पहचान-पत्र की शर्तें",
  detailPrice: "कीमत की सीमा",
  detailReservation: "आरक्षण",
  detailPayment: "भुगतान",
  detailStation: "निकटतम स्टेशन",
  detailHours: "समय",
  detailLastVerified: "अंतिम सत्यापन",
  detailSource: "सत्यापन स्रोत",
  toBeConfirmed: "पुष्टि होनी बाकी है",
  officialWebsite: "आधिकारिक वेबसाइट",
  officialWebsitePending: "आधिकारिक वेबसाइट: सत्यापन के बाद जोड़ी जाएगी।",
  correctionNote:
    "पुरानी जानकारी मिली? सार्वजनिक लॉन्च के लिए सुधार-रिपोर्ट फ़ॉर्म की योजना है।",
  sampleVenue: "नमूना स्थल",
  sampleWord: "नमूना",
  areaWord: "क्षेत्र",
  centralWord: "केंद्रीय",
  stationAreaWord: "स्टेशन क्षेत्र",
  sampleStation: "नमूना स्टेशन",
  sampleNotes: "केवल डिज़ाइन समीक्षा के लिए नमूना सूची। असली स्थल नहीं है।",
};

const vi: Dict = {
  logo: "Japan Venue Guide",
  logoSub: "Thông tin giải trí người lớn Nhật Bản cho người nước ngoài",
  navCities: "Thành phố",
  navCategories: "Loại hình",
  navVenues: "Tìm địa điểm",
  navGuide: "Hướng dẫn lần đầu",
  navReport: "Báo cáo / sửa",
  language: "Ngôn ngữ",
  footer1:
    "Chỉ dành cho người 18+. Thông tin dựa trên nguồn chính thức; không giới thiệu địa điểm cụ thể nào.",
  footer2:
    "Trước khi đến, hãy luôn xác nhận việc tiếp nhận khách nước ngoài, tổng giá và yêu cầu giấy tờ tùy thân qua nguồn chính thức của địa điểm.",
  ageEyebrow: "Chỉ dành cho người 18+",
  ageTitle: "Bạn đã đủ 18 tuổi chưa?",
  ageBody:
    "Trang này chứa thông tin về các địa điểm giải trí người lớn tại Nhật Bản. Bạn phải từ 18 tuổi trở lên để vào.",
  ageEnter: "Tôi đã đủ 18 tuổi — Vào",
  ageExit: "Tôi chưa đủ 18 tuổi — Thoát",
  heroEyebrow: "Dành cho nam giới nước ngoài đến hoặc sống tại Nhật Bản · 18+",
  heroTitle: "Địa điểm giải trí người lớn nào ở Nhật Bản thực sự tiếp nhận khách nước ngoài?",
  heroLead:
    "Tìm theo thành phố và loại hình, kiểm tra việc tiếp nhận khách nước ngoài, hỗ trợ tiếng Anh, yêu cầu giấy tờ và giá tổng tham khảo — mỗi thông tin đều ghi cách xác minh, ngày kiểm tra gần nhất và nguồn.",
  heroNoticeSample:
    "Lưu ý bản thử nghiệm: danh sách dưới đây là dữ liệu mẫu để xem thiết kế (dữ liệu mẫu cục bộ — chưa kết nối Supabase). Chưa đăng cửa hàng thật nào.",
  heroNoticeSupabase:
    "Thông tin dựa trên trang web chính thức của từng địa điểm, kiểm tra vào ngày hiển thị. 'Chưa xác minh' nghĩa là chưa xác nhận việc tiếp nhận khách nước ngoài — hãy luôn kiểm tra nguồn chính thức trước khi đến.",
  heroSearch: "Tìm địa điểm",
  heroGuide: "Đọc hướng dẫn lần đầu",
  venuesHeading: "Địa điểm",
  search: "Tìm kiếm",
  searchPlaceholder: "Khu vực, thành phố, loại hình…",
  city: "Thành phố",
  allCities: "Tất cả thành phố",
  category: "Loại hình",
  allCategories: "Tất cả loại hình",
  foreignerAcceptance: "Tiếp nhận khách nước ngoài",
  anyStatus: "Mọi trạng thái",
  englishSupport: "Hỗ trợ tiếng Anh",
  any: "Tất cả",
  listingsShown: (n) =>
    `Hiển thị ${n} mục. Mục mẫu được đánh dấu và không phải địa điểm thật.`,
  sample: "Mẫu",
  sampleListing: "Thông tin mẫu",
  verified: "✓ Đã xác minh",
  officialSite: "Trang chính thức có ghi",
  portalDeclared: "Đăng cho khách nước ngoài",
  portalDeclaredDesc: "Được đăng trên cổng thông tin dành cho khách nước ngoài (như YOASOBI HEAVEN) là nơi tiếp khách nước ngoài. Chưa xác nhận trên trang chính thức.",
  unverified: "Chưa xác minh",
  englishFull: "Tiếng Anh: Đầy đủ",
  englishBasic: "Tiếng Anh: Cơ bản",
  englishNone: "Tiếng Anh: Không",
  englishUnknown: "Tiếng Anh: Chưa rõ",
  englishLevelFull: "Đầy đủ",
  englishLevelBasic: "Cơ bản",
  englishLevelNone: "Không",
  englishLevelUnknown: "Chưa rõ",
  acceptanceAccepted: "Có tiếp nhận",
  acceptanceNotAccepted: "Không tiếp nhận",
  acceptanceUnknown: "Chưa rõ",
  idRequired: "Giấy tờ tùy thân",
  reservation: "Đặt chỗ",
  lastChecked: "Kiểm tra gần nhất",
  source: "Nguồn",
  notYetChecked: "Chưa kiểm tra",
  viewDetails: "Xem chi tiết →",
  noResults:
    "Chưa có mục nào khớp bộ lọc. Địa điểm đã xác minh qua nguồn chính thức sẽ xuất hiện tại đây.",
  verificationHeading: "Cách xác minh hoạt động",
  verifiedDesc:
    "Việc tiếp nhận khách nước ngoài đã được xác nhận trực tiếp với địa điểm hoặc nguồn uy tín, kèm ngày kiểm tra.",
  officialSiteDesc:
    "Trang web chính thức của địa điểm có ghi chính sách đối với khách nước ngoài. Chưa xác nhận trực tiếp.",
  unverifiedDesc:
    "Chưa rõ chính sách. Đừng cho rằng địa điểm tiếp nhận khách nước ngoài — hãy kiểm tra nguồn chính thức trước.",
  citiesHeading: "Thành phố",
  citiesNote: "Dự kiến phủ khắp cả nước, bắt đầu từ các thành phố lớn và Okayama.",
  categoriesHeading: "Loại hình",
  storeBased: "Tại cửa hàng",
  dispatch: "Điều phái (đến nơi)",
  guideEyebrow: "Hướng dẫn lần đầu",
  guideTitle: "Lần đầu sử dụng địa điểm giải trí người lớn tại Nhật Bản",
  guideSections: [
    {
      title: "1. Trước khi đi",
      ordered: false,
      items: [
        "Bạn phải **từ 18 tuổi trở lên**. Mang giấy tờ tùy thân có ảnh — hộ chiếu là lựa chọn an toàn nhất cho khách du lịch.",
        "Kiểm tra xem địa điểm có tiếp nhận khách nước ngoài không. Chính sách khác nhau theo cửa hàng và có thể thay đổi; trang này ghi cách xác minh và ngày xác minh.",
        "Xác nhận **tổng giá** trước, gồm phí gói, tùy chọn, phí chỉ định, phí khách sạn (loại điều phái) và thuế.",
      ],
    },
    {
      title: "2. Quy trình đặt chỗ",
      ordered: true,
      items: [
        "Chọn thành phố và loại hình, rồi xem huy hiệu xác minh và ngày kiểm tra gần nhất.",
        "Đặt qua kênh chính thức của địa điểm (điện thoại, trang web chính thức hoặc tài khoản nhắn tin chính thức).",
        "Nói rõ bạn là khách nước ngoài và hỏi về giấy tờ, hỗ trợ tiếng Anh và tổng giá.",
        "Đến đúng giờ. Nếu phải hủy, liên hệ càng sớm càng tốt — có thể mất phí hủy.",
      ],
    },
    {
      title: "3. Quy tắc và phép lịch sự",
      ordered: false,
      items: [
        "Tuân theo hướng dẫn của nhân viên và quy tắc của địa điểm. Dịch vụ khác nhau theo loại hình và cửa hàng; ngoài gói đã thỏa thuận không được đảm bảo.",
        "Sự đồng thuận và giới hạn rất quan trọng: thỏa thuận trước nội dung bao gồm, và dừng lại nếu một bên khó chịu.",
        "Không chụp ảnh hay ghi âm. Tôn trọng quyền riêng tư của bạn và của họ.",
        "Say rượu hoặc hung hăng có thể bị từ chối hoặc mời ra ngoài.",
      ],
    },
    {
      title: "4. Tránh lừa đảo và cò mồi",
      ordered: false,
      items: [
        "Bỏ qua cò mồi trên phố (客引き) hứa giá rẻ hay cửa hàng thân thiện với người nước ngoài — chặt chém rất phổ biến.",
        "Cẩn thận với nơi giá thay đổi sau khi vào, hoặc chỉ đưa hóa đơn ở cuối.",
        "Dùng trang web chính thức và số điện thoại đã đăng, không dùng liên kết người lạ gửi.",
        "Nếu có sự cố, bình tĩnh rời đi và nếu cần liên hệ cảnh sát (110) hoặc đường dây nóng người tiêu dùng.",
      ],
    },
  ],
  guideNotice:
    "Hướng dẫn này là thông tin chung cho người lớn, không phải tư vấn pháp lý. Chính sách của địa điểm và quy định địa phương khác nhau — luôn xác nhận qua nguồn chính thức.",
  backToVenues: "← Quay lại danh sách",
  sampleNotice:
    "Đây là thông tin mẫu để xem thiết kế. Không phải địa điểm thật và không khẳng định cửa hàng thật nào tiếp nhận khách nước ngoài.",
  detailCityArea: "Thành phố / khu vực",
  detailCategory: "Loại hình",
  detailAcceptance: "Tiếp nhận khách nước ngoài",
  detailId: "Yêu cầu giấy tờ tùy thân",
  detailPrice: "Khoảng giá",
  detailReservation: "Đặt chỗ",
  detailPayment: "Thanh toán",
  detailStation: "Ga gần nhất",
  detailHours: "Giờ mở cửa",
  detailLastVerified: "Xác minh gần nhất",
  detailSource: "Nguồn xác minh",
  toBeConfirmed: "Cần xác nhận",
  officialWebsite: "Trang web chính thức",
  officialWebsitePending: "Trang web chính thức: sẽ thêm sau khi xác minh.",
  correctionNote:
    "Thấy thông tin cũ? Biểu mẫu báo sửa dự kiến có khi ra mắt chính thức.",
  sampleVenue: "Địa điểm mẫu",
  sampleWord: "mẫu",
  areaWord: "khu vực",
  centralWord: "Trung tâm",
  stationAreaWord: "khu vực ga",
  sampleStation: "Ga mẫu",
  sampleNotes: "Thông tin mẫu chỉ để xem thiết kế. Không phải địa điểm thật.",
};

const dictionaries: Record<Lang, Dict> = { en, ja, zh, "zh-TW": zhTW, hi, vi };

const cityNames: Record<string, Record<Lang, string>> = {
  tokyo: { en: "Tokyo", ja: "東京", zh: "东京", "zh-TW": "東京", hi: "टोक्यो", vi: "Tokyo" },
  osaka: { en: "Osaka", ja: "大阪", zh: "大阪", "zh-TW": "大阪", hi: "ओसाका", vi: "Osaka" },
  nagoya: { en: "Nagoya", ja: "名古屋", zh: "名古屋", "zh-TW": "名古屋", hi: "नागोया", vi: "Nagoya" },
  fukuoka: { en: "Fukuoka", ja: "福岡", zh: "福冈", "zh-TW": "福岡", hi: "फुकुओका", vi: "Fukuoka" },
  sapporo: { en: "Sapporo", ja: "札幌", zh: "札幌", "zh-TW": "札幌", hi: "सप्पोरो", vi: "Sapporo" },
  kyoto: { en: "Kyoto", ja: "京都", zh: "京都", "zh-TW": "京都", hi: "क्योटो", vi: "Kyoto" },
  kobe: { en: "Kobe", ja: "神戸", zh: "神户", "zh-TW": "神戶", hi: "कोबे", vi: "Kobe" },
  hiroshima: { en: "Hiroshima", ja: "広島", zh: "广岛", "zh-TW": "廣島", hi: "हिरोशिमा", vi: "Hiroshima" },
  sendai: { en: "Sendai", ja: "仙台", zh: "仙台", "zh-TW": "仙台", hi: "सेनदाई", vi: "Sendai" },
  okayama: { en: "Okayama", ja: "岡山", zh: "冈山", "zh-TW": "岡山", hi: "ओकायामा", vi: "Okayama" },  yokohama: { en: "Yokohama", ja: "横浜", zh: "横滨", "zh-TW": "橫濱", hi: "योकोहामा", vi: "Yokohama" },
  kawasaki: { en: "Kawasaki", ja: "川崎", zh: "川崎", "zh-TW": "川崎", hi: "कावासाकी", vi: "Kawasaki" },
  chiba: { en: "Chiba", ja: "千葉", zh: "千叶", "zh-TW": "千葉", hi: "चिबा", vi: "Chiba" },
  saitama: { en: "Saitama", ja: "さいたま", zh: "埼玉", "zh-TW": "埼玉", hi: "सैतामा", vi: "Saitama" },
  shizuoka: { en: "Shizuoka", ja: "静岡", zh: "静冈", "zh-TW": "靜岡", hi: "शिज़ुओका", vi: "Shizuoka" },
  niigata: { en: "Niigata", ja: "新潟", zh: "新潟", "zh-TW": "新潟", hi: "नीगाता", vi: "Niigata" },
  kanazawa: { en: "Kanazawa", ja: "金沢", zh: "金泽", "zh-TW": "金澤", hi: "कनाज़ावा", vi: "Kanazawa" },
  takamatsu: { en: "Takamatsu", ja: "高松", zh: "高松", "zh-TW": "高松", hi: "ताकामात्सु", vi: "Takamatsu" },
  matsuyama: { en: "Matsuyama", ja: "松山", zh: "松山", "zh-TW": "松山", hi: "मात्सुयामा", vi: "Matsuyama" },
  kumamoto: { en: "Kumamoto", ja: "熊本", zh: "熊本", "zh-TW": "熊本", hi: "कुमामोतो", vi: "Kumamoto" },
  kagoshima: { en: "Kagoshima", ja: "鹿児島", zh: "鹿儿岛", "zh-TW": "鹿兒島", hi: "कागोशिमा", vi: "Kagoshima" },
  naha: { en: "Naha", ja: "那覇", zh: "那霸", "zh-TW": "那霸", hi: "नाहा", vi: "Naha" },
};

const regionNames: Record<string, Record<Lang, string>> = {
  Kanto: { en: "Kanto", ja: "関東", zh: "关东", "zh-TW": "關東", hi: "कांतो", vi: "Kanto" },
  Kansai: { en: "Kansai", ja: "関西", zh: "关西", "zh-TW": "關西", hi: "कांसाई", vi: "Kansai" },
  Chubu: { en: "Chubu", ja: "中部", zh: "中部", "zh-TW": "中部", hi: "चूबू", vi: "Chubu" },
  Kyushu: { en: "Kyushu", ja: "九州", zh: "九州", "zh-TW": "九州", hi: "क्यूशू", vi: "Kyushu" },
  Hokkaido: { en: "Hokkaido", ja: "北海道", zh: "北海道", "zh-TW": "北海道", hi: "होक्काइडो", vi: "Hokkaido" },
  Chugoku: { en: "Chugoku", ja: "中国", zh: "中国地区", "zh-TW": "中國地區", hi: "चूगोकू", vi: "Chugoku" },
  Tohoku: { en: "Tohoku", ja: "東北", zh: "东北", "zh-TW": "東北", hi: "तोहोकू", vi: "Tohoku" },
  Shikoku: { en: "Shikoku", ja: "四国", zh: "四国", "zh-TW": "四國", hi: "शिकोकू", vi: "Shikoku" },
  Okinawa: { en: "Okinawa", ja: "沖縄", zh: "冲绳", "zh-TW": "沖繩", hi: "ओकिनावा", vi: "Okinawa" },
};

const categoryNames: Record<string, Record<Lang, string>> = {
  soapland: { en: "Soapland", ja: "ソープランド", zh: "泡泡浴店", "zh-TW": "泡泡浴店", hi: "सोपलैंड", vi: "Soapland" },
  "store-health": { en: "Store Health", ja: "店舗型ヘルス", zh: "店铺型保健", "zh-TW": "店鋪型保健", hi: "स्टोर हेल्थ", vi: "Store Health (tại cửa hàng)" },
  "pin-salon": { en: "Pin Salon", ja: "ピンサロ", zh: "轻服务沙龙", "zh-TW": "輕服務沙龍", hi: "पिन सैलून", vi: "Pin Salon" },
  "image-club": { en: "Image Club", ja: "イメクラ・オナクラ", zh: "角色扮演俱乐部", "zh-TW": "角色扮演俱樂部", hi: "इमेज क्लब", vi: "Image Club (nhập vai)" },
  "sm-club": { en: "SM Club", ja: "SMクラブ", zh: "SM俱乐部", "zh-TW": "SM俱樂部", hi: "SM क्लब", vi: "Câu lạc bộ SM" },
  "sensual-massage": { en: "Sensual Massage", ja: "性感マッサージ", zh: "感官按摩", "zh-TW": "感官按摩", hi: "संवेदनशील मसाज", vi: "Massage gợi cảm" },
  "delivery-health": { en: "Delivery Health", ja: "デリヘル", zh: "派遣型保健", "zh-TW": "派遣型保健", hi: "डिलीवरी हेल्थ", vi: "Delivery Health (điều phái)" },
  "hotel-health": { en: "Hotel Health", ja: "ホテヘル", zh: "酒店派遣保健", "zh-TW": "酒店派遣保健", hi: "होटल हेल्थ", vi: "Hotel Health (khách sạn)" },
  "other-dispatch": { en: "Other Dispatch", ja: "その他の派遣型", zh: "其他派遣型", "zh-TW": "其他派遣型", hi: "अन्य डिस्पैच", vi: "Điều phái khác" },
};

const categoryDescriptions: Record<string, Record<Lang, string>> = {
  soapland: {
    en: "Store-based bathing service. You visit the shop; reception, course and total price should be confirmed before entering.",
    ja: "店舗型の入浴サービス。来店型で、受付・コース・総額は入店前に確認を。",
    zh: "店铺型沐浴服务。需到店，入店前请确认接待方式、课程和总价。", "zh-TW": "店鋪型沐浴服務。需到店，入店前請確認接待方式、課程和總價。",
    hi: "दुकान-आधारित स्नान सेवा। आप दुकान जाते हैं; प्रवेश से पहले स्वागत, कोर्स और कुल कीमत पुष्टि करें।",
    vi: "Dịch vụ tắm tại cửa hàng. Bạn đến cửa hàng; hãy xác nhận tiếp đón, gói và tổng giá trước khi vào.",
  },
  "store-health": {
    en: "Store-based service in private rooms. Courses and options vary by shop.",
    ja: "個室で行う店舗型サービス。コースやオプションは店ごとに異なります。",
    zh: "在包间进行的店铺型服务。课程和选项因店而异。", "zh-TW": "在包間進行的店鋪型服務。課程和選項因店而異。",
    hi: "निजी कमरों में दुकान-आधारित सेवा। कोर्स और विकल्प दुकान के अनुसार अलग होते हैं।",
    vi: "Dịch vụ tại cửa hàng trong phòng riêng. Gói và tùy chọn khác nhau theo cửa hàng.",
  },
  "pin-salon": {
    en: "Short, lower-priced store-based service, usually in semi-private booths.",
    ja: "短時間・低価格の店舗型サービス。半個室ブースが一般的です。",
    zh: "短时、低价的店铺型服务，通常在半包间内进行。", "zh-TW": "短時、低價的店鋪型服務，通常在半包間內進行。",
    hi: "छोटी, कम कीमत वाली दुकान-आधारित सेवा, आमतौर पर अर्ध-निजी बूथ में।",
    vi: "Dịch vụ tại cửa hàng ngắn, giá thấp, thường trong buồng bán riêng tư.",
  },
  "image-club": {
    en: "Role-play and costume themed store-based services.",
    ja: "コスプレやシチュエーションをテーマにした店舗型サービス。",
    zh: "以角色扮演和服装为主题的店铺型服务。", "zh-TW": "以角色扮演和服裝爲主題的店鋪型服務。",
    hi: "रोल-प्ले और पोशाक थीम वाली दुकान-आधारित सेवा।",
    vi: "Dịch vụ tại cửa hàng theo chủ đề nhập vai và trang phục.",
  },
  "sm-club": {
    en: "BDSM-themed services. Boundaries and safety rules must be agreed in advance.",
    ja: "BDSMをテーマにしたサービス。境界と安全ルールは事前合意が必須です。",
    zh: "BDSM主题服务。界限和安全规则必须事先约定。", "zh-TW": "BDSM主題服務。界限和安全規則必須事先約定。",
    hi: "BDSM-थीम सेवा। सीमाएँ और सुरक्षा नियम पहले से तय करना ज़रूरी है।",
    vi: "Dịch vụ chủ đề BDSM. Giới hạn và quy tắc an toàn phải thỏa thuận trước.",
  },
  "sensual-massage": {
    en: "Massage-focused services. What is included varies widely — check the official menu.",
    ja: "マッサージ中心のサービス。含まれる内容は幅が広いので公式メニュー確認を。",
    zh: "以按摩为主的服务。包含内容差异很大——请查看官方菜单。", "zh-TW": "以按摩爲主的服務。包含內容差異很大——請查看官方菜單。",
    hi: "मसाज-केंद्रित सेवा। क्या शामिल है, इसमें बहुत अंतर होता है — आधिकारिक मेनू देखें।",
    vi: "Dịch vụ tập trung vào massage. Nội dung bao gồm rất khác nhau — hãy xem menu chính thức.",
  },
  "delivery-health": {
    en: "Dispatch service to a hotel or residence. Hotel fees and travel fees may be extra.",
    ja: "ホテルや自宅への派遣型サービス。ホテル代や交通費が別途かかる場合があります。",
    zh: "派遣到酒店或住所的服务。酒店费和交通费可能另计。", "zh-TW": "派遣到酒店或住所的服務。酒店費和交通費可能另計。",
    hi: "होटल या निवास पर भेजी जाने वाली सेवा। होटल शुल्क और यात्रा शुल्क अलग हो सकते हैं।",
    vi: "Dịch vụ điều phái đến khách sạn hoặc nhà ở. Phí khách sạn và đi lại có thể tính thêm.",
  },
  "hotel-health": {
    en: "Dispatch service arranged around designated hotels. Confirm who books and pays for the room.",
    ja: "指定ホテル中心の派遣型サービス。部屋の予約と支払い担当を確認してください。",
    zh: "围绕指定酒店安排的派遣型服务。请确认谁订房、谁付款。", "zh-TW": "圍繞指定酒店安排的派遣型服務。請確認誰訂房、誰付款。",
    hi: "निर्दिष्ट होटलों के आसपास आयोजित डिस्पैच सेवा। पुष्टि करें कि कमरा कौन बुक करता और भुगतान करता है।",
    vi: "Dịch vụ điều phái quanh các khách sạn chỉ định. Xác nhận ai đặt và trả tiền phòng.",
  },
  "other-dispatch": {
    en: "Other outcall formats. Meeting point, ID checks and total price need advance confirmation.",
    ja: "その他の派遣形式。待ち合わせ場所、身分証確認、総額の事前確認が必要です。",
    zh: "其他上门形式。集合地点、证件检查和总价需提前确认。", "zh-TW": "其他上門形式。集合地點、證件檢查和總價需提前確認。",
    hi: "अन्य आउटकॉल प्रारूप। मिलने का स्थान, पहचान जाँच और कुल कीमत पहले पुष्टि करें।",
    vi: "Hình thức đến nơi khác. Điểm hẹn, kiểm tra giấy tờ và tổng giá cần xác nhận trước.",
  },
};

const areaNames: Record<string, Record<Lang, string>> = {
  Shinjuku: { en: "Shinjuku", ja: "新宿", zh: "新宿", "zh-TW": "新宿", hi: "शिंजुकु", vi: "Shinjuku" },
  Umeda: { en: "Umeda", ja: "梅田", zh: "梅田", "zh-TW": "梅田", hi: "उमेदा", vi: "Umeda" },
  Sakae: { en: "Sakae", ja: "栄", zh: "荣", "zh-TW": "榮", hi: "साकाए", vi: "Sakae" },
  Nakasu: { en: "Nakasu", ja: "中洲", zh: "中洲", "zh-TW": "中洲", hi: "नाकासु", vi: "Nakasu" },
  Susukino: { en: "Susukino", ja: "すすきの", zh: "薄野", "zh-TW": "薄野", hi: "सुसुकिनो", vi: "Susukino" },
  Kyoto: { en: "Kyoto", ja: "京都", zh: "京都", "zh-TW": "京都", hi: "क्योटो", vi: "Kyoto" },
  Sannomiya: { en: "Sannomiya", ja: "三宮", zh: "三宫", "zh-TW": "三宮", hi: "सान्नोमिया", vi: "Sannomiya" },
  Hiroshima: { en: "Hiroshima", ja: "広島", zh: "广岛", "zh-TW": "廣島", hi: "हिरोशिमा", vi: "Hiroshima" },
  Okayama: { en: "Okayama", ja: "岡山", zh: "冈山", "zh-TW": "岡山", hi: "ओकायामा", vi: "Okayama" },
  Sendai: { en: "Sendai", ja: "仙台", zh: "仙台", "zh-TW": "仙台", hi: "सेनदाई", vi: "Sendai" },
};

export function localizedCityName(slug: string, lang: Lang): string {
  return cityNames[slug]?.[lang] ?? cities.find((c) => c.slug === slug)?.nameEn ?? slug;
}

export function localizedRegionName(region: string, lang: Lang): string {
  return regionNames[region]?.[lang] ?? region;
}

export function localizedCategoryName(slug: string, lang: Lang): string {
  return categoryNames[slug]?.[lang] ?? categories.find((c) => c.slug === slug)?.nameEn ?? slug;
}

export function localizedCategoryDescription(slug: string, lang: Lang): string {
  return (
    categoryDescriptions[slug]?.[lang] ??
    categories.find((c) => c.slug === slug)?.descriptionEn ??
    ""
  );
}

/** Localize generic parts of sample-data text; real data passes through. */
export function localizeSampleValue(value: string, t: Dict): string {
  if (value === "To be confirmed (sample)") return `${t.toBeConfirmed} (${t.sampleWord})`;
  if (value === "¥— (sample)") return `¥— (${t.sampleWord})`;
  if (value === "To be confirmed") return t.toBeConfirmed;
  if (value === "Sample station") return t.sampleStation;
  if (value === "Sample listing for design review only. Not a real venue.") return t.sampleNotes;
  return value;
}

export function localizedVenueName(venue: Venue, lang: Lang, t: Dict): string {
  const m = venue.name.match(/^Sample Venue ([A-Z]) — (.+)$/);
  if (venue.isSample && m) {
    return `${t.sampleVenue} ${m[1]} — ${localizedCityName(venue.citySlug, lang)}`;
  }
  return venue.name;
}

export function localizedArea(venue: Venue, lang: Lang, t: Dict): string {
  if (!venue.isSample) return venue.area;
  let area = venue.area.replace(" (sample)", "");
  for (const [base, names] of Object.entries(areaNames)) {
    area = area.replace(base, names[lang]);
  }
  area = area
    .replace("Station area", t.stationAreaWord)
    .replace("Central ", `${t.centralWord} `)
    .replace(/ area$/, ` ${t.areaWord}`);
  return `${area} (${t.sampleWord})`;
}

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  t: en,
});

const STORAGE_KEY = "fuzoku-guide-lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) {
      setLangState(saved as Lang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

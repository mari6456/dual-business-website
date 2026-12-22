import { moonshotRelease } from "./moonshotRelease";

export interface PressRelease {
  title: string;
  subtitle: string;
  headlineParts?: string[];
  logos: { name: string; src: string }[];
  blocks: (
    | { type: "p" | "h2" | "h3" | "note" | "bullet"; text: string }
    | { type: "figure"; src: string; alt: string; text: string }
    | { type: "person"; src: string; label: string; text: string }
    | { type: "quote" | "entry"; label: string; text: string; url?: string }
    | { type: "company"; label: string; text: string; url: string }
  )[];
}

export interface NewsItem {
  seoTitle?: string;
  seoDescription?: string;
  release?: PressRelease;
  id: string;
  date: string;
  categories: NewsCategory[];
  title: string;
  excerpt: string;
  content: string;
  videos?: {label: string; url: string}[];
  image?: string;
  images?: string[];
  inlineFigures?: { src: string; alt: string; caption?: string }[];
  source?: {
    label: string;
    url: string;
  };
}

export type NewsCategory = "beauty" | "ai" | "beauty-ai";

export const NEWS_CATEGORIES: Record<NewsCategory, string> = {
  "beauty-ai": "美容×AI",
  beauty: "美容",
  ai: "AI",
};

export const newsData: NewsItem[] = [
  {
    "id": "2026-12-digi-mado",
    "date": "2026.12.21",
    "categories": [
      "ai"
    ],
    "title": "「デジタル化の窓口」で経営者向け実践AIプログラムをご紹介いただきました",
    "excerpt": "MOONSHOT WORKS株式会社と株式会社UNFRAMEが共同開発したプログラムの内容が掲載されました。",
    "content": "2026年12月21日、Webメディア「デジタル化の窓口」で、MOONSHOT WORKS株式会社と株式会社UNFRAMEが共同開発した経営者向け実践AIプログラムをご紹介いただきました。\n\n記事では、経営者の考え方や判断基準を反映した「AI秘書」と、自社の知識を蓄積する「AI Brain」を構築し、実際の経営課題の検討に活用する取り組みを紹介いただいています。",
    "source": {
      "label": "「デジタル化の窓口」で記事を読む",
      "url": "https://digi-mado.jp/articles/59fa08e9-ca2d-49a1-9c77-f03c1a73560a/"
    },
    "seoTitle": "「デジタル化の窓口」にUNFRAMEとMOONSHOT WORKSの経営者向け実践AIプログラムが掲載",
    "seoDescription": "2026年12月21日、Webメディア「デジタル化の窓口」で、MOONSHOT WORKS株式会社と株式会社UNFRAMEが共同開発した経営者向け実践AIプログラムをご紹介いただきました。"
  },
  {
    "id": "2026-12-moonshot-ai-program",
    "date": "2026.12.18",
    "categories": [
      "ai"
    ],
    title: moonshotRelease.title,
    seoTitle: "UNFRAMEとMOONSHOT WORKS、経営者向け実践AIプログラムを共同開発",
    seoDescription: "株式会社UNFRAMEとMOONSHOT WORKS株式会社は、自社の知識や判断基準をもとに「AI Brain」を育てる経営者向け実践AIプログラムを2026年12月21日から提供します。",
    excerpt: moonshotRelease.subtitle,
    release: moonshotRelease,
    content: moonshotRelease.blocks
      .map(block => "label" in block ? [block.label, block.text].join("\n") : block.text)
      .join("\n\n"),
    "source": {
      "label": "共同プレスリリースを読む（PR TIMES）",
      "url": "https://prtimes.com/main/html/rd/p/000000021.000148380.html"
    },
  },
  {
    id: "2026-12-aismiley-chatgpt-leader",
    seoTitle: "河原田茉莉がAIsmiley CommunityのChatGPTリーダーに就任",
    seoDescription: "株式会社UNFRAMEの河原田茉莉が、生成AIの実践コミュニティ「AIsmiley Community」のChatGPTリーダーに就任。基本操作や仕事での活用方法を毎月の記事で紹介し、2027年からは毎月登壇する予定です。",
    date: "2026.12.03",
    categories: ["ai"],
    title: "河原田茉莉、AIsmiley CommunityのChatGPTリーダーに就任",
    excerpt:
      "ChatGPTに関する記事を毎月寄稿し、2027年からはAIsmiley Communityで毎月登壇する予定です。",
    content:
      "UNFRAMEの河原田茉莉が、株式会社アイスマイリーが運営する生成AIの実践コミュニティ「AIsmiley Community」のChatGPTリーダーに就任しました。\n\n今後は、ChatGPTに関する記事を毎月寄稿し、初めて使う方にもわかりやすく、基本操作や日々の仕事で使える具体的な活用法を紹介します。\n\nまた、2027年からは同コミュニティで毎月登壇する予定です。記事と登壇を通じて、参加者が自分の仕事でChatGPTを試すきっかけを届けていきます。",
    source: {
      label: "AIsmiley Communityの公式案内",
      url: "https://aismiley.co.jp/ai_news/aismiley-community-launch/",
    },
  },
  {
    id: "2026-07-kokuhaku-cosmetics-supervision",
    seoTitle: "河原田茉莉が日本テレビ系ドラマ『告白－25年目の秘密－』のコスメ監修を担当",
    seoDescription: "2026年7月11日放送開始の日本テレビ系ドラマ『告白－25年目の秘密－』で、株式会社UNFRAME代表の河原田茉莉がコスメ監修を担当しました。",
    date: "2026.07.11",
    categories: ["beauty"],
    title: "日本テレビ系ドラマ『告白－25年目の秘密－』のコスメ監修を担当しました",
    excerpt:
      "2026年7月11日に初回放送を迎えた日本テレビ系ドラマ『告白－25年目の秘密－』にて、株式会社UNFRAME代表・河原田茉莉がコスメ監修を担当しました。",
    content:
      "2026年7月11日に初回放送を迎えた日本テレビ系ドラマ『告白－25年目の秘密－』にて、株式会社UNFRAME代表・河原田茉莉がコスメ監修を担当しました。\n\n化粧品会社を舞台とする作品において、化粧品開発・ブランド企画・業界構造に関する専門知見をもとに、監修協力を行っています。\n\n作品の詳細は、日本テレビ公式サイトをご覧ください。\n\n公式ハッシュタグ：#土ドラ告白",
    image: "/images/news/kokuhaku-logo.jpg",
    source: {
      label: "日本テレビ『告白－25年目の秘密－』公式サイト",
      url: "https://www.ntv.co.jp/kokuhaku/",
    },
  },
  {
    id: "2026-05-yamano-lecture",
    seoTitle: "山野美容芸術短期大学で「美容福祉×AI」の特別授業",
    seoDescription: "UNFRAMEの河原田茉莉が山野美容芸術短期大学で、美容福祉とAIをテーマに90分の特別授業を行いました。授業内容と学生アンケートの結果を紹介します。",
    date: "2026.05.21",
    categories: ["beauty", "ai"],
    title: "山野美容芸術短期大学にて「美容福祉×AI」をテーマに特別授業を実施",
    excerpt:
      "「ボーダレス・ビューティ 制約を可能性に変える、美容福祉とAIの未来」をテーマに90分の特別授業を実施。回答者34名中32名が「美容福祉の見え方が変わった」と回答。",
    content:
      "2026年5月21日、山野美容芸術短期大学「美齢学演習 第6回」にて、特別授業「ボーダレス・ビューティ 制約を可能性に変える、美容福祉とAIの未来」を実施しました。\n\n化粧品開発者・薬剤師・AI講師としての経験をもとに、太田母斑の経験、カバーメイクとの出会い、化粧品開発の現場で得た知見、そしてAIによる感覚の言語化をテーマに、美容福祉のこれからについて講義しました。\n\n授業では、「隠す」ことを否定的に捉えるのではなく、本人が\"自分を取り戻す\"ための選択肢として捉え直す視点を提示。さらに、化粧品は成分や機能だけでなく、手に取った瞬間の感触、香り、心地よさといった\"体験\"によって価値が完成することを、開発現場の視点から伝えました。\n\n後半では、AIを「人に取って代わるもの」ではなく、「言葉にならない感覚を翻訳し、人の仕事を支える道具」として紹介。学生はAIを活用した体験を通じて、AI時代における美容福祉の人間的価値について考えました。\n\n授業後アンケートでは、回答者34名のうち32名が「美容福祉の見え方が変わった」と肯定的に回答。自由記述には、「隠すものではなく、自分を取り戻すものという言葉が印象に残った」「コンプレックスをマイナスなものだと思わない」「誰かが悩んでいるコンプレックスに寄り添える人間になりたい」などの声が寄せられました。\n\nまた、「人にしかできない仕事」として大事だと思ったものには、「安心できる場をつくること」「目を見て話すこと」「気持ちを汲むこと」が多く選ばれ、AI時代においても美容の現場に残る人間的な役割への理解が深まりました。\n\n「AIが整理や翻訳を担うほど、人は人にしかできない仕事に時間を使えるようになります。美容の仕事に残るのは、人と人が向き合う時間です。美容福祉は、人のボーダーを可能性に変える仕事だと考えています。」\n\n■ 実施概要\n講義名：ボーダレス・ビューティ 制約を可能性に変える、美容福祉とAIの未来\n実施日：2026年5月21日\n実施先：山野美容芸術短期大学 美齢学演習 第6回\n内容：美容福祉、カバーメイク、化粧品開発、AIによる感覚の言語化、人にしかできない仕事",
    image:
      "/images/news/yamano_lecture_main_3698f566.webp",
    images: [
      "/images/news/yamano_lecture_main_3698f566.webp",
      "/images/news/yamano_lecture_2_e5dea2d6.jpg",
      "/images/news/yamano_lecture_3_633190a3.jpg",
    ],
  },
  {
    id: "2026-04-reborn-beauty-summit",
    seoTitle: "化粧品選びとAI活用を解説｜Beauty & Mind Synergy Summit 2026",
    seoDescription: "UNFRAMEの河原田茉莉がBeauty & Mind Synergy Summit 2026に登壇。化粧品開発の経験をもとに、自分に合う化粧品の選び方と「美の設計図AI」を紹介しました。",
    date: "2026.04.14",
    categories: ["beauty", "ai"],
    title: "「Beauty & Mind Synergy Summit 2026」に登壇",
    excerpt:
      "化粧品開発の知見とAIを活かし、\"化粧品迷子\"を卒業する方法を紹介。13年以上の化粧品開発経験をもとに、自分に合う化粧品を選ぶための考え方と「美の設計図AI」を解説しました。",
    content:
      "2026年4月14日（火）にオンライン開催された「Beauty & Mind Synergy Summit 2026（リボーンビューティフェス2026）」に登壇しました。\n\n本イベントは、内側と外側から輝く「真の美」をテーマに、身体・心・食などさまざまな分野の専門家が登壇するオンラインサミットです。\n\n「美の設計図 ― もう化粧品に振り回されない！」をテーマに、13年以上の化粧品開発経験とAI活用の知見をもとに、自分に合う化粧品を選ぶための考え方を紹介しました。\n\n講演では、成分や口コミだけに頼るのではなく、香り・感触・心地よさなど、自分自身の感覚を大切にすることの重要性を解説。また、言葉にしづらい感覚をAIとの対話で整理する「美の設計図AI」についても紹介しました。\n\n「美の設計図AI」は、商品や成分の特徴を整理するだけでなく、使ったときの感覚や好みを記録し、自分だけの美容の基準をつくっていくためのAIツールです。\n\n自身の太田母斑の経験にも触れながら、「美容は\"こうあるべき\"という枠から自由になるための手段にもなる」とお話ししました。\n\n今後も、化粧品開発・薬学・AIを掛け合わせ、一人ひとりが自分に合う美容を選べるよう支援してまいります。\n\n■ 開催概要\nイベント名：Beauty & Mind Synergy Summit 2026\n通称：リボーンビューティフェス2026\n開催日：2026年4月14日（火）\n開催形式：オンライン\n登壇テーマ：美の設計図 ― もう化粧品に振り回されない！",
  },

  {
    id: "2025-12-construction-ai",
    date: "2025.12.18",
    categories: ["ai"],
    title: "工務店・建築業界向けのAI活用支援を開始しました",
    excerpt: "外構・エクステリアの現場で、お客さまへの説明や提案づくりにAIをどう役立てるか。初回の研修では、普段の業務に沿って使い方を紹介しました。",
    content: "2025年12月18日、外構・エクステリアを手がける企業で、GoogleのAIツールを使った実践研修を行いました。工務店・建築業界に向けたAI活用支援の最初の取り組みです。\n\nお客さまへの提案では、資料の中から必要な情報を探し、専門的な内容をわかりやすい言葉に置き換え、仕上がりのイメージを伝える場面があります。\n\n初回は、Geminiで提案書の構成を考える方法や、NotebookLMで自社資料をもとにお客さまへの説明を準備する方法を紹介しました。言葉だけでは伝わりにくいイメージを、画像を使って共有する方法も取り上げました。",
  },
  {
    id: "2025-12-imsi-branding",
    date: "2025.12.15",
    categories: ["beauty-ai"],
    title: "IMSI「AI×ブランディング講座」開講のお知らせ",
    excerpt:
      "創立30周年を迎える自然療法スクールにて、セラピスト向け「AI×ブランディング講座」を主宰します。",
    content:
      "創立30周年を迎える自然療法スクールにて、セラピスト向け「AI×ブランディング講座」を主宰することになりました。AIを活用したブランディング手法を、セラピストの皆様にお伝えします。",
  },
  {
    id: "2025-11-branding-lecture-1500",
    date: "2025.11.07",
    categories: ["beauty"],
    title: "日本電子計算株式会社でブランディング講演に登壇",
    excerpt:
      "日本電子計算株式会社で、ブランディングをテーマに約2時間の講演・対談を行いました。起業家としての経験を踏まえ、コーポレートブランディングとセルフブランディングについてお話ししました。",
    content:
      "日本電子計算株式会社でブランディング講演に登壇しました。起業家として今までの経験を踏まえ、ブランディングをどう捉えているかについて2時間ほど対談形式でお話しさせていただきました。参加者の女性比率が高く、取締役の方もいらっしゃったとのこと。感じたことは、個人から超大手まで、ブランディングの課題は同じだということ。コーポレートブランディングもセルフブランディングも根本は同じで、抽象度を上げると課題も似通ってきます。改めて、いろんなブランディングに関わることで見えてきたものがありました。",
  },
  {
    id: "2025-11-innovator-talk",
    date: "2025.11.01",
    categories: ["beauty-ai"],
    title: "残間光太郎さんと、美容ブランドの開発・AI活用・起業について対談しました",
    videos: [
      {label:"第1弾｜ブランディング成功の鍵（第1559回）", url:"https://www.youtube.com/watch?v=vDkcE8dBg-Q"},
      {label:"第2弾｜効率的なAI活用の鍵（第1560回）", url:"https://www.youtube.com/watch?v=DpdpOFCDwrE"},
      {label:"第3弾｜起業の原点と大切にしていること（第1561回）", url:"https://www.youtube.com/watch?v=hBIUDDmmoGQ"},
    ],
    excerpt:
      "残間光太郎さんとのイノベーター対談から、ブランディング、AIの活用、起業の原点をテーマにした動画3本をご紹介します。",
    content:
      "残間光太郎さんとのイノベーター対談に登壇しました。市場の変化のスピードが上がっているからこそ、大切な要素があると感じました。今年はブランディングを集中的に学んだ年であり、それをアウトプットできる貴重な機会になりました。こんな場を作っていただき感謝です。",
  },
  {
    id: "2025-11-mirai-ai",
    date: "2025.11.01",
    categories: ["ai"],
    title: "文科省認可スクール「未来AI学院」講師就任",
    excerpt:
      "文科省認可スクール「未来AI学院」の立ち上げサポート・講師として参画しました。",
    content:
      "文科省認可スクール「未来AI学院」の立ち上げサポート・講師として参画しました。AIリテラシーの普及と実践的なスキル習得を目指します。",
  },
  {
    id: "2025-09-care-ai",
    date: "2025.09.15",
    categories: ["ai"],
    title: "介護業界向けAI×マーケティング支援を開始",
    excerpt:
      "介護業界（支援事業者）向けに、AI×マーケティング支援サービスを開始しました。",
    content:
      "介護業界（支援事業者）向けに、AI×マーケティング支援サービスを開始しました。業界特有の課題に対して、AIとマーケティングの知見を組み合わせたソリューションを提供します。",
  },
];

const PUBLISHED_IDS = [
  "2025-12-construction-ai",
  "2025-12-imsi-branding",
  "2025-11-branding-lecture-1500",
  "2025-11-innovator-talk",
  "2025-11-mirai-ai",
  "2025-09-care-ai",

  "2026-12-digi-mado",
  "2026-12-moonshot-ai-program",
  "2026-12-aismiley-chatgpt-leader",
  "2026-07-kokuhaku-cosmetics-supervision",
  "2026-05-yamano-lecture",
  "2026-04-reborn-beauty-summit",
];

export const publishedNews = newsData
  .filter(item => PUBLISHED_IDS.includes(item.id))
  .map(item => ({
    ...item,
    thumbnail: item.image ?? item.release?.blocks.find(block => block.type === "figure")?.src
      ?? item.inlineFigures?.[0]?.src ?? item.images?.[0] ?? "/images/brand/unframe-news-white-gradient.svg",
  }));

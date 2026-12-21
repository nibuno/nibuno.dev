export type Link = { label: string; href: string; primary?: boolean };
export type Para = string | (string | { label: string; href: string })[];
export type ProjectScreenshot = {
  src: string; alt: string; width: number; height: number;
  /** スマホの幅で代わりに出す画像 */
  phone?: { src: string; width: number; height: number };
};
export type Project = {
  slug: string; name: string;
  /** 検索結果とタブに出す、ひとことの説明 */
  tagline: string;
  summary: string; stack: string; links: Link[];
  screenshot?: ProjectScreenshot;
  sections: { heading: string; paragraphs: Para[] }[];
};
export const projects: Project[] = [
  {
    slug: "emoemo", name: "emoemo", tagline: "かんたんemojiメーカー",
    summary: "SlackやDiscordで使う絵文字を、文字から作れます。動かしたり、コマ送りにしたりしてGIFにもできます。",
    stack: "React / TypeScript / Vite / Tailwind CSS / Canvas API / Cloudflare Workers",
    links: [{ label: "使ってみる", href: "https://nibuno.github.io/emoemo/", primary: true }, { label: "GitHub", href: "https://github.com/nibuno/emoemo" }],
    screenshot: {
      src: "/images/projects/emoemo.webp", width: 1600, height: 1414,
      alt: "emoemoの画面。「最高」と入力し、8種類の動きから「ぴょんぴょん」を選んでいる。Slackのライトテーマとダークテーマでの見え方も並ぶ。",
      phone: { src: "/images/projects/emoemo-phone.webp", width: 780, height: 1290 },
    },
    sections: [
      { heading: "自分でも作ってみたかった", paragraphs: [
        "Slackでは絵文字でリアクションすることが多く、作るアプリも自分で書いてみたくなりました。TypeScriptの勉強も兼ねています。",
        "最初はDjangoでバックエンドも書いていましたが、デプロイと運用の手軽さを考えて、フロントエンド中心の構成に切り替えました。" ] },
      { heading: "動きは8種類", paragraphs: [
        "ぴょんぴょん、ふるふる、ぺこり、すやすやなどから選べます。入力した言葉で全部の動きを見比べて、Slackのライトとダークの両方で見え方を確かめてから保存できます。",
        "「おまかせ」を押すと、言葉に合うフォントと色を提案します。動く文字では、動きも一緒に選びます。入力した文字を外部に送るのはこの時だけで、他はブラウザの中で完結します。" ] },
    ],
  },
  {
    slug: "yanakoto", name: "やなこと", tagline: "いやなことを捨てるアプリ",
    summary: "いやなことを紙に書いて、ごみ箱に捨てたり、燃やしたり、遠くに投げたりできます。捨て方は7種類あります。",
    stack: "HTML / CSS / JavaScript / three.js / Web Animations API / Web Audio API",
    links: [{ label: "使ってみる", href: "https://nibuno.github.io/yanakoto/", primary: true }, { label: "GitHub", href: "https://github.com/nibuno/yanakoto" }],
    screenshot: {
      src: "/images/projects/yanakoto.webp", width: 1600, height: 1010,
      alt: "やなことの画面。紙に「金曜17時の「至急」」と書いてあり、右に青いごみ箱、下に「丸めて捨てる」ボタンがある。",
      phone: { src: "/images/projects/yanakoto-phone.webp", width: 780, height: 1256 },
    },
    sections: [
      { heading: "捨て方を選ぶ", paragraphs: [
        "ごみ箱、シュレッダー、川、焚き火、海、宇宙、遠投から選べます。捨てた数はどの捨て方でも合わせて数えます。10個ごとに演出が出ます。",
        "捨てたあとの画面は画像にして共有できます。書いた内容は黒塗りにもできます。" ] },
      { heading: "書いた内容は残らない", paragraphs: [
        "書いた内容はどこにも保存しません。ブラウザに残るのは、捨てた数や音のオン・オフなどの設定だけです。" ] },
    ],
  },
  {
    slug: "simple-er", name: "SimpleER", tagline: "ER図エディタ",
    summary: "ブラウザでER図を描くツールです。線はテーブルを避けて自動で引かれ、配置は「整頓」を押すと揃います。",
    stack: "React / TypeScript / Vite",
    links: [{ label: "使ってみる", href: "https://nibuno.github.io/simple-er/", primary: true }, { label: "GitHub", href: "https://github.com/nibuno/simple-er" }],
    screenshot: { src: "/images/projects/er-after.webp", width: 1600, height: 1013, alt: "SimpleERの画面。イベント予約の4つのテーブルが、参照の線でつながって並んでいる。" },
    sections: [
      { heading: "線や配置に手間をかけない", paragraphs: [
        "カラムから参照先へドラッグすると、外部キーでつながります。user_idのような名前から、つなぐ候補を探すこともできます。",
        "テーブルとカラムには日本語の論理名を付けられ、物理名と切り替えて表示できます。" ] },
      { heading: "読み込みと書き出し", paragraphs: [
        "DDL、Mermaid、定義書（MarkdownとCSV）を読み込めて、同じ形式と画像で書き出せます。DDLはPostgreSQL、MySQL、SQLiteから選べます。",
        "図はブラウザの中に保存し、外部へは送りません。別の端末へ移すときはJSONファイルを使います。" ] },
    ],
  },
  {
    slug: "shisan", name: "Shisan", tagline: "ゆるい資産管理アプリ",
    summary: "住宅購入をきっかけに、家の資産を把握するために作りました。毎日の家計簿は手間なので、月末の残高だけを記録します。",
    stack: "Python / Django / Django Ninja / React / TypeScript",
    links: [{ label: "GitHub", href: "https://github.com/nibuno/shisan", primary: true }],
    screenshot: { src: "/images/projects/shisan.webp", width: 1600, height: 846, alt: "Shisanの総資産の画面。合計金額、前月との差、銀行とNISAの内訳、名義人ごとの金額が並ぶ（金額はサンプル）。" },
    sections: [
      { heading: "月末に残高を入れるだけ", paragraphs: [
        "銀行口座やNISAの残高を月に一度入力すると、全体の金額と内訳、月ごとの推移が分かります。同じ世帯の人とは、1つの記録を共有できます。" ] },
      { heading: "Django Styleguideを試した", paragraphs: [[
        "実際の案件で活かせないかと思い、", { label: "Django Styleguide", href: "https://github.com/HackSoftware/Django-Styleguide" },
        "に沿って、取得の処理をselectors、登録と更新の処理をservicesに分けています。この規模で分けるメリットはあまりないですが、分け方の1つとして参考になりました。" ]] },
    ],
  },
  {
    slug: "voice-input-tool", name: "Voice Input Tool", tagline: "Mac用の音声入力ツール",
    summary: "左Controlキーを押しながら話して、離すと、文字起こしした文章が入力中のアプリに貼り付けられます。Mac用です。",
    stack: "Python / Whisper / MLX / PyInstaller",
    links: [{ label: "ダウンロード", href: "https://github.com/nibuno/voice-input-tool/releases", primary: true }, { label: "使い方", href: "https://github.com/nibuno/voice-input-tool/blob/main/docs/local-whisper.md" }, { label: "GitHub", href: "https://github.com/nibuno/voice-input-tool" }],
    sections: [
      { heading: "Macの中で文字起こしする", paragraphs: [
        "初回にモデルをダウンロードすれば、あとはオフラインで使えます。OpenAI APIに切り替えることもできます。その場合はAPIキーと利用料金が必要で、録音中から音声をOpenAIへ送ります。" ] },
      { heading: "ネコチャン", paragraphs: [[
        "録音中、文字起こし中、貼り付け完了で、画面の隅のネコチャンの表情が変わります。しかまつさんの作品を使わせてもらっています。配布元は", { label: "README", href: "https://github.com/nibuno/voice-input-tool#ネコチャン" }, "に書いています。" ]] },
      { heading: "使う前に", paragraphs: [
        "ローカル版はApple Silicon搭載Mac、macOS 15以降で動きます。初回にマイク、アクセシビリティ、入力監視の許可が必要です。v0.1.0はAppleの公証を受けていないため、起動時に警告が出る場合があります。" ] },
    ],
  },
  {
    slug: "simple-canvas", name: "SimpleCanvas", tagline: "構成図とメモのキャンバス",
    summary: "構成図と、その構成にした理由を一緒に残すためのツールです。Mermaidのflowchartを貼り付けて描き始めることもできます。",
    stack: "React / TypeScript / Vite / SVG",
    links: [{ label: "使ってみる", href: "https://nibuno.github.io/simple-er/canvas/", primary: true }, { label: "GitHub", href: "https://github.com/nibuno/simple-er/tree/main/canvas" }],
    screenshot: { src: "/images/projects/canvas.webp", width: 1600, height: 1013, alt: "SimpleCanvasの画面。注文から通知までの構成図に、方針と、再試行についてのメモが付いている。" },
    sections: [
      { heading: "図のそばに理由を書く", paragraphs: [
        "図形ごとにメモを付けたり、余白に説明を書いたりできます。開くと「通知処理の設計」のサンプルが入っているので、そのまま触って試せます。" ] },
      { heading: "SimpleERとは別のアプリ", paragraphs: [[
        { label: "SimpleER", href: "/projects/simple-er/" }, "の姉妹ツールですが、画面も保存先も分けています。共同編集と画像の貼り付けはできません。" ]] },
    ],
  },
  {
    slug: "django-ninja-ulid", name: "django-ninja-ulid", tagline: "Django NinjaのULID対応ライブラリ",
    summary: "Django NinjaはULIDFieldをUUIDとして扱うため、26文字のULIDをそのままやり取りできるようにしました。アルファ版です。",
    stack: "Python / Django / Django Ninja / Pydantic",
    links: [{ label: "PyPI", href: "https://pypi.org/project/django-ninja-ulid/", primary: true }, { label: "日本語ドキュメント", href: "https://github.com/nibuno/django-ninja-ulid/blob/main/README.ja.md" }, { label: "GitHub", href: "https://github.com/nibuno/django-ninja-ulid" }],
    sections: [
      { heading: "型に指定するだけ", paragraphs: [
        "ApiULIDをスキーマの型に指定すると、入力を検証して、PythonではULIDオブジェクトとして扱えます。返すときは大文字の文字列になります。",
        "Djangoのモデルからレスポンスのスキーマを生成する機能もあります。IDの生成と保存は、python-ulidとpython-ulid-djangoに任せています。" ] },
    ],
  },
];
/** トップで大きく見せるのはemoemoだけ */
export const mainProject = projects[0];
export const otherProjects = projects.slice(1);

/** 詳細ページは作らず、一覧から直接リンクするもの */
export type SmallProject = { name: string; description: string; href: string };
export const smallProjects: { heading: string; items: SmallProject[] }[] = [
  {
    heading: "もっと小さなツール",
    items: [
      { name: "ひどりん", description: "候補の日付を10個まで選ぶと、その中から1日を適当に決めます。", href: "https://nibuno.github.io/hidorin/" },
      { name: "縦書きツール", description: "入力した文字を縦書きにします。数字は漢数字にもできます。", href: "https://nibuno.github.io/tategaki/" },
    ],
  },
  {
    heading: "開発中・試作",
    items: [
      { name: "PDF Presenter Pacemaker", description: "PDFで発表する人のためのデスクトップアプリ。時間の進みをうさぎ、スライドの進みをかめで表示します。", href: "https://github.com/nibuno/ppp" },
      { name: "Paper PDF", description: "技術書のPDFに線や付箋、メモを残せるMac用アプリ。元のPDFは変更しません。", href: "https://github.com/nibuno/paper-pdf" },
      { name: "Serpentine", description: "型を付けたPythonの一部をCに変換し、実行ファイルにするコンパイラ。", href: "https://github.com/nibuno/serpentine" },
      { name: "Don’t Grill Me", description: "コーディングエージェントからの質問を、ブラウザの1画面でまとめて答えられるようにするMCPサーバー。", href: "https://github.com/nibuno/dont-grill-me" },
    ],
  },
];

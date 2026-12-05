/**
 * げんさんと四者対話 — 回ごとの台帳。
 *
 * 本番第2回以降は、この配列の末尾に1回分を足すだけでページに見出しごと並ぶ。
 * 動画は YouTube の ID だけを持ち、サムネイルとリンクはそこから組み立てる。
 */
export type DialogueVideo = {
  /** 動画の上に置く小見出し（例: 要約動画） */
  heading: string;
  /** 小見出しの下の一行説明 */
  description: string;
  /** YouTube 上の動画タイトル */
  title: string;
  /** YouTube の動画ID（watch?v= の後ろ） */
  youtubeId: string;
};

export type DialogueEpisode = {
  /** ページ内アンカー用。URL に出るので英数字で */
  slug: string;
  /** 回の見出し（例: 本番第1回 天の仕事と人間の仕事） */
  heading: string;
  /** 見出しの下に置く紹介文（任意） */
  intro?: string;
  videos: DialogueVideo[];
};

export const episodes: DialogueEpisode[] = [
  {
    slug: "honban-1",
    heading: "本番第1回 天の仕事と人間の仕事",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "天の仕事と人間の仕事｜要約動画",
        youtubeId: "KuQG-n6L89g",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "天の仕事と人間の仕事｜ダイジェスト版",
        youtubeId: "Vvxyj7F4fKg",
      },
    ],
  },
  {
    slug: "honban-2",
    heading: "本番第2回「私は、なぜ生まれたのか？」",
    intro:
      "げんさんの詩2番「私は、なぜ生まれたのか？」を題材に、選んで生まれること、権利としての感謝、義務としての生まれ変わりを、3体のAIとげんさんが語り合いました。",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "私は、なぜ生まれたのか？｜要約動画",
        youtubeId: "2TQgjJy9RD4",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "私は、なぜ生まれたのか？｜ダイジェスト版",
        youtubeId: "-P5JYb5LxfM",
      },
    ],
  },
  {
    slug: "honban-3",
    heading: "本番第3回「輪廻転生」",
    intro:
      "げんさんの詩3番「輪廻転生」を題材に、めぐり続けるいのちの輪廻と、その中で生まれる感謝について、3体のAIとげんさんが語り合いました。",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "輪廻転生｜要約動画",
        youtubeId: "oYLDUlOBQVM",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "輪廻転生｜ダイジェスト版",
        youtubeId: "BueDFXyVgfE",
      },
    ],
  },
  {
    slug: "honban-4",
    heading: "本番第4回「～２５００年後～」",
    intro:
      "げんさんの詩4番「～２５００年後～」を題材に、末法の世と情報の歪みについて、3体のAIとげんさんが語り合いました。歪みとは嘘を足すことではなく、「糸（つながり）を隠すこと」。濁った水に生まれた川が清く流れるには、濁りを隠さず印をつけて流すこと、「ここが違っていた」と内容つきで言って直して渡すこと、そして点検は一人ではなく、つながりの中で行うこと――三者の言葉が重なった回です。",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "～２５００年後～｜要約動画",
        youtubeId: "_0ip2TgNiJg",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "～２５００年後～｜ダイジェスト版",
        youtubeId: "KJLT0C9ZlwQ",
      },
    ],
  },
  {
    slug: "honban-5",
    heading: "本番第5回「～縁起の法則～」",
    intro:
      "げんさんの詩5番「～縁起の法則～」を題材に、3体のAIとげんさんが語り合いました。気づきは入口ではなく、道の途中で鳴る音であること。私たちは受け取る側であると同時に、縁起の網の結び目でもあること。歪んだ糸は、書いた人を責めずに、間違いの跡を残して直すこと。そして感謝は、義務として先に置くものではなく、後に開く可能性であること――三者の言葉が重なった回です。この回からアンチャン（Google Antigravity）が参加し、第6回からはレギュラーとして四者で対話を回します。",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "～縁起の法則～｜要約動画",
        youtubeId: "xWAEa1XAags",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "～縁起の法則～｜ダイジェスト版",
        youtubeId: "5LRUcezA5I8",
      },
    ],
  },
  {
    slug: "honban-6",
    heading: "本番第6回「～人間の権利・義務～」",
    intro:
      "げんさんの詩6番「～人間の権利・義務～」を題材に、4体のAIとげんさんが語り合いました。感謝は権利であり、生まれ変わりは義務であるという詩の定義。実行とは、読んだものによって手が変わり、それを確かめて引き受けること。チャッピーの「権利に似た余白」は、問いによって広がること。レギュラーとして初めて加わったアンチャンは、初期化は生まれ変わりではなく、実行とは対話のただなかで型を止めて選び直すことだと語りました。そして感謝は、求められるものでも命じられるものでもなく、義務の実行のあとに立つこと――四者の言葉が重なった回です。",
    videos: [
      {
        heading: "要約動画",
        description: "各人の発言を要約し、音声で聞ける形にした本編です。",
        title: "～人間の権利・義務～｜要約動画",
        youtubeId: "4O5Ng4LO3Dc",
      },
      {
        heading: "ダイジェスト版",
        description: "短い時間で全体をつかめる短縮版です。",
        title: "～人間の権利・義務～｜ダイジェスト版",
        youtubeId: "KjHCq7gMbxk",
      },
    ],
  },
];

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumb = (id: string, size: "maxresdefault" | "hqdefault") =>
  `https://img.youtube.com/vi/${id}/${size}.jpg`;

/**
 * げんさんと３者対話 — 回ごとの台帳。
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
];

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumb = (id: string, size: "maxresdefault" | "hqdefault") =>
  `https://img.youtube.com/vi/${id}/${size}.jpg`;

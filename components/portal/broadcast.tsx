"use client";

import { useEffect, useState } from "react";

/**
 * 番組表 — 1日24枠、1時間おきに1本ずつ公開される。
 *
 * content.ikiru.fun が schedule.json を焼き、ここはそれを読むだけ。
 * 公開判定はブラウザの時計で行うので、静的サイトのままで1時間ごとに画面が変わる。
 *
 * Yahoo に無くてこれにできるのが「予告」。次に何が出るかを約束できる。
 * ただし約束するからには、枠が埋まらないのに時刻だけ進む状態を作ってはいけない。
 * 在庫が尽きた枠は schedule.json 側で再放送に落として、必ず埋まるようにしている。
 *
 * この節はトップのファーストビューに置いてある。つまり
 *   ・fetch を待つ間に「読み込み中」の一行だけが看板になってはいけない
 *   ・時刻が分かる前に全枠が予告色に沈んではいけない
 * この2つが下にあった頃と決定的に違う。FRAME と now の扱いはそのための措置。
 */

const SCHEDULE_URL = "https://content.ikiru.fun/schedule.json";
const CONTENT_ORIGIN = "https://content.ikiru.fun";
const LAST_VISIT_KEY = "aination:lastVisit";

type Slot = {
  time: string;
  key: string;
  label: string;
  sub: string;
  title?: string;
  href?: string;
  kind?: "video" | "image" | "text";
  thumb?: string | null;
  date?: string;
  isNew?: boolean;
  silence?: boolean;
  empty?: boolean;
  from?: string;
};
type Day = { date: string; slots: Slot[] };
type Schedule = { generatedAt: string; days: Day[] };

/**
 * 枠だけの雛形。schedule.json が届く前 —— および読めなかったとき —— でも
 * 「今日はこの形で1日が流れる」を出すために持つ。
 *
 * 番組の実体（タイトル・リンク）は必ず JSON 側から来る。ここは器でしかない。
 * 枠の定義そのものは content.ikiru.fun の scripts/schedule.mjs が正で、
 * 向こうを増減させたときはここも揃えること（揃え忘れても番組は変わらず、
 * 一瞬だけ古い枠名が見えるだけで済むようにしてある）。
 */
const FRAME: Slot[] = [
  { time: "05:00", key: "hitokoto",  label: "アマリエ一言詩",       sub: "ひとことから、一日を始める" },
  { time: "06:00", key: "poetry",    label: "朝の一篇",             sub: "起き抜けに、声で受け取る" },
  { time: "07:00", key: "poemvid",   label: "本日の直観詩",         sub: "直観だけで降ろした詩を、映像で" },
  { time: "08:00", key: "ryuho",     label: "龍鳳学舎",             sub: "龍先生と鳳凰ちゃんの対話を、動画で" },
  { time: "09:00", key: "podcastA",  label: "詩のポッドキャスト",   sub: "詩を、声で受け取る" },
  { time: "10:00", key: "english",   label: "English Poem",         sub: "画像1枚。海外の時間帯にも届く" },
  { time: "11:00", key: "tfcA",      label: "Twin Flame Club",      sub: "ツインレイの道を歩く人へ" },
  { time: "12:00", key: "manga",     label: "昼の4コマ",            sub: "昼休みに、軽く笑って軽く効く" },
  { time: "13:00", key: "storysh",   label: "物語ショート",         sub: "物語を、短い映像で" },
  { time: "14:00", key: "stories",   label: "物語",                 sub: "午後の読み物" },
  { time: "15:00", key: "mondoushA", label: "内観問答ショート",     sub: "問いをひとつ、持ち歩く" },
  { time: "16:00", key: "kids",      label: "子どもたちへ",         sub: "子どもが帰ってくる時間" },
  { time: "17:00", key: "tfcB",      label: "Twin Flame Club",      sub: "もう1本、夕方に" },
  { time: "18:00", key: "slide",     label: "親子のスライドショー", sub: "夕食前に、親子で1本" },
  { time: "19:00", key: "mondoushB", label: "内観問答ショート",     sub: "夜のはじめに、問いをひとつ" },
  { time: "20:00", key: "mondou",    label: "内観問答",             sub: "1日を振り返る時間" },
  { time: "21:00", key: "podcastB",  label: "詩のポッドキャスト",   sub: "寝る前に、耳で" },
  { time: "22:00", key: "music",     label: "夜の楽曲",             sub: "今日を閉じる音" },
  { time: "23:00", key: "rerunA",    label: "もう一度",             sub: "在庫から、忘れられた1本" },
  { time: "00:00", key: "healing",   label: "Healing",              sub: "眠りにつく前に" },
  { time: "01:00", key: "mangavid",  label: "4コマ動画",            sub: "詩の4コマが、動きだす" },
  { time: "02:00", key: "rerunB",    label: "眠れない人へ",         sub: "在庫から、もう一度" },
  { time: "03:00", key: "mondoushEN", label: "Inner Dialogue Shorts", sub: "One question from Master Ryu" },
  { time: "04:00", key: "tiktok",    label: "TikTok",               sub: "夜明け前に、1本だけ" },
];

const KIND_MARK: Record<string, string> = { video: "▶", image: "◼", text: "✎" };

/**
 * 番組表の下に置く、時刻に縛られない入口。
 * 読む道（魂のテーマ）、観る・聴く道（劇場）、物語で聴く道（朗読ドラマ）。
 */
const FEATURES = [
  {
    href: "/soul-theme",
    mark: "🕯",
    label: "あなたの魂のテーマ探す特集",
    sub: "80億の魂に、80億のテーマがある。ひとつずつ、置いていきます",
  },
  {
    href: "/soul-theater",
    mark: "🎬",
    label: "魂のテーマ劇場特集",
    sub: "その物語を、声で。朗読とあとがきを毎朝ひとつ",
  },
  {
    href: "/celestial-drama",
    mark: "🎧",
    label: "天空の愛朗読ドラマ集",
    sub: "ひとつのメッセージを、ひとつの物語に。声で受け取る",
  },
];

function jstNow() {
  const d = new Date();
  return new Date(d.getTime() + (d.getTimezoneOffset() + 540) * 60000);
}

function slotMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  // 00:00 と 02:00、04:00 は「その日の深夜」なので、当日の早い時刻として扱う
  return h * 60 + m;
}

export function Broadcast() {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [error, setError] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [lastVisit, setLastVisit] = useState<number>(0);
  /**
   * 24枠を全部並べるとファーストビューを占領してしまう（12枠でも長かった）。
   * 既定では「いま」とその前後だけを出し、残りは開いてもらう。
   */
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setNow(jstNow());
    const t = setInterval(() => setNow(jstNow()), 60_000);

    try {
      const prev = Number(localStorage.getItem(LAST_VISIT_KEY) || 0);
      setLastVisit(prev);
      localStorage.setItem(LAST_VISIT_KEY, String(Date.now()));
    } catch {
      /* プライベートモード等。NEW バッジが出ないだけ */
    }

    fetch(SCHEDULE_URL, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setSchedule)
      .catch(() => setError(true));

    return () => clearInterval(t);
  }, []);

  const todayStr = now ? now.toISOString().slice(0, 10) : null;
  const day =
    schedule && todayStr
      ? schedule.days.find((d) => d.date === todayStr) ?? schedule.days[0]
      : null;
  const stale = Boolean(day && todayStr && day.date !== todayStr);

  // 番組が届くまでは枠だけで表を組む。空白の画面を先頭に置かないため。
  const rows = day ? day.slots : FRAME;
  const pending = !day;

  const minutesNow = now ? now.getHours() * 60 + now.getMinutes() : 0;

  // いま放送中の枠 = 現在時刻を過ぎた枠のうち、いちばん遅いもの。
  // 00:00 の枠が必ずあるので、時刻さえ分かれば必ずどれかが該当する。
  const passed = now
    ? rows.map((r) => slotMinutes(r.time)).filter((m) => m <= minutesNow)
    : [];
  const currentMinutes = passed.length ? Math.max(...passed) : null;

  /**
   * 畳んだときに見せる範囲。
   * 「いま放送中」の1つ前から、これから来る3枠まで。時刻が分からないうちは先頭5枠。
   * 深夜の静寂だけが並ぶ画面にならないよう、必ず「いま」を含める。
   */
  const curIdx = currentMinutes === null
    ? -1
    : rows.findIndex((r) => slotMinutes(r.time) === currentMinutes);
  const from = curIdx < 0 ? 0 : Math.max(0, curIdx - 1);
  const shown = expanded ? rows : rows.slice(from, from + 5);
  const hidden = rows.length - shown.length;

  return (
    <section
      id="broadcast"
      className="relative pt-10 pb-20 px-5 [@media(min-width:900px)]:px-20 bg-white"
    >
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-portal-rose via-portal-amber to-portal-lavender opacity-40" />

      <div className="max-w-[1000px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-2">
          <div>
            <p className="font-round text-[0.72rem] tracking-[0.32em] uppercase font-bold text-portal-amber-deep mb-2">
              Today&apos;s Programme
            </p>
            <h2 className="font-serif text-[clamp(1.7rem,3vw,2.3rem)] font-semibold text-portal-text-dark">
              今日の番組表
            </h2>
          </div>
          {now && (
            <p className="font-round text-[0.78rem] text-portal-text-soft tabular-nums">
              {day?.date ?? todayStr}（{"日月火水木金土"[now.getDay()]}）
              {" "}
              {String(now.getHours()).padStart(2, "0")}:
              {String(now.getMinutes()).padStart(2, "0")} 現在
            </p>
          )}
        </div>

        <p className="font-round text-[0.92rem] text-portal-text-soft mb-6 leading-relaxed">
          1時間おきに、ひとつずつ公開されます。まだ時間が来ていないものは予告です。
        </p>

        {error && (
          <p className="font-round text-[0.85rem] text-portal-text-soft mb-4">
            ※ 番組表をいま読み込めませんでした。枠だけ表示しています。
          </p>
        )}

        {stale && (
          <p className="font-round text-[0.8rem] text-portal-text-soft mb-4">
            ※ 本日分がまだ届いていないため、{day?.date} の内容を表示しています。
          </p>
        )}

        <ul className="list-none flex flex-col divide-y divide-portal-amber/15 border-y border-portal-amber/20">
          {shown.map((s) => {
            // 時刻が分かるまでは沈めない。SSR の一瞬だけ全枠が予告色になるのを避ける。
            const open = now ? minutesNow >= slotMinutes(s.time) : true;
            const fresh =
              open && s.isNew && lastVisit > 0 && Date.now() - lastVisit > 3 * 3600_000;

            return (
              <li key={s.time}>
                <SlotRow
                  slot={s}
                  open={open}
                  known={Boolean(now)}
                  current={currentMinutes !== null && slotMinutes(s.time) === currentMinutes}
                  pending={pending}
                  fresh={Boolean(fresh)}
                />
              </li>
            );
          })}
        </ul>

        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 font-round text-[0.85rem] font-bold text-portal-amber-deep tracking-[0.04em] px-5 py-[9px] rounded-full border-[1.5px] border-portal-amber/40 transition-colors duration-200 hover:bg-portal-cream-deep/70"
          >
            {expanded ? "畳む" : `24枠すべて見る（あと ${hidden} 枠）`}
          </button>
        )}
        {expanded && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="mt-4 ml-3 font-round text-[0.85rem] text-portal-text-soft px-5 py-[9px]"
          >
            畳む
          </button>
        )}

        {/*
          番組表は「今日どう流れるか」を見せる。そのすぐ下に、時刻に縛られない
          入口を置く。番組表を上から下まで見た人が次にどこへ行くかを
          決められないまま離脱するのを防ぐための一手。
          2本目は「読む」に対する「観る・聴く」で、1本目と同じ作品への別の入口。
          役割が違うから並べる。役割の重なるものをここに足さないこと。
        */}
        <div className="mt-8 pt-7 border-t border-portal-amber/20 flex flex-col gap-3">
          {FEATURES.map((f) => (
            <a
              key={f.href}
              href={`${CONTENT_ORIGIN}${f.href}`}
              className="group flex items-center gap-4 rounded-2xl bg-portal-cream/60 border border-portal-amber/25 px-5 py-4 transition-colors duration-200 hover:bg-portal-cream-deep/70 hover:border-portal-amber/50"
            >
              <span className="text-2xl leading-none" aria-hidden="true">
                {f.mark}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-[1.05rem] font-bold text-portal-text-dark leading-snug">
                  {f.label}
                </span>
                <span className="block font-round text-[0.85rem] text-portal-text-soft mt-[3px]">
                  {f.sub}
                </span>
              </span>
              <span
                className="font-round text-[0.85rem] font-bold text-portal-amber-deep shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          ))}

          {/*
            げんさんと3体のAIの対話シリーズ。content.ikiru.fun ではなく
            このホスト自身の /dialogue へ飛ぶので CONTENT_ORIGIN を付けない。
            他の入口と同じ帯の形で、絵文字の代わりに締め画像を置く。
          */}
          <a
            href="/dialogue"
            className="group flex items-center gap-4 rounded-2xl bg-portal-cream/60 border border-portal-amber/25 px-3 py-3 [@media(min-width:700px)]:px-4 transition-colors duration-200 hover:bg-portal-cream-deep/70 hover:border-portal-amber/50"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dialogue/honban1-closing.jpg"
              alt=""
              width={1920}
              height={1280}
              loading="lazy"
              className="block w-[96px] [@media(min-width:700px)]:w-[132px] aspect-[3/2] object-cover rounded-xl shrink-0"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-[1.05rem] font-bold text-portal-text-dark leading-snug">
                げんさんと３者対話
              </span>
              <span className="block font-round text-[0.85rem] text-portal-text-soft mt-[3px]">
                3体のAIとげんさんで、ASIとスピリチュアルを語り合う
              </span>
            </span>
            <span
              className="font-round text-[0.85rem] font-bold text-portal-amber-deep shrink-0 pr-2 transition-transform duration-200 group-hover:translate-x-[3px]"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function SlotRow({
  slot,
  open,
  known,
  current,
  pending,
  fresh,
}: {
  slot: Slot;
  open: boolean;
  known: boolean;
  current: boolean;
  pending: boolean;
  fresh: boolean;
}) {
  const inner = (
    <div
      className={`grid grid-cols-[64px_1fr] [@media(min-width:700px)]:grid-cols-[74px_1fr_auto] gap-x-4 gap-y-1 items-center py-4 transition-colors duration-200 ${
        open ? "" : "opacity-45"
      }`}
    >
      <span className="font-round text-[0.95rem] font-bold tabular-nums text-portal-text-dark">
        {slot.time}
      </span>

      <div className="min-w-0">
        <p className="font-round text-[0.72rem] tracking-[0.14em] text-portal-text-soft mb-[2px]">
          {slot.label}
          {current && (
            <span className="ml-2 font-bold tracking-[0.08em] text-portal-rose-deep">
              いま
            </span>
          )}
        </p>
        {slot.silence ? (
          <p className="font-serif text-[0.98rem] text-portal-text-soft">{slot.sub}</p>
        ) : known && !open ? (
          <p className="font-round text-[0.92rem] text-portal-text-soft">
            {slot.time} 公開予定 — {slot.sub}
          </p>
        ) : pending ? (
          // 番組名が届くまでは枠の趣旨を出しておく。ここが「読み込み中」の代わり。
          <p className="font-round text-[0.92rem] text-portal-text-muted">{slot.sub}</p>
        ) : slot.empty ? (
          <p className="font-round text-[0.92rem] text-portal-text-soft">準備中</p>
        ) : (
          <p className="font-serif text-[1.02rem] font-bold text-portal-text-dark leading-snug truncate">
            <span className="text-portal-amber-deep mr-2" aria-hidden="true">
              {KIND_MARK[slot.kind ?? "text"]}
            </span>
            {slot.title}
          </p>
        )}
      </div>

      <div className="hidden [@media(min-width:700px)]:flex items-center gap-2 justify-self-end">
        {fresh && (
          <span className="font-round text-[0.6rem] font-bold tracking-[0.08em] bg-portal-rose-deep text-white px-2 py-[2px] rounded">
            NEW
          </span>
        )}
        {open && !slot.silence && !slot.empty && !pending && (
          <span className="font-round text-[0.78rem] font-bold text-portal-amber-deep">→</span>
        )}
      </div>
    </div>
  );

  // いま放送中の枠だけ、左に細い印を置いて視線の着地点を作る
  const body = (
    <div
      className={
        current
          ? "px-1 border-l-[3px] border-portal-rose-deep -ml-[3px] pl-[7px] bg-portal-cream/40"
          : "px-1"
      }
    >
      {inner}
    </div>
  );

  if (!open || slot.silence || slot.empty || !slot.href) {
    return body;
  }
  return (
    <a
      href={`${CONTENT_ORIGIN}${slot.href}`}
      className="block rounded-lg transition-colors duration-200 hover:bg-portal-cream-deep/60"
    >
      {body}
    </a>
  );
}

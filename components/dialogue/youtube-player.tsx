"use client";

import { useState } from "react";
import { YoutubeThumb } from "./youtube-thumb";

/**
 * YouTube を1クリックで再生する。
 *
 * はじめはサムネイルだけを置き、押されたときに iframe を差し込んで autoplay で始める。
 * 押した1回がそのまま再生になるので、YouTube の再生ボタンをもう一度押す必要がない。
 *
 * iframe は1つでも YouTube のスクリプトを丸ごと読むので、最初から置くとページが重くなる。
 * ここでは押されるまで何も読まない。
 *
 * 魂のテーマ劇場・天空の愛朗読ドラマ集と同じ、サイトを離れずその場で再生する作り。
 */
export function YoutubePlayer({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative w-full aspect-video bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${title} を再生`}
      className="group/play relative block w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portal-amber-deep"
    >
      <YoutubeThumb id={id} alt={title} />
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="flex items-center justify-center w-16 h-16 rounded-full bg-black/55 text-white text-2xl pl-1 transition-transform duration-200 group-hover/play:scale-110">
          ▶
        </span>
      </span>
    </button>
  );
}

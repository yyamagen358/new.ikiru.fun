"use client";

import { useState } from "react";
import { youtubeThumb } from "./dialogue-data";

/**
 * YouTube のサムネイル。高画質版（maxresdefault）が無い動画は 404 になるので、
 * そのときだけ必ず存在する hqdefault に落とす。
 */
export function YoutubeThumb({ id, alt }: { id: string; alt: string }) {
  const [fallback, setFallback] = useState(false);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={youtubeThumb(id, fallback ? "hqdefault" : "maxresdefault")}
      alt={alt}
      width={1280}
      height={720}
      loading="lazy"
      onError={() => {
        if (!fallback) setFallback(true);
      }}
      className="block w-full aspect-video object-cover"
    />
  );
}

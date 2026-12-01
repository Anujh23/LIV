"use client";

import { useState } from "react";
import Image from "next/image";

type Props = { src: string; poster: string; title: string };

export default function VideoPlayer({ src, poster, title }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden border border-line bg-ink">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          preload="none"
          className="h-full w-full object-cover"
          aria-label={title}
        />
      ) : (
        <>
          <Image src={poster} alt="" fill unoptimized className="object-cover" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play film: ${title}`}
            className="label absolute bottom-0 left-0 flex min-h-11 items-center gap-3 bg-ink px-5 py-3 text-paper transition-colors hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="inline-block h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-gold"
            />
            Play film
          </button>
        </>
      )}
    </div>
  );
}

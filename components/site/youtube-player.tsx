"use client"

import { useState } from "react"
import Image from "next/image"

import { Icon } from "@/components/site/icon"

export function YouTubePlayer({
  videoId,
  title,
  poster,
}: {
  videoId: string
  title: string
  poster: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy-900 lg:rounded-[28px]">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex size-full cursor-pointer items-center justify-center outline-none"
        >
          <Image
            src={poster}
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1248px) 1200px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-navy-900/45" />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-primary shadow-[0_16px_40px_rgb(0_0_0/0.3)] transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-white sm:size-[104px]">
            <Icon name="play-navy" size={40} className="size-7 sm:size-10" />
          </span>
        </button>
      )}
    </div>
  )
}

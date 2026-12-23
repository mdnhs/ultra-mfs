import type { Metadata } from "next"

import { Cta } from "@/components/sections/cta"
import { Icon } from "@/components/site/icon"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"
import { YouTubePlayer } from "@/components/site/youtube-player"

const description = "Watch our video to see how the Ultra MFS Group team works."

const videoId = "NNy-YafhULY"

export const metadata: Metadata = {
  title: "Video — Ultra MFS Group",
  description,
}

export default function VideoPage() {
  return (
    <>
      <PageHero
        title="Video"
        description={description}
        image="/images/hero.png"
      />

      <Section className="bg-background">
        <div className="flex flex-col items-center gap-10 lg:gap-14">
          <SectionHeader
            align="center"
            eyebrow="Video"
            title="See how we work"
          />
          <YouTubePlayer
            videoId={videoId}
            title="See how we work"
            poster="/images/about.png"
          />
          <p className="flex items-center gap-3 text-sm leading-normal font-medium text-muted-foreground">
            <Icon name="play-gold" size={20} />
            <span className="wrap-anywhere">
              Embedded from YouTube · youtube.com/embed/{videoId}
            </span>
          </p>
        </div>
      </Section>

      <Cta />
    </>
  )
}

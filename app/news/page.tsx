import type { Metadata } from "next"
import { Suspense } from "react"

import { Cta } from "@/components/sections/cta"
import { NewsPosts } from "@/components/sections/news-posts"
import { PageHero } from "@/components/site/page-hero"

const description =
  "Updates, order photo sets and offers from the Ultra MFS Group team."

export const metadata: Metadata = {
  title: "News — Ultra MFS Group",
  description,
}

export default function NewsPage() {
  return (
    <>
      <PageHero
        title="News"
        description={description}
        image="/images/hero.png"
      />
      <Suspense>
        <NewsPosts />
      </Suspense>
      <Cta />
    </>
  )
}

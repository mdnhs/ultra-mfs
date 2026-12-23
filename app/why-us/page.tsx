import type { Metadata } from "next"

import { Cta } from "@/components/sections/cta"
import { Leaderboard } from "@/components/sections/leaderboard"
import { WhyFeatures } from "@/components/sections/why-features"
import { PageHero } from "@/components/site/page-hero"

const description =
  "The lowest price for the best service in the industry — and a service door that’s open 24/7."

export const metadata: Metadata = {
  title: "Why Us — Ultra MFS Group",
  description,
}

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        title="Why Choose Us"
        crumb="Why Us"
        description={description}
        image="/images/service-inspection.png"
      />
      <WhyFeatures />
      <Leaderboard />
      <Cta className="lg:pt-[120px]" />
    </>
  )
}

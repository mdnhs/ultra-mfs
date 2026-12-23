import type { Metadata } from "next"

import { Cta } from "@/components/sections/cta"
import { PricingPlans } from "@/components/sections/pricing-plans"
import { PageHero } from "@/components/site/page-hero"

const description =
  "The lowest cost in the industry — start with free trial orders, then save 50% in your first month."

export const metadata: Metadata = {
  title: "Pricing — Ultra MFS Group",
  description,
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        description={description}
        image="/images/developer.png"
      />
      <PricingPlans />
      <Cta />
    </>
  )
}

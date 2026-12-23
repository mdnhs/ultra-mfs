import type { Metadata } from "next"
import Image from "next/image"

import { cn } from "@/lib/utils"
import { Cta } from "@/components/sections/cta"
import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const description =
  "Try our service free, then save 50% on grass cut and snow removal orders in your first month."

export const metadata: Metadata = {
  title: "Special Offer — Ultra MFS Group",
  description,
}

const offers = [
  {
    headline: "10 FREE",
    text: "Grass cut or snow removal orders",
    icon: "gift",
    highlight: true,
  },
  {
    headline: "50% OFF",
    text: "All grass cut & snow removal orders for your first month",
    icon: "percent",
    highlight: false,
  },
]

export default function OfferPage() {
  return (
    <>
      <PageHero
        title="Special Offer"
        crumb="Offer"
        description={description}
        image="/images/service-grasscut.png"
      />

      <Section containerClassName="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="relative h-64 sm:h-[440px] lg:w-[520px] lg:shrink-0">
          <Image
            src="/images/special-offer.png"
            alt="Special offer sticker"
            fill
            loading="eager"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="rounded-3xl object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
          <SectionHeader
            eyebrow="Special Offer"
            title="Try us free — then save 50%"
            description="We offer the lowest rates and a 24/7 service desk. See the quality for yourself before you commit."
          />
          <ul className="grid w-full gap-4 sm:grid-cols-2">
            {offers.map((offer) => (
              <li
                key={offer.headline}
                className={cn(
                  "flex flex-col items-start gap-3.5 rounded-[20px] p-7",
                  offer.highlight
                    ? "bg-navy-900 text-white"
                    : "border border-gold-100 bg-gold-50"
                )}
              >
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-xl",
                    offer.highlight ? "bg-navy-800" : "bg-white"
                  )}
                >
                  <Icon name={offer.icon} size={24} />
                </span>
                <h3
                  className={cn(
                    "text-[44px] leading-[1.15] font-extrabold tracking-[-0.015em]",
                    offer.highlight && "text-gold-300"
                  )}
                >
                  {offer.headline}
                </h3>
                <p
                  className={cn(
                    "text-base leading-[1.65]",
                    !offer.highlight && "text-muted-foreground"
                  )}
                >
                  {offer.text}
                </p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/contact">
            Claim This Offer
            <Icon name="arrow-right-navy" size={18} />
          </ButtonLink>
        </div>
      </Section>

      <Cta />
    </>
  )
}

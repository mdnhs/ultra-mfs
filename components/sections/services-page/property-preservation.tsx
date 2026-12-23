import Image from "next/image"

import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"
import { Badge } from "@/components/ui/badge"

const platforms = [
  "Safeguard",
  "M&M",
  "MCS",
  "LPS",
  "AFAS",
  "MSI",
  "In-Field Express",
  "Cyprexx",
]

export function PropertyPreservation() {
  return (
    <Section
      id="property-preservation"
      containerClassName="flex flex-col items-center gap-12 lg:flex-row lg:gap-20"
    >
      <div className="relative h-[360px] w-full lg:h-[520px] lg:w-[45%] lg:shrink-0">
        <Image
          src="/images/services-preservation.png"
          alt="Lawn mower cutting grass"
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          className="rounded-3xl object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
        <SectionHeader
          eyebrow="Property Preservation"
          title="Offshore work-order updating for US clients"
          description="We update property preservation work orders for US clients and adapt to each client’s own methods and requirements."
        />
        <h3 className="text-xl leading-[1.35] font-bold">
          Platforms we work in
        </h3>
        <ul className="flex flex-wrap gap-2.5">
          {platforms.map((platform) => (
            <li key={platform}>
              <Badge
                variant="outline"
                className="h-auto bg-white px-4 py-[9px] text-sm leading-normal font-semibold"
              >
                {platform}
              </Badge>
            </li>
          ))}
        </ul>
        <ButtonLink href="/contact" variant="dark">
          Get Started
          <Icon name="arrow-right-white" size={18} />
        </ButtonLink>
      </div>
    </Section>
  )
}

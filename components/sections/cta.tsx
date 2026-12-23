import Image from "next/image"

import { contact } from "@/lib/site"
import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

export function Cta({ className }: { className?: string }) {
  return (
    <Section className={cn("pt-0 lg:pt-0", className)}>
      <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[28px] px-6 py-12 lg:h-[360px] lg:flex-row lg:items-center lg:justify-between lg:px-[72px] lg:py-0">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 1248px) 1200px, 100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0a1628f7_0%,#0a1628d9_60%,#0a16288c_100%)]" />
        <SectionHeader
          tone="dark"
          eyebrow="Get Started"
          title="Let our team handle your next batch of work orders."
          description="Service team available 24/7 · Support team six days a week."
          className="max-w-[640px]"
        />
        <div className="flex flex-col gap-3.5 lg:w-[260px] lg:shrink-0">
          <ButtonLink href="/contact">
            Get Started
            <Icon name="arrow-right-navy" size={18} />
          </ButtonLink>
          <ButtonLink href={contact.phoneHref} variant="outline-light">
            Call {contact.phone}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}

import type { Metadata } from "next"
import Image from "next/image"

import { Cta } from "@/components/sections/cta"
import { BusinessHours } from "@/components/site/business-hours"
import { CheckItem } from "@/components/site/check-item"
import { Icon } from "@/components/site/icon"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const description =
  "Owned by Al Mamun and operating from South Asia, Ultra MFS Group has served US clients since 2020."

export const metadata: Metadata = {
  title: "Our History — Ultra MFS Group",
  description,
}

const highlights = [
  "Lowest prices",
  "24/7 service",
  "Experienced team",
  "Fast turnaround",
]

const facts = [
  { value: "2020", label: "Year founded", icon: "fact-calendar" },
  { value: "15+", label: "Active employees", icon: "fact-team" },
  { value: "24/7", label: "Service team", icon: "fact-headset-gold" },
  { value: "6 days", label: "Support team, weekly", icon: "fact-support-days" },
]

export default function HistoryPage() {
  return (
    <>
      <PageHero
        parent={{ label: "About", href: "/#about" }}
        crumb="History"
        title="Our History"
        description={description}
        image="/images/about.png"
      />

      <Section containerClassName="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
        <div className="relative h-[360px] w-full lg:h-[520px] lg:w-[45%] lg:shrink-0">
          <Image
            src="/images/about.png"
            alt="Team members reviewing work orders on laptops in an office"
            fill
            loading="eager"
            sizes="(min-width: 1024px) 540px, 100vw"
            className="rounded-3xl object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-7">
          <SectionHeader
            eyebrow="Our Story"
            title="Built in 2020 to serve US clients"
            description="Ultra MFS Group is owned by Al Mamun and operates from South Asia. Since 2020, our team of 15+ specialists has worked day and night for clients across the USA."
          />
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-muted">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-5 rounded-[20px] border bg-card p-8 lg:min-h-[237px]"
            >
              <span className="flex size-[52px] items-center justify-center rounded-xl bg-navy-900">
                <Icon name={fact.icon} size={26} />
              </span>
              {/* term first for screen readers, value first on screen */}
              <div className="flex flex-col-reverse gap-5">
                <dt className="text-base leading-[1.65] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="text-5xl leading-[1.1] font-extrabold tracking-[-0.02em]">
                  {fact.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>

      <Section containerClassName="flex flex-col items-start gap-12 lg:flex-row lg:gap-16">
        <SectionHeader
          className="flex-1"
          eyebrow="What We Do"
          title="A one-stop solution for preservation work orders"
          description="We update preservation work orders across different software, with a strong QC team following every order until final submission. We also manage financial data and advise on e-commerce growth, particularly in Bangladesh."
        />
        <BusinessHours className="w-full lg:w-[500px] lg:shrink-0" />
      </Section>

      <Cta />
    </>
  )
}

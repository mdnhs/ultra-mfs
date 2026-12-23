import { stats } from "@/lib/site"
import { ButtonLink } from "@/components/site/button-link"
import { CheckItem } from "@/components/site/check-item"
import { Icon } from "@/components/site/icon"
import { CountUp } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const reasons = [
  "Service team available 24/7",
  "Lowest prices in the industry",
  "Experienced team, fast turnaround",
]

export function WhyUs() {
  return (
    <Section
      id="why-us"
      className="bg-navy-900"
      containerClassName="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-20"
    >
      <div className="flex flex-col items-start gap-9 lg:w-[460px] lg:shrink-0">
        <SectionHeader
          tone="dark"
          eyebrow="Why Us"
          title="Real-time leaderboard"
          description="The numbers behind our work — and why US clients keep sending their work orders to Ultra MFS Group."
        />
        <ul className="flex flex-col gap-4 text-white/90">
          {reasons.map((reason) => (
            <CheckItem key={reason}>{reason}</CheckItem>
          ))}
        </ul>
        <ButtonLink href="#contact">
          Work With Us
          <Icon name="arrow-right-navy" size={18} />
        </ButtonLink>
      </div>
      <dl className="grid flex-1 gap-px overflow-hidden rounded-[28px] border border-navy-700 bg-navy-700 sm:grid-cols-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-center gap-2 bg-navy-800 p-8 xl:p-11"
          >
            <dt className="text-base leading-[1.65] text-gold-300">
              {stat.label}
            </dt>
            <dd className="text-[56px] leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

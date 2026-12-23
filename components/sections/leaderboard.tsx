import { stats } from "@/lib/site"
import { CountUp } from "@/components/site/motion"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

export function Leaderboard() {
  return (
    <Section
      className="bg-navy-900"
      containerClassName="flex flex-col gap-10 lg:gap-14"
    >
      <SectionHeader
        tone="dark"
        align="center"
        eyebrow="Real-time Leaderboard"
        title="The numbers behind our work"
      />
      <dl className="grid gap-px overflow-hidden rounded-[28px] border border-navy-700 bg-navy-700 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end gap-2 bg-navy-800 px-9 py-10"
          >
            <dt className="text-base leading-[1.65] text-gold-300">
              {stat.label}
            </dt>
            <dd className="text-5xl leading-[1.1] font-extrabold tracking-[-0.02em] text-white">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

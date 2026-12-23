import { IconCard } from "@/components/site/icon-card"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const services = [
  {
    title: "Spreadsheet & Documents",
    icon: "service-spreadsheet",
    text: "Short-term Excel spreadsheet updating and help with other official documents.",
  },
  {
    title: "Financial Advisor",
    icon: "service-financial",
    text: "Goal-based advice and business data management — Bangladesh only. Client data stays strictly confidential.",
  },
  {
    title: "Brand Marketing",
    icon: "service-marketing",
    text: "Social media marketing that helps established brands reach their target audience.",
  },
]

export function MoreServices() {
  return (
    <Section id="more-services" containerClassName="flex flex-col gap-14">
      <SectionHeader
        align="center"
        eyebrow="More Services"
        title="Beyond property preservation"
        description="Our team also supports businesses with documents, financial data and marketing."
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <IconCard
            key={service.title}
            {...service}
            className="lg:min-h-[263px]"
          />
        ))}
      </ul>
    </Section>
  )
}

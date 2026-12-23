import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const features = [
  { icon: "why-tag", title: "Lowest cost provider" },
  { icon: "fact-calendar", title: "4 years of experience" },
  { icon: "headset", title: "24×7 live support" },
  { icon: "users-three", title: "Experienced team members" },
  { icon: "user", title: "15+ active employees" },
  { icon: "why-rocket", title: "500+ order submissions per day" },
  { icon: "why-shield", title: "QC verified on every order" },
  { icon: "why-card", title: "Easy payment methods" },
  { icon: "why-lock", title: "100% secure data" },
  { icon: "why-lightning", title: "Rush service available" },
]

export function WhyFeatures() {
  return (
    <Section containerClassName="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-[72px]">
      <div className="flex flex-col items-start gap-7 lg:w-[440px] lg:shrink-0">
        <SectionHeader
          eyebrow="Why Us"
          title="Your work orders, your way"
          description="We work with dignity and accuracy. Every client has their own unique way of getting things done — and we’re here to deliver exactly the way you want, at the lowest price in the industry."
        />
        <ButtonLink href="/contact" variant="dark">
          Get Started
          <Icon name="arrow-right-white" size={18} />
        </ButtonLink>
      </div>
      <ul className="grid flex-1 gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="flex items-center gap-4 rounded-2xl bg-muted p-5"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy-900">
              <Icon name={feature.icon} size={24} />
            </span>
            <h3 className="text-lg leading-[1.35] font-bold">
              {feature.title}
            </h3>
          </li>
        ))}
      </ul>
    </Section>
  )
}

import Image from "next/image"

import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const items = [
  {
    title: "Web & App Development",
    icon: "code",
    text: "WordPress/WooCommerce, Node.js/Next.js, PHP/Laravel, Flutter, custom web solutions and website maintenance.",
  },
  {
    title: "One Page WordPress SEO",
    icon: "seo",
    text: "Keyword optimization, SEO-friendly content, meta optimization, image SEO and internal linking.",
  },
  {
    title: "Python & Business Solutions",
    icon: "automation",
    text: "Python scripts, basic machine learning, business tools, data analysis and automation.",
  },
]

export function Development() {
  return (
    <Section
      id="development"
      className="bg-muted"
      containerClassName="flex flex-col items-center gap-12 lg:flex-row lg:gap-20"
    >
      <div className="relative h-[420px] w-full lg:h-[600px] lg:w-[520px] lg:shrink-0">
        <Image
          src="/images/developer.png"
          alt="Developer working at a desk"
          fill
          sizes="(min-width: 1024px) 520px, 100vw"
          className="rounded-3xl object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <SectionHeader
          eyebrow="Development & WordPress SEO"
          title="Digital solutions for your business"
          description="Beyond preservation, our team builds websites, improves search rankings and automates everyday business tasks."
        />
        <ul className="flex flex-col gap-7 pt-3">
          {items.map((item) => (
            <li key={item.title} className="flex items-start gap-5">
              <span className="flex size-[52px] shrink-0 items-center justify-center rounded-xl bg-navy-900">
                <Icon name={item.icon} size={26} />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl leading-[1.35] font-bold">
                  {item.title}
                </h3>
                <p className="text-base leading-[1.65] text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

import Image from "next/image"
import Link from "next/link"

import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const services = [
  {
    title: "Grasscut",
    href: "/services/grasscut",
    image: "/images/service-grasscut.png",
    text: "FHA-guideline grass-cut orders with QC support — 3,000+ orders handled weekly.",
  },
  {
    title: "Inspection",
    href: "/services/inspection",
    image: "/images/service-inspection.png",
    text: "The first step of every order, updated in Salesforce, FAS, EZ and more.",
  },
  {
    title: "Snow Removal",
    href: "/services/snow-removal",
    image: "/images/service-snow-removal.png",
    text: "Driveway, walkway and side-path snow orders, with salt checks included.",
  },
]

export function Services() {
  return (
    <Section
      id="services"
      className="bg-muted"
      containerClassName="flex flex-col gap-14"
    >
      <SectionHeader
        align="center"
        eyebrow="Our Services"
        title="Property preservation services"
        description="From grass cuts to snow removal, every work order is updated accurately and checked by our QC team before it’s submitted."
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <li
            key={service.title}
            className="group relative overflow-hidden rounded-[20px] border bg-card shadow-[0_16px_40px_rgb(10_23_41/0.06)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-gold-500 hover:shadow-[0_24px_48px_rgb(10_23_41/0.14)]"
          >
            <div className="relative h-60 overflow-hidden">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-[scale] duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-3.5 p-7">
              <h3 className="text-2xl leading-[1.3] font-bold tracking-[-0.005em]">
                <Link
                  href={service.href}
                  className="after:absolute after:inset-0"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="text-base leading-[1.65] text-muted-foreground">
                {service.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import { serviceLinks, services } from "@/lib/services"
import { Cta } from "@/components/sections/cta"
import { CheckItem } from "@/components/site/check-item"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { DetailSidebar } from "@/components/site/detail-sidebar"

export const dynamicParams = false

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

async function getService(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return services.find((service) => service.slug === slug) ?? notFound()
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await getService(params)
  return {
    title: `${service.title} — Ultra MFS Group`,
    description: service.intro,
  }
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const service = await getService(params)

  return (
    <>
      <PageHero
        parent={{ label: "Services", href: "/services" }}
        title={service.title}
        description={service.intro}
        image={service.heroImage}
      />
      <Section containerClassName="flex flex-col gap-12 lg:flex-row lg:items-start">
        <article className="flex min-w-0 flex-1 flex-col gap-7">
          <div className="relative h-64 sm:h-[420px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 792px, 100vw"
              className="rounded-3xl object-cover"
            />
          </div>
          <div className="flex flex-col gap-3.5">
            <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-[-0.01em] sm:text-[32px]">
              {service.heading}
            </h2>
            {service.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-lg leading-[1.65] text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-4 rounded-[20px] bg-muted p-6 sm:p-8">
            <h3 className="text-xl leading-[1.35] font-bold">
              What’s included
            </h3>
            <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {service.included.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </div>
        </article>
        <DetailSidebar
          title="Our Services"
          links={serviceLinks}
          current={service.title}
        />
      </Section>
      <Cta />
    </>
  )
}

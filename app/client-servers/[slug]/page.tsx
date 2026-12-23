import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"

import {
  clientServerGuideLinks,
  clientServerGuides,
} from "@/lib/client-servers"
import { cn } from "@/lib/utils"
import { Cta } from "@/components/sections/cta"
import { CheckItem } from "@/components/site/check-item"
import { DetailSidebar } from "@/components/site/detail-sidebar"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"

export const dynamicParams = false

export function generateStaticParams() {
  return clientServerGuides.map(({ slug }) => ({ slug }))
}

async function getGuide(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return clientServerGuides.find((guide) => guide.slug === slug) ?? notFound()
}

export async function generateMetadata({
  params,
}: PageProps<"/client-servers/[slug]">): Promise<Metadata> {
  const guide = await getGuide(params)
  return {
    title: `${guide.title} — Ultra MFS Group`,
    description: guide.intro,
  }
}

export default async function ClientServerPage({
  params,
}: PageProps<"/client-servers/[slug]">) {
  const guide = await getGuide(params)

  return (
    <>
      <PageHero
        parent={{ label: "Client Servers", href: "/client-servers" }}
        title={guide.title}
        description={guide.intro}
        image={guide.heroImage}
      />
      <Section containerClassName="flex flex-col gap-12 lg:flex-row lg:items-start">
        <article className="flex min-w-0 flex-1 flex-col gap-7">
          <div className="relative h-64 sm:h-[420px]">
            <Image
              src={guide.image}
              alt={guide.imageAlt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 792px, 100vw"
              className="rounded-3xl object-cover"
            />
          </div>
          {guide.blocks.map((block) => (
            <div key={block.heading} className="flex flex-col gap-3.5">
              <h2
                className={cn(
                  "text-2xl leading-[1.2] font-extrabold tracking-[-0.005em]",
                  // Smaller when a guide is split into several blocks.
                  guide.blocks.length > 1 ? "sm:text-[28px]" : "sm:text-[32px]"
                )}
              >
                {block.heading}
              </h2>
              {block.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-lg leading-[1.65] text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
          {guide.included && (
            <div className="flex flex-col gap-4 rounded-[20px] bg-muted p-6 sm:p-8">
              <h3 className="text-xl leading-[1.35] font-bold">
                What’s included
              </h3>
              <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {guide.included.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </ul>
            </div>
          )}
        </article>
        <DetailSidebar
          title="Client Servers"
          links={clientServerGuideLinks}
          current={guide.title}
        />
      </Section>
      <Cta />
    </>
  )
}

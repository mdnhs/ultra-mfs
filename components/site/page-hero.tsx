import Image from "next/image"
import Link from "next/link"

import { HeaderSpacer } from "@/components/site/header-spacer"
import { MaskedLine, riseIn } from "@/components/site/hero-motion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function PageHero({
  title,
  description,
  image,
  parent,
  crumb = title,
}: {
  title: string
  description: string
  image: string
  parent?: { label: string; href: string }
  /** Breadcrumb label, when it differs from the title. */
  crumb?: string
}) {
  return (
    <section className="relative isolate flex min-h-[480px] flex-col bg-navy-900 px-5 text-white sm:px-6">
      <Image
        src={image}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0a1628f2_0%,#0a1628d1_60%,#0a16288c_100%)]" />
      <HeaderSpacer />
      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center gap-[18px] py-10 lg:pt-0 lg:pb-16">
        <Breadcrumb>
          <BreadcrumbList className="gap-2.5 text-sm leading-normal font-medium text-white/70 sm:gap-2.5">
            <BreadcrumbItem>
              <BreadcrumbLink
                render={<Link href="/" />}
                className="hover:text-white"
              >
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="text-gold-500">
              /
            </BreadcrumbSeparator>
            {parent && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    render={<Link href={parent.href} />}
                    className="text-gold-300 hover:text-white"
                  >
                    {parent.label}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-gold-300">
                  /
                </BreadcrumbSeparator>
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage className="font-medium text-gold-300">
                {crumb}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-5xl leading-[1.05] font-extrabold tracking-[-0.025em] sm:text-[60px]">
          <MaskedLine delay={80}>{title}</MaskedLine>
        </h1>
        <p
          {...riseIn(220, "max-w-[680px] text-lg leading-[1.65] text-white/80")}
        >
          {description}
        </p>
      </div>
    </section>
  )
}

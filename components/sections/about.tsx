import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/site/button-link"
import { CheckItem } from "@/components/site/check-item"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const highlights = [
  "Lowest prices",
  "24/7 availability",
  "Experienced team",
  "Fast turnaround",
]

function Badge({
  icon,
  title,
  text,
  iconClassName,
}: {
  icon: string
  title: string
  text: string
  iconClassName: string
}) {
  return (
    <div className="relative flex w-fit items-center gap-3.5 rounded-[18px] bg-white px-[18px] py-4 shadow-[0_20px_40px_-4px_rgb(10_23_41/0.14)]">
      <span
        className={cn(
          "flex size-12 items-center justify-center rounded-[14px]",
          iconClassName
        )}
      >
        <Icon name={icon} size={24} />
      </span>
      <div className="flex flex-col gap-0.5">
        <p className="text-xl leading-[1.35] font-bold">{title}</p>
        <p className="text-sm leading-normal font-medium text-muted-foreground">
          {text}
        </p>
      </div>
    </div>
  )
}

export function About() {
  return (
    <Section
      id="about"
      containerClassName="flex flex-col items-center gap-12 lg:flex-row lg:gap-20"
    >
      <div className="relative flex h-[460px] w-full flex-col justify-between rounded-3xl p-4 sm:p-6 lg:h-[560px] lg:w-[45%] lg:shrink-0">
        <Image
          src="/images/about.png"
          alt="Team members reviewing work orders on laptops in an office"
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          className="rounded-3xl object-cover"
        />
        <div className="flex justify-end">
          <Badge
            icon="check-circle"
            title="Since 2020"
            text="Serving US clients"
            iconClassName="border border-gold-100 bg-gold-50"
          />
        </div>
        <Badge
          icon="headset"
          title="24/7 Support"
          text="Service team, every day"
          iconClassName="bg-navy-900"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-8">
        <SectionHeader
          eyebrow="About Us"
          title={
            <>
              US property preservation <br className="hidden sm:block" />
              &amp; data updating
            </>
          }
          description="Preservation and financial data updating for US clients, plus on-site visits and offshore e-commerce support."
        />
        <ul className="grid w-full gap-x-6 gap-y-4 sm:grid-cols-2">
          {highlights.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
        <div className="flex w-full items-center gap-4 rounded-2xl bg-muted px-6 py-5">
          <Icon name="users-three" size={28} className="shrink-0" />
          <p className="text-base leading-[1.65]">
            Founded in 2020 by Al Mamun — known in the industry as “Peter
            Jackson” — with a team of about 15 specialists serving US clients
            from South Asia.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="/about/history" variant="dark">
            Our History
            <Icon name="arrow-right-white" size={18} />
          </ButtonLink>
          <Link
            href="/about/executive-team"
            className="flex items-center gap-2 text-base leading-normal font-bold hover:underline"
          >
            Executive Team
            <Icon name="arrow-right-gold" size={18} />
          </Link>
        </div>
      </div>
    </Section>
  )
}

import Image from "next/image"

import { contact } from "@/lib/site"
import { ButtonLink } from "@/components/site/button-link"
import { CheckItem } from "@/components/site/check-item"
import { HeaderSpacer } from "@/components/site/header-spacer"
import { MaskedLine, riseIn } from "@/components/site/hero-motion"
import { Icon } from "@/components/site/icon"

const trustPoints = [
  "24/7 service team",
  "Lowest prices",
  "Experienced team",
  "Fast turnaround",
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[840px] flex-col justify-between gap-10 bg-navy-900 px-5 pb-10 text-white sm:px-6"
    >
      <Image
        src="/images/hero.png"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_22_40/0.55)_0%,rgb(10_22_40/0)_25%,rgb(10_22_40/0)_80%,rgb(10_22_40/0.8)_100%),linear-gradient(90deg,rgb(10_22_40/0.96)_0%,rgb(10_22_40/0.78)_55%,rgb(10_22_40/0.25)_100%)]" />

      <HeaderSpacer />

      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex max-w-[720px] flex-col items-start gap-7">
          <p
            {...riseIn(
              0,
              "flex items-center gap-2.5 rounded-full border border-navy-700 bg-navy-800 px-4 py-2 text-sm leading-normal font-medium"
            )}
          >
            <Icon name="clock" size={18} />
            Since 2020 · Serving US clients 24/7
          </p>
          <h1 className="text-5xl leading-[1.05] font-extrabold tracking-[-0.025em] sm:text-[72px]">
            <MaskedLine delay={100}>Ultra MFS Group</MaskedLine>
          </h1>
          <p className="text-xl leading-[1.3] font-bold tracking-[-0.005em] text-gold-300 sm:text-[28px]">
            <MaskedLine delay={220}>
              A Property Preservation &amp; Data Processing Company
            </MaskedLine>
          </p>
          <p {...riseIn(340, "text-lg leading-[1.65] text-white/80")}>
            We update grasscut, inspection and snow removal work orders across
            every major preservation platform — with a dedicated QC team behind
            every order.
          </p>
          <a
            href={`mailto:${contact.email}`}
            {...riseIn(
              420,
              "flex items-center gap-2.5 text-base leading-[1.65] break-all"
            )}
          >
            <Icon name="envelope" size={22} className="shrink-0" />
            {contact.email}
          </a>
          <div {...riseIn(500, "flex flex-wrap gap-4 pt-2")}>
            <ButtonLink href="#contact">
              Get Started
              <Icon name="arrow-right-navy" size={18} />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline-light">
              Contact Now
            </ButtonLink>
          </div>
        </div>
      </div>

      <ul
        {...riseIn(
          600,
          "mx-auto grid w-full max-w-[1200px] gap-4 border-t border-white/20 py-8 text-white/90 sm:grid-cols-2 lg:flex lg:justify-between"
        )}
      >
        {trustPoints.map((point) => (
          <CheckItem key={point}>{point}</CheckItem>
        ))}
      </ul>
    </section>
  )
}

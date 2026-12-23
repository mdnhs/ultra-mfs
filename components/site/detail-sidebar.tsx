import Link from "next/link"

import { contact } from "@/lib/site"
import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"

export function DetailSidebar({
  title,
  links,
  current,
}: {
  title: string
  links: { label: string; href: string }[]
  current: string
}) {
  return (
    <aside className="flex w-full flex-col gap-6 lg:w-[360px] lg:shrink-0">
      <nav
        aria-label={title}
        className="flex flex-col gap-2 rounded-[20px] bg-muted p-6"
      >
        <h2 className="text-lg leading-[1.35] font-bold">{title}</h2>
        {links.map((link) => {
          const active = link.label === current
          return (
            <Link
              key={link.label}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-xl px-[18px] py-3.5 text-base leading-normal font-bold transition-colors",
                active ? "bg-navy-900 text-white" : "bg-white hover:bg-gold-50"
              )}
            >
              {link.label}
              <Icon
                name={active ? "arrow-right-active" : "arrow-right-gold"}
                size={18}
              />
            </Link>
          )
        })}
      </nav>

      <div className="flex flex-col items-start gap-4 rounded-[20px] bg-navy-900 px-7 py-8 text-white">
        <span className="flex size-[52px] items-center justify-center rounded-full bg-gold-500">
          <Icon name="headset-navy" size={26} />
        </span>
        <h2 className="text-xl leading-[1.35] font-bold">
          Need help with an order?
        </h2>
        <p className="text-base leading-[1.65] text-white/70">
          Our service team is available 24/7 — reach us any time.
        </p>
        <a
          href={`mailto:${contact.email}`}
          className="flex items-center gap-2.5 text-sm leading-normal font-medium wrap-anywhere hover:underline"
        >
          <Icon name="envelope" size={18} className="shrink-0" />
          {contact.email}
        </a>
        <a
          href={contact.phoneHref}
          className="flex items-center gap-2.5 text-sm leading-normal font-medium hover:underline"
        >
          <Icon name="phone" size={18} />
          {contact.phone}
        </a>
        <ButtonLink href="/contact" className="w-full">
          Contact Us
          <Icon name="arrow-right-navy" size={18} />
        </ButtonLink>
      </div>
    </aside>
  )
}

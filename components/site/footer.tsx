import Image from "next/image"
import Link from "next/link"

import { contact, navLinks } from "@/lib/site"
import { Icon } from "@/components/site/icon"

const quickLinks = [
  ...navLinks.filter((link) => link.label !== "Services"),
  { label: "Pricing", href: "/pricing" },
  { label: "Video", href: "/video" },
]

const services = [
  { label: "Grasscut", href: "/services/grasscut" },
  { label: "Inspection", href: "/services/inspection" },
  { label: "Snow Removal", href: "/services/snow-removal" },
  { label: "Web & App Development", href: "/#development" },
  { label: "WordPress SEO", href: "/#development" },
]

const socials = [
  { label: "LinkedIn", icon: "linkedin", href: "#" },
  { label: "Skype", icon: "social-skype", href: `skype:${contact.skype}?chat` },
  { label: "Instagram", icon: "social-instagram", href: "#" },
]

const details = [
  { label: "Local Office", value: "Dublin, Ireland", icon: "map-pin" },
  {
    label: "Head Office",
    value: "232 Senpara Parbata, Mirpur, Dhaka-1216",
    icon: "map-pin",
  },
  {
    label: "Email",
    value: contact.email,
    icon: "envelope",
    href: `mailto:${contact.email}`,
  },
  {
    label: "Phone",
    value: contact.phone,
    icon: "phone",
    href: contact.phoneHref,
  },
]

function LinkColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <nav aria-label={title} className="flex flex-col items-start gap-3.5">
      <h2 className="text-lg leading-[1.35] font-bold text-white">{title}</h2>
      {links.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="text-base leading-[1.65] hover:text-gold-300"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy-900 px-5 pt-16 pb-10 text-white/70 sm:px-6 lg:pt-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-14">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[340px_1fr_1fr_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Image
              src="/images/logo.png"
              alt="Ultra MFS Group"
              width={194}
              height={52}
              className="h-[52px] w-[194px] object-contain"
            />
            <p className="text-base leading-[1.65]">
              A one-stop preservation work-order provider with a QC team, plus
              financial data management and e-commerce advice for Bangladesh.
            </p>
            <ul className="flex gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-full bg-white/8 hover:bg-white/15"
                  >
                    <Icon name={social.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LinkColumn title="Quick Links" links={quickLinks} />
          <LinkColumn title="Services" links={services} />
          <div className="flex flex-col gap-[18px]">
            <h2 className="text-lg leading-[1.35] font-bold text-white">
              Contact
            </h2>
            {details.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <Icon name={item.icon} size={20} className="shrink-0" />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="text-sm leading-normal font-medium text-white/50">
                    {item.label}
                  </p>
                  <p className="text-base leading-[1.65] wrap-anywhere text-white/80">
                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      item.value
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-px bg-white/12" />
        <div className="flex flex-wrap justify-between gap-4 text-sm leading-normal font-medium text-white/50">
          <p>© 2026 Ultra MFS Group. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

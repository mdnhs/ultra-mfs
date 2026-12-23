import { contact } from "@/lib/site"
import { cn } from "@/lib/utils"
import { BusinessHours } from "@/components/site/business-hours"
import { ContactForm } from "@/components/site/contact-form"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const channels = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: "envelope",
  },
  {
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: "phone",
  },
  {
    label: "Skype",
    value: contact.skype,
    href: `skype:${contact.skype}?chat`,
    icon: "skype",
  },
]

export function Contact({ className }: { className?: string }) {
  return (
    <Section
      id="contact"
      className={cn("bg-muted", className)}
      containerClassName="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-16"
    >
      <div className="flex flex-col gap-10 lg:w-[500px] lg:shrink-0">
        <SectionHeader
          eyebrow="Contact"
          title="Get in touch with us"
          description="Fill out the form and our team will get back to you shortly."
        />
        <ul className="flex flex-col gap-6">
          {channels.map((channel) => (
            <li key={channel.label} className="flex items-center gap-4">
              <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-navy-900">
                <Icon name={channel.icon} size={24} />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="text-sm leading-normal font-medium text-muted-foreground">
                  {channel.label}
                </p>
                <a
                  href={channel.href}
                  className="text-[15px] leading-[1.35] font-bold wrap-anywhere hover:underline sm:text-lg"
                >
                  {channel.value}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <BusinessHours />
      </div>
      <ContactForm />
    </Section>
  )
}

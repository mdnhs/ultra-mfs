import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const offices = [
  { name: "Local Office", address: "Dublin, Ireland", icon: "map-pin" },
  {
    name: "Head Office",
    address: "232 Senpara Parbata, Mirpur, Dhaka-1216",
    icon: "building-gold",
  },
]

export function Offices() {
  return (
    <Section className="bg-muted" containerClassName="flex flex-col gap-14">
      <SectionHeader
        align="center"
        eyebrow="Company Office"
        title="Visit our offices"
      />
      <ul className="grid gap-6 md:grid-cols-2">
        {offices.map((office) => (
          <li
            key={office.name}
            className="flex flex-col items-start gap-[18px] rounded-[20px] border bg-card p-8"
          >
            <span className="flex size-[52px] items-center justify-center rounded-xl bg-navy-900">
              <Icon name={office.icon} size={26} />
            </span>
            <h3 className="text-xl leading-[1.35] font-bold">{office.name}</h3>
            <p className="text-base leading-[1.65] text-muted-foreground">
              {office.address}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-base leading-normal font-bold hover:underline"
            >
              View on Google Maps
              <span className="sr-only">
                : {office.name} (opens in a new tab)
              </span>
              <Icon name="arrow-right" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

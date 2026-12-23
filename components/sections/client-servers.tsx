import Image from "next/image"

import { IconCard } from "@/components/site/icon-card"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const clients = [
  {
    title: "M&M · Safeguard",
    icon: "client-safeguard",
    href: "/client-servers/mm-safeguard",
    text: "One-page updating with bids and completions visible together — and faster photo uploads than ever.",
  },
  {
    title: "MCS · LPS",
    icon: "client-mcs",
    href: "/client-servers/mcs-lps",
    text: "Full MCS work-order handling including invoices, bids and completions, with clean, detailed output.",
  },
  {
    title: "Salesforce",
    icon: "client-salesforce",
    href: "/client-servers/salesforce",
    text: "A fast server with quick photo uploads, handled end-to-end by our experienced team.",
  },
  {
    title: "Extension Updating",
    icon: "client-extension",
    href: "/client-servers/extension-updating",
    text: "Confidential extension work, plus property address sheets and related data entry.",
  },
]

const platforms = [
  { name: "InField Express", file: "infield-express" },
  { name: "myFASTrack", file: "myfastrack" },
  { name: "Mortgage Services", file: "mortgage-services" },
  { name: "ServiceLink", file: "servicelink" },
  { name: "MCS", file: "mcs" },
]

export function ClientServers() {
  return (
    <Section id="client-servers" containerClassName="flex flex-col gap-14">
      <SectionHeader
        align="center"
        eyebrow="Client Servers"
        title="Platforms we update every day"
        description="Our team works directly inside each client server — bids, completions, invoices and photo uploads handled accurately and fast."
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {clients.map((client) => (
          <IconCard
            key={client.title}
            {...client}
            className="lg:min-h-[289px]"
          />
        ))}
      </ul>
      <div className="flex flex-col items-center gap-6">
        <p className="text-sm leading-normal font-medium text-muted-foreground">
          Trusted platforms our team works on
        </p>
        <ul className="grid w-full grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {platforms.map((platform) => (
            <li
              key={platform.name}
              className="flex h-24 items-center justify-center rounded-2xl border bg-card px-6 py-5"
            >
              <div className="relative h-14 w-full max-w-[172px]">
                <Image
                  src={`/images/platform-${platform.file}.png`}
                  alt={platform.name}
                  fill
                  sizes="172px"
                  className="object-contain"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

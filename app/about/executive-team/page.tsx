import type { Metadata } from "next"

import { Cta } from "@/components/sections/cta"
import { Icon } from "@/components/site/icon"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const description =
  "Meet the people leading Ultra MFS Group and every order we deliver."

export const metadata: Metadata = {
  title: "Executive Team — Ultra MFS Group",
  description,
}

const team = [
  {
    name: "Al Mamun",
    initials: "AM",
    role: "CEO & Head of Business Development",
    bio: "Known in the industry as “Peter Jackson”, Gazi Abdullah Al Mamun manages every facet of the business and the direct needs of clients. He leads new business acquisitions, partnerships and key growth initiatives.",
  },
  {
    name: "Swarna Jafar",
    initials: "SJ",
    role: "Vice President",
    bio: "Second in command at Ultra MFS Group. Before her current role, Swarna supervised operations across all departments, including updating every type of property preservation order.",
    email: "swarna.mfs@gmail.com",
  },
  {
    name: "Mehrab Ahmed",
    initials: "MA",
    role: "HR",
    bio: "A top-performing mortgage servicing executive with 4+ years of hands-on experience. With us since 2021, he leads executive training and handles any work-order issue.",
    email: "sam.porter.mfs@gmail.com",
  },
]

export default function ExecutiveTeamPage() {
  return (
    <>
      <PageHero
        parent={{ label: "About", href: "/#about" }}
        title="Executive Team"
        description={description}
        image="/images/developer.png"
      />

      <Section containerClassName="flex flex-col gap-14">
        <SectionHeader
          align="center"
          eyebrow="Meet The Team"
          title="The people behind every order"
          description="An experienced leadership team working night and day for clients in the USA."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <li
              key={member.name}
              className="flex flex-col items-start gap-5 rounded-3xl bg-muted p-8 lg:min-h-[435px]"
            >
              <Avatar className="size-[88px] after:hidden">
                <AvatarFallback className="bg-navy-900 text-2xl leading-[1.3] font-bold text-gold-300">
                  {member.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start gap-2">
                <h3 className="text-2xl leading-[1.3] font-bold tracking-[-0.005em]">
                  {member.name}
                </h3>
                <p className="rounded-full border border-gold-100 bg-gold-50 px-3 py-[5px] text-sm leading-normal font-semibold text-gold-700">
                  {member.role}
                </p>
              </div>
              <p className="text-base leading-[1.65] text-muted-foreground">
                {member.bio}
              </p>
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-sm leading-normal font-medium wrap-anywhere hover:underline"
                >
                  <Icon name="envelope" size={18} className="shrink-0" />
                  {member.email}
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Cta />
    </>
  )
}

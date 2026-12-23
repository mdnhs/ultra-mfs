import type { Metadata } from "next"

import { Contact } from "@/components/sections/contact"
import { Offices } from "@/components/sections/offices"
import { PageHero } from "@/components/site/page-hero"

const description =
  "Thanks for your interest in our preservation services. Email us, use the live chat, or send a message below."

export const metadata: Metadata = {
  title: "Contact Us — Ultra MFS Group",
  description,
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        crumb="Contact"
        description={description}
        image="/images/hero.png"
      />
      <Contact className="bg-background" />
      <Offices />
    </>
  )
}

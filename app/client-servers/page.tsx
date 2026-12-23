import type { Metadata } from "next"

import { ClientServerPosts } from "@/components/sections/client-server-posts"
import { Cta } from "@/components/sections/cta"
import { PageHero } from "@/components/site/page-hero"

const description =
  "The vendor platforms our team updates every day — and how we work in each one."

export const metadata: Metadata = {
  title: "Client Servers — Ultra MFS Group",
  description,
}

export default function ClientServersPage() {
  return (
    <>
      <PageHero
        title="Client Servers"
        description={description}
        image="/images/developer.png"
      />
      <ClientServerPosts />
      <Cta />
    </>
  )
}

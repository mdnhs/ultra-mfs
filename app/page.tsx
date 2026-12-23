import { About } from "@/components/sections/about"
import { ClientServers } from "@/components/sections/client-servers"
import { Contact } from "@/components/sections/contact"
import { Cta } from "@/components/sections/cta"
import { Development } from "@/components/sections/development"
import { Hero } from "@/components/sections/hero"
import { News } from "@/components/sections/news"
import { Services } from "@/components/sections/services"
import { WhyUs } from "@/components/sections/why-us"

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ClientServers />
      <WhyUs />
      <Development />
      <News />
      <Cta />
      <Contact />
    </>
  )
}

import type { Metadata } from "next"

import { Cta } from "@/components/sections/cta"
import { MoreServices } from "@/components/sections/services-page/more-services"
import { OrderTypes } from "@/components/sections/services-page/order-types"
import { PropertyPreservation } from "@/components/sections/services-page/property-preservation"
import { PageHero } from "@/components/site/page-hero"

export const metadata: Metadata = {
  title: "Services — Ultra MFS Group",
  description:
    "Property preservation work-order updating for US clients — plus financial advisory and brand marketing.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        description="Property preservation work-order updating for US clients — plus financial advisory and brand marketing."
        image="/images/service-grasscut.png"
      />
      <PropertyPreservation />
      <OrderTypes />
      <MoreServices />
      <Cta />
    </>
  )
}

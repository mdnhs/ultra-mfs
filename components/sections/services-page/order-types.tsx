import { IconCard } from "@/components/site/icon-card"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const orders = [
  {
    title: "Snow Removal Orders",
    icon: "order-snow",
    href: "/services/snow-removal",
    text: "Driveway, walkway and side-path snow orders, with salt checks.",
  },
  {
    title: "Grass Cut Orders",
    icon: "order-grass",
    href: "/services/grasscut",
    text: "FHA-guideline grass-cut orders with full QC support.",
  },
  {
    title: "Winterization Orders",
    icon: "order-winterization",
    text: "Winterization orders updated with photos and details in order.",
  },
  {
    title: "Maid Service Orders",
    icon: "order-maid",
    text: "Maid service orders updated cleanly to each client’s standard.",
  },
  {
    title: "Inspection Orders",
    icon: "client-safeguard",
    href: "/services/inspection",
    text: "The first step of every order, across all major vendor systems.",
  },
  {
    title: "Maintenance Orders",
    icon: "order-maintenance",
    text: "Maintenance bids and completions updated accurately.",
  },
]

export function OrderTypes() {
  return (
    <Section
      id="order-types"
      className="bg-muted"
      containerClassName="flex flex-col gap-14"
    >
      <SectionHeader
        align="center"
        eyebrow="Order Types"
        title="Every preservation order, covered"
        description="From grass cuts to winterization, our team updates each order accurately and fast."
      />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {orders.map((order) => (
          <IconCard key={order.title} {...order} className="lg:min-h-[237px]" />
        ))}
      </ul>
    </Section>
  )
}

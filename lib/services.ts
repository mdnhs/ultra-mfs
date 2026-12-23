export type Service = {
  slug: string
  title: string
  intro: string
  heroImage: string
  image: string
  imageAlt: string
  heading: string
  paragraphs: string[]
  included: string[]
}

// Services with their own page.
export const services: Service[] = [
  {
    slug: "grasscut",
    title: "Grasscut",
    intro:
      "FHA-guideline grass-cut work orders, submitted in large weekly batches with experienced QC.",
    heroImage: "/images/service-grasscut.png",
    image: "/images/grasscut-feature.png",
    imageAlt: "Reel mower cutting a lawn, with grass clippings in the air",
    heading: "Grass cut orders, handled with care",
    paragraphs: [
      "We handle grass-cut work orders for client servers following FHA guidelines. Large batches of 3,000+ orders are submitted every week, each backed by our experienced QC service.",
      "When a client requests it, grass-cut orders are updated following the RepairBase guide.",
    ],
    included: [
      "FHA-guideline grass-cut orders",
      "3,000+ orders submitted per week",
      "Experienced QC on every order",
      "RepairBase guide on request",
    ],
  },
  {
    slug: "inspection",
    title: "Inspection",
    intro:
      "The first step of every preservation order — updated by our specialised team across all major vendor servers.",
    heroImage: "/images/service-inspection.png",
    image: "/images/service-inspection.png",
    imageAlt: "Model house, blueprints and a magnifying glass",
    heading: "The first step of every preservation order",
    paragraphs: [
      "Inspection is where every preservation order begins. Our specialised team updates inspection orders for Salesforce, InspectorADE, FAS, EZ, VMS/ALT and many other vendor servers.",
      "Orders of any category are covered.",
    ],
    included: [
      "Orders of any category",
      "Salesforce, InspectorADE, FAS, EZ, VMS/ALT",
      "Specialised inspection team",
      "QC verified before submission",
    ],
  },
  {
    slug: "snow-removal",
    title: "Snow Removal",
    intro:
      "Driveway, walkway and side-path snow removal orders — with salt checks on every photo set.",
    heroImage: "/images/service-snow-removal.png",
    image: "/images/snow-removal-feature.png",
    imageAlt: "Clearing snow from a path",
    heading: "Snow removal orders for any client server",
    paragraphs: [
      "We update snow removal orders for driveways, walkways and side paths for any client server.",
      "We also review the photos to check whether contractors applied salt after removing the snow — so every order meets the client’s standard.",
    ],
    included: [
      "Driveways, walkways & side paths",
      "Salt application photo checks",
      "Any client server",
      "Updated to client standards",
    ],
  },
]

export const serviceLinks = services.map(({ slug, title }) => ({
  label: title,
  href: `/services/${slug}`,
}))

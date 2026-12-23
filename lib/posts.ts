import { clientServers } from "@/lib/client-servers"
import { featuredPost, newsPosts } from "@/lib/news"

export type Post = {
  slug: string
  title: string
  category: string
  parent: { label: string; href: string }
  date: string
  author: string
  heroImage: string
  /** Photo-set posts have a gallery instead of a lead image. */
  image?: string
  imageAlt?: string
  // A logo is shown whole ("contain"), a photo fills the frame ("cover").
  fit?: string
  heading: string
  paragraphs: string[]
  gallery?: { src: string; alt: string }[]
  included?: { title: string; items: string[] }
}

// Posts that have a detail page.
export const posts: Post[] = [
  {
    slug: "mcs",
    title: "MCS",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Nov 13, 2020",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/platform-mcs.png",
    imageAlt: "MCS logo",
    fit: "contain",
    heading: "MCS on Vendor360",
    paragraphs: [
      "Vendor360 is one of our best services. Our experienced MCS team updates invoices, bids and completions in a clean, detailed way — always to each client’s requirements.",
    ],
  },
  {
    slug: "lps-servicelink",
    title: "LPS or ServiceLink",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Nov 13, 2020",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/platform-servicelink.png",
    imageAlt: "ServiceLink logo",
    fit: "contain",
    heading: "LPS or ServiceLink",
    paragraphs: [
      "ServiceLink (LPS) is a client server many of our clients use for updating work orders. It’s well organised: photos are categorised under both completions and bids.",
      "Pricing is updated first, before the photo section is finalised.",
    ],
  },
  {
    slug: "mm",
    title: "M&M",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/platform-mortgage-services.png",
    imageAlt: "Mortgage Services logo",
    fit: "contain",
    heading: "M&M",
    paragraphs: [
      "M&M is a single-page service showing bids, completions and all property information together. Manual photo uploads take time, but the service adapts to each client’s requirements.",
      "The Property Preservation Wizard (PPW) includes a “send result” option that uploads photos directly to the M&M site.",
    ],
  },
  {
    slug: "safeguard",
    title: "Safeguard",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/about.png",
    imageAlt: "The team working together at a desk",
    fit: "cover",
    heading: "Safeguard",
    paragraphs: [
      "Safeguard follows an older style of updating work orders to client needs, with several pages for property info and separate bid and completion pages.",
      "Orders can be checked with the PDF “preview update summary”. Photo uploads are slower, but every order is updated carefully.",
    ],
  },
  {
    slug: "afas",
    title: "AFAS",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/platform-myfastrack.png",
    imageAlt: "myFASTrack logo",
    fit: "contain",
    heading: "AFAS",
    paragraphs: [
      "AFAS (myFASTrack) is a good server for entering orders. Only a few items are needed to run it, photo uploads are fast, and our team is highly experienced with it.",
    ],
  },
  {
    slug: "msi",
    title: "MSI",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/client-msi.png",
    imageAlt: "MSI order update screen",
    fit: "cover",
    heading: "MSI",
    paragraphs: [
      "The MSI server uses a step-by-step update process that reduces the chance of errors. Updating means more than uploading photos — each photo must be clarified and placed into the right category.",
      "With our highly experienced team, an MSI order can be updated in just a few minutes.",
    ],
    gallery: [{ src: "/images/msi-logo.png", alt: "MSI logo" }],
  },
  {
    slug: "in-field-express",
    title: "In-Field Express",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/client-infield-express.png",
    imageAlt: "In-Field Express order update screen",
    fit: "cover",
    heading: "In-Field Express",
    paragraphs: [
      "In-Field Express lets our team update an order across a few pages quickly, and photo uploads are fast.",
      "Photos must be renamed before upload so they land in the correct position for categorisation — work our experienced team handles every day.",
    ],
    gallery: [
      {
        src: "/images/in-field-express-gallery.png",
        alt: "In-Field Express",
      },
    ],
  },
  {
    slug: "cyprexx",
    title: "Cyprexx",
    category: "Client Servers",
    parent: { label: "Client Servers", href: "/client-servers" },
    date: "Jun 2, 2021",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/developer.png",
    imageAlt: "A team member working at a computer",
    fit: "cover",
    heading: "Cyprexx",
    paragraphs: [
      "Cyprexx makes it simple to update an order. Property details appear on the client site, and updates go quickly because the server is responsive and easy for our Cyprexx team to use.",
    ],
  },
  {
    slug: "development",
    title: "Development & WordPress SEO",
    category: "Development",
    parent: { label: "News", href: "/news" },
    date: "Aug 12, 2026",
    author: "Peter Jackson",
    heroImage: "/images/developer.png",
    image: "/images/news-post-development.png",
    imageAlt: "An open-plan development office",
    fit: "cover",
    heading: "Websites, apps and SEO that grow your business",
    paragraphs: [
      "I specialise in WordPress and WooCommerce development — custom websites, online stores and Elementor designs. I also build fast web apps with Node.js and Next.js, cross-platform mobile apps with Flutter, and custom business sites, eCommerce platforms and dashboards, with ongoing maintenance and performance work included.",
      "My One Page WordPress SEO service helps your site rank: the goal is a clean, reliable, responsive and search-friendly WordPress site that strengthens your online presence.",
    ],
    included: {
      title: "One Page WordPress SEO includes",
      items: [
        "Keyword optimization",
        "SEO-friendly content and headings",
        "Meta title and description tuning",
        "Image optimization",
        "Internal linking",
      ],
    },
  },
  {
    slug: "winterization-orders",
    title: "Winterization Orders",
    category: "Winterization Orders",
    parent: { label: "News", href: "/news" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/hero-winterization.png",
    heading: "Winterization Orders",
    paragraphs: [
      "A photo set from winterization work orders updated by our team.",
    ],
    gallery: [
      {
        src: "/images/gallery-winterization-1.png",
        alt: "Antifreeze being poured into a sink",
      },
      {
        src: "/images/gallery-winterization-2.png",
        alt: "Antifreeze being poured into a washing machine",
      },
      {
        src: "/images/gallery-winterization-3.png",
        alt: "A technician draining an outside water line",
      },
      {
        src: "/images/gallery-winterization-4.png",
        alt: "An air compressor connected to laundry taps",
      },
      {
        src: "/images/gallery-winterization-5.png",
        alt: "A winterization notice on a toilet",
      },
      {
        src: "/images/gallery-winterization-6.png",
        alt: "A sealed sink and toilet",
      },
    ],
  },
  {
    slug: "grass-cut-trimming-orders",
    title: "Grass Cut & Trimming Orders",
    category: "Grass Cut & Trimming Orders",
    parent: { label: "News", href: "/news" },
    date: "Jun 13, 2021",
    author: "Peter Jackson",
    heroImage: "/images/service-grasscut.png",
    heading: "Grass Cut & Trimming Orders",
    paragraphs: [
      "A photo set from grass cut and shrub trimming orders updated by our team.",
    ],
    gallery: [
      {
        src: "/images/gallery-grass-cut-1.png",
        alt: "Grass cut and trimming order photo 1",
      },
      {
        src: "/images/gallery-grass-cut-2.png",
        alt: "Grass cut and trimming order photo 2",
      },
      {
        src: "/images/gallery-grass-cut-3.png",
        alt: "Grass cut and trimming order photo 3",
      },
      {
        src: "/images/gallery-grass-cut-4.png",
        alt: "Grass cut and trimming order photo 4",
      },
    ],
  },
  {
    slug: "maid-service-orders",
    title: "Maid Service Orders",
    category: "Maid Service Orders",
    parent: { label: "News", href: "/news" },
    date: "Jun 3, 2021",
    author: "Peter Jackson",
    heroImage: "/images/hero.png",
    heading: "Maid Service Orders",
    paragraphs: ["A photo set from maid service orders updated by our team."],
    gallery: [
      {
        src: "/images/gallery-maid-service-1.png",
        alt: "The maid service team cleaning a hallway",
      },
      {
        src: "/images/gallery-maid-service-2.png",
        alt: "A gloved hand wiping a tap",
      },
      {
        src: "/images/gallery-maid-service-3.png",
        alt: "Gloved hands cleaning a washbasin",
      },
      {
        src: "/images/gallery-maid-service-4.png",
        alt: "Maid service order photo 4",
      },
    ],
  },
  {
    slug: "maintenance-orders",
    title: "Maintenance Orders",
    category: "Maintenance Orders",
    parent: { label: "News", href: "/news" },
    date: "Nov 13, 2020",
    author: "Peter Jackson",
    heroImage: "/images/hero.png",
    heading: "Maintenance Orders",
    paragraphs: [
      "A photo set from property maintenance orders updated by our team.",
    ],
    gallery: [
      {
        src: "/images/gallery-maintenance-1.png",
        alt: "Workers carrying a discarded couch",
      },
      {
        src: "/images/gallery-maintenance-2.png",
        alt: "A worker clearing overgrown plants",
      },
      {
        src: "/images/gallery-maintenance-3.png",
        alt: "Hands fitting a door lock",
      },
      {
        src: "/images/gallery-maintenance-4.png",
        alt: "A key being placed in a lockbox",
      },
      {
        src: "/images/gallery-maintenance-5.png",
        alt: "A worker boarding up a window",
      },
      {
        src: "/images/gallery-maintenance-6.png",
        alt: "A house with boarded windows",
      },
    ],
  },
  {
    slug: "snow-removal-orders",
    title: "Snow Removal Orders",
    category: "Snow Removal Orders",
    parent: { label: "News", href: "/news" },
    date: "Nov 1, 2020",
    author: "Peter Jackson",
    heroImage: "/images/service-snow-removal.png",
    heading: "Snow Removal Orders",
    paragraphs: [
      "A photo set from driveway and walkway snow removal orders updated by our team.",
    ],
    gallery: [
      {
        src: "/images/gallery-snow-removal-1.png",
        alt: "A snow blower clearing a snow-covered path",
      },
      {
        src: "/images/gallery-snow-removal-2.png",
        alt: "A worker using a snow blower",
      },
      {
        src: "/images/gallery-snow-removal-3.png",
        alt: "A worker carrying equipment on a snowy driveway",
      },
    ],
  },
  {
    slug: "latest-news",
    title: "Latest News",
    category: "Latest News",
    parent: { label: "News", href: "/news" },
    date: "Nov 11, 2020",
    author: "Peter Jackson",
    heroImage: "/images/service-grasscut.png",
    image: "/images/special-offer.png",
    imageAlt: "Special offer sticker",
    heading: "50% off all grasscut and snow removal orders",
    paragraphs: [
      "We are offering 50% off on all grasscut and snow removal orders. Contact us to get started — email preservation.solution.us@gmail.com or call +353 89 440 0191.",
    ],
  },
]

export function postsUnder(parentHref: string) {
  return posts.filter((post) => post.parent.href === parentHref)
}

export const postCategories = [
  { label: "Client Servers", href: "/client-servers" },
  ...[
    ["Latest News", "Latest News"],
    ["Grass Cut & Trimming Orders", "Grass Cut & Trimming"],
    ["Snow Removal Orders", "Snow Removal"],
    ["Winterization Orders", "Winterization"],
    ["Maid Service Orders", "Maid Service"],
    ["Maintenance Orders", "Maintenance"],
  ].map(([label, filter]) => ({
    label,
    href: `/news?category=${encodeURIComponent(filter)}`,
  })),
  { label: "Ultra MFS Group", href: "/news" },
]

export const recentPosts = [featuredPost, ...newsPosts.slice(0, 4)].map(
  ({ title, date, href }) => ({ title, date, href })
)

export const searchablePosts: {
  title: string
  date: string
  text: string
  href?: string
}[] = [
  ...[featuredPost, ...newsPosts].map(({ title, date, text, href }) => ({
    title,
    date,
    text,
    href,
  })),
  ...clientServers.map(({ title, date, text, href }) => ({
    title,
    date,
    text,
    href,
  })),
]

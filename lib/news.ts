export const newsFilters = [
  "Latest News",
  "Grass Cut & Trimming",
  "Snow Removal",
  "Winterization",
  "Maid Service",
  "Maintenance",
  "Development",
]

export type NewsPost = {
  title: string
  tag: string
  date: string
  // Which filters show this post; the design only gives the tag.
  categories: string[]
  image: string
  imageAlt: string
  text: string
  /** Set once the post has a detail page. */
  href?: string
}

export const featuredPost: NewsPost = {
  title: "Development & WordPress SEO",
  href: "/news/development",
  tag: "Development",
  date: "Aug 12, 2026",
  categories: ["Development"],
  image: "/images/news-post-development.png",
  imageAlt: "An open-plan development office",
  text: "WordPress & WooCommerce development, fast Node.js/Next.js web apps and Flutter mobile apps — plus One Page WordPress SEO to help your site rank.",
}

export const newsPosts: NewsPost[] = [
  {
    title: "Winterization Orders",
    href: "/news/winterization-orders",
    tag: "Latest News",
    date: "Jun 13, 2021",
    categories: ["Latest News", "Winterization"],
    image: "/images/news-post-winterization.png",
    imageAlt: "A winterization work order photo of a sink",
    text: "Photo set from our recent winterization work orders.",
  },
  {
    title: "Grass Cut & Trimming Orders",
    href: "/news/grass-cut-trimming-orders",
    tag: "Grass Cut",
    date: "Jun 13, 2021",
    categories: ["Grass Cut & Trimming"],
    image: "/images/news-post-grass-cut.png",
    imageAlt: "A lawn mower cutting grass",
    text: "Before-and-after photos from grass cut and shrub trimming orders.",
  },
  {
    title: "Maid Service Orders",
    href: "/news/maid-service-orders",
    tag: "Latest News",
    date: "Jun 3, 2021",
    categories: ["Latest News", "Maid Service"],
    image: "/images/news-post-maid-service.png",
    imageAlt: "A maid service team at work",
    text: "Photo set from maid service orders updated by our team.",
  },
  {
    title: "Maintenance Orders",
    href: "/news/maintenance-orders",
    tag: "Latest News",
    date: "Nov 13, 2020",
    categories: ["Latest News", "Maintenance"],
    image: "/images/news-post-maintenance.png",
    imageAlt: "Workers carrying out property maintenance",
    text: "Photo set from property maintenance work orders.",
  },
  {
    title: "Latest News",
    href: "/news/latest-news",
    tag: "Latest News",
    date: "Nov 11, 2020",
    categories: ["Latest News"],
    image: "/images/special-offer.png",
    imageAlt: "Special offer sticker",
    text: "50% off all grasscut and snow removal orders — contact us to get started.",
  },
  {
    title: "Snow Removal Orders",
    href: "/news/snow-removal-orders",
    tag: "Latest News",
    date: "Nov 1, 2020",
    categories: ["Latest News", "Snow Removal"],
    image: "/images/news-post-snow-removal.png",
    imageAlt: "A snow blower clearing a driveway",
    text: "Photo set from driveway and walkway snow removal orders.",
  },
]

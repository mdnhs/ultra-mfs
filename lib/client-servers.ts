// `fit: "contain"` marks a logo; screenshots and photos fill the frame.
type ClientServer = {
  title: string
  platform: string
  date: string
  image: string
  imageAlt: string
  fit: string
  text: string
  /** Set once the post has a detail page. */
  href?: string
}

export const clientServers: ClientServer[] = [
  {
    title: "AFAS",
    platform: "AFAS",
    href: "/client-servers/posts/afas",
    date: "Jun 13, 2021",
    image: "/images/platform-myfastrack.png",
    imageAlt: "myFASTrack logo",
    fit: "contain",
    text: "A good server for entering orders, with few items needed and fast photo uploads.",
  },
  {
    title: "Safeguard",
    platform: "Safeguard",
    href: "/client-servers/posts/safeguard",
    date: "Jun 13, 2021",
    image: "/images/about.png",
    imageAlt: "The team working together at a desk",
    fit: "cover",
    text: "Older-style updating with separate pages for property info, bids and completions.",
  },
  {
    title: "M&M",
    platform: "M&M",
    href: "/client-servers/posts/mm",
    date: "Jun 13, 2021",
    image: "/images/platform-mortgage-services.png",
    imageAlt: "Mortgage Services logo",
    fit: "contain",
    text: "Single-page updating with bids, completions and property info, plus the PPW option.",
  },
  {
    title: "MSI",
    platform: "MSI",
    href: "/client-servers/posts/msi",
    date: "Jun 13, 2021",
    image: "/images/client-msi.png",
    imageAlt: "MSI order update screen",
    fit: "cover",
    text: "A step-by-step update process where every photo is clarified and categorised.",
  },
  {
    title: "In-Field Express",
    platform: "In-Field Express",
    href: "/client-servers/posts/in-field-express",
    date: "Jun 13, 2021",
    image: "/images/client-infield-express.png",
    imageAlt: "In-Field Express order update screen",
    fit: "cover",
    text: "Quick updates across a few pages, with photos renamed so they land in the right place.",
  },
  {
    title: "Cyprexx",
    platform: "Cyprexx",
    href: "/client-servers/posts/cyprexx",
    date: "Jun 2, 2021",
    image: "/images/developer.png",
    imageAlt: "A team member working at a computer",
    fit: "cover",
    text: "A simple, responsive server with property details shown on the client site.",
  },
  {
    title: "LPS or ServiceLink",
    href: "/client-servers/posts/lps-servicelink",
    platform: "LPS / ServiceLink",
    date: "Nov 13, 2020",
    image: "/images/platform-servicelink.png",
    imageAlt: "ServiceLink logo",
    fit: "contain",
    text: "A well-organised client server with photos categorised under completions and bids.",
  },
  {
    title: "MCS",
    platform: "MCS",
    href: "/client-servers/posts/mcs",
    date: "Nov 13, 2020",
    image: "/images/platform-mcs.png",
    imageAlt: "MCS logo",
    fit: "contain",
    text: "Vendor360 — clean, detailed invoices, bids and completions from our MCS team.",
  },
]

// Filter order as designed; it differs from the card order.
export const clientServerFilters = [
  "MCS",
  "LPS / ServiceLink",
  "M&M",
  "Safeguard",
  "AFAS",
  "MSI",
  "In-Field Express",
  "Cyprexx",
]

type ClientServerGuide = {
  slug: string
  title: string
  intro: string
  heroImage: string
  image: string
  imageAlt: string
  blocks: { heading: string; paragraphs: string[] }[]
  included?: string[]
}

export const clientServerGuides: ClientServerGuide[] = [
  {
    slug: "mm-safeguard",
    title: "M&M · Safeguard",
    intro:
      "Fast one-page updating on M&M, and careful step-by-step updating on Safeguard.",
    heroImage: "/images/developer.png",
    image: "/images/about.png",
    imageAlt: "The team working together at a desk",
    blocks: [
      {
        heading: "M&M",
        paragraphs: [
          "M&M is a popular service where work orders are updated on a single page — bids, completions and all property details together. Photo uploads used to be slow but are now much faster, and the Property Preservation Wizard (PPW) has a “send result” option that uploads photos straight to the M&M site.",
        ],
      },
      {
        heading: "Safeguard",
        paragraphs: [
          "Safeguard follows an older style of updating work orders to match client needs, with property info, bids, invoices and completions on separate pages. Orders can be checked with the PDF “preview update summary”. Photo uploads take longer, but every order is still updated carefully.",
        ],
      },
    ],
  },
  {
    slug: "mcs-lps",
    title: "MCS · LPS",
    intro:
      "Clean, detailed MCS work orders on Vendor360, and well-organised ServiceLink (LPS) updating.",
    heroImage: "/images/developer.png",
    image: "/images/developer.png",
    imageAlt: "A team member updating work orders",
    blocks: [
      {
        heading: "MCS (Vendor360)",
        paragraphs: [
          "Vendor360 is one of the fastest platforms in property preservation. Our MCS team delivers clean, detailed work orders, updating invoices, bids and completions to each client’s requirements.",
        ],
      },
      {
        heading: "LPS (ServiceLink)",
        paragraphs: [
          "ServiceLink (LPS) has been a client favourite for updating work orders since 2015. It’s well organised, photos can be categorised in both completions and bids, and the price section is updated before the photo section is finalised.",
        ],
      },
    ],
  },
  {
    slug: "salesforce",
    title: "Salesforce",
    intro:
      "A fast, recently updated server with quick photo uploads — handled by our experienced team.",
    heroImage: "/images/about.png",
    image: "/images/developer.png",
    imageAlt: "A team member entering orders",
    blocks: [
      {
        heading: "Fast order entry on Salesforce",
        paragraphs: [
          "Salesforce is a fast, recently updated system for entering orders, with very little setup time. Photo uploads are quick, and our team is highly experienced with it.",
        ],
      },
    ],
    included: [
      "Fast, recently updated server",
      "Little setup time per order",
      "Quick photo uploads",
      "Experienced Salesforce team",
    ],
  },
  {
    slug: "extension-updating",
    title: "Extension Updating",
    intro:
      "Confidential extension updating, property address sheets and related data entry.",
    heroImage: "/images/about.png",
    image: "/images/about.png",
    imageAlt: "The team working together at a desk",
    blocks: [
      {
        heading: "Confidential extension updating",
        paragraphs: [
          "We handle extension updating for many types of work, confidentially, with staff always ready for this kind of work.",
          "We also build property address sheets with the relevant data for updating — and we’re quick to learn new things.",
        ],
      },
    ],
    included: [
      "Confidential handling",
      "Dedicated, ready staff",
      "Property address sheets",
      "Related data entry",
    ],
  },
]

export const clientServerGuideLinks = [
  { label: "M&M · Safeguard", href: "/client-servers/mm-safeguard" },
  { label: "MCS · LPS", href: "/client-servers/mcs-lps" },
  { label: "Salesforce", href: "/client-servers/salesforce" },
  { label: "Extension Updating", href: "/client-servers/extension-updating" },
]

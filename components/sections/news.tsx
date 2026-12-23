import Image from "next/image"

import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/site/button-link"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { SectionHeader } from "@/components/site/section-header"

const featured = {
  tag: "Development",
  title: "Development & WordPress SEO",
  text: "I specialize in WordPress and WooCommerce development, creating custom websites, online stores, and…",
  image: "/images/news-development.png",
  href: "/news/development",
}

const sidePosts = [
  {
    tag: "Inspection",
    title: "Inspection updates across Salesforce, FAS & EZ",
    text: "How our team keeps every inspection order accurate across the major vendor systems.",
    image: "/images/service-inspection.png",
    href: "/services/inspection",
  },
  {
    tag: "Snow Removal",
    title: "Snow removal orders: driveways, walkways & salt",
    text: "What we check on every snow order before it’s updated and submitted.",
    image: "/images/service-snow-removal.png",
    href: "/news/snow-removal-orders",
  },
]

function Post({
  post,
  featured = false,
}: {
  post: (typeof sidePosts)[number] & { href?: string }
  featured?: boolean
}) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-3xl bg-muted p-4",
        featured ? "gap-5" : "flex-1 gap-6 sm:flex-row"
      )}
    >
      <div
        className={cn(
          "relative shrink-0",
          featured
            ? "min-h-60 flex-1"
            : "h-48 sm:h-auto sm:min-h-[224px] sm:w-[220px]"
        )}
      >
        <Image
          src={post.image}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 560px, 100vw" : "220px"}
          className="rounded-2xl object-cover"
        />
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-col items-start",
          featured ? "gap-3 px-2 pb-3" : "flex-1 gap-2.5 pr-2"
        )}
      >
        <p className="rounded-full border border-gold-100 bg-gold-50 px-3.5 py-1.5 text-sm leading-normal font-semibold text-gold-700">
          {post.tag}
        </p>
        <h3
          className={cn(
            "leading-[1.35] font-bold",
            featured ? "text-[26px]" : "text-xl"
          )}
        >
          {post.title}
        </h3>
        <p className="text-base leading-[1.65] text-muted-foreground">
          {post.text}
        </p>
        <a
          href={post.href ?? "#"}
          className="flex items-center gap-2 text-base leading-normal font-bold hover:underline"
        >
          Read On<span className="sr-only">: {post.title}</span>
          <Icon name="arrow-right" size={18} />
        </a>
      </div>
    </article>
  )
}

export function News() {
  return (
    <Section id="news" containerClassName="flex flex-col gap-12">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader eyebrow="News" title="Latest from our blog" />
        <ButtonLink href="/news" variant="dark">
          View All Posts
          <Icon name="arrow-right-white" size={18} />
        </ButtonLink>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Post post={featured} featured />
        <div className="flex flex-col gap-6">
          {sidePosts.map((post) => (
            <Post key={post.title} post={post} />
          ))}
        </div>
      </div>
    </Section>
  )
}

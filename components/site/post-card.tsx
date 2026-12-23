import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/site/icon"

export function PostCard({
  tag,
  title,
  text,
  image,
  imageAlt,
  fit = "cover",
  featured = false,
  href,
}: {
  tag: string
  title: string
  text: string
  image: string
  imageAlt: string
  fit?: "cover" | "contain"
  featured?: boolean
  href?: string
}) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-3xl bg-muted p-4",
        featured ? "gap-5 lg:flex-row lg:items-center lg:gap-12" : "gap-5"
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-2xl",
          featured ? "h-[220px] sm:h-[360px] lg:w-[620px]" : "h-[220px]",
          fit === "contain" && "border bg-white"
        )}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          loading="eager"
          sizes={
            featured
              ? "(min-width: 1024px) 620px, 100vw"
              : "(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
          }
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      </div>
      <div
        className={cn(
          "flex flex-1 flex-col items-start px-2",
          featured ? "gap-4 pb-3 lg:pr-8 lg:pb-0" : "gap-3 pb-3"
        )}
      >
        <p className="rounded-full border border-gold-100 bg-gold-50 px-3.5 py-1.5 text-sm leading-normal font-semibold text-gold-700">
          {tag}
        </p>
        <h3
          className={cn(
            featured
              ? "text-2xl leading-[1.15] font-extrabold tracking-[-0.01em] sm:text-[32px]"
              : "text-xl leading-[1.35] font-bold"
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "text-muted-foreground",
            // The size goes first: cn() drops a leading-* that precedes it.
            featured
              ? "text-lg leading-[1.65]"
              : "flex-1 text-base leading-[1.65]"
          )}
        >
          {text}
        </p>
        {href ? (
          // The stretched link makes the whole card clickable.
          <Link
            href={href}
            className="flex items-center gap-2 text-base leading-normal font-bold after:absolute after:inset-0 hover:underline"
          >
            Read On<span className="sr-only">: {title}</span>
            <Icon name="arrow-right" size={18} />
          </Link>
        ) : (
          // Not a link until the detail page exists.
          <p className="flex items-center gap-2 text-base leading-normal font-bold">
            Read On
            <Icon name="arrow-right" size={18} />
          </p>
        )}
      </div>
    </article>
  )
}

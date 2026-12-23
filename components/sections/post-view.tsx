import Image from "next/image"

import type { Post } from "@/lib/posts"
import { cn } from "@/lib/utils"
import { Cta } from "@/components/sections/cta"
import { BlogSidebar } from "@/components/site/blog-sidebar"
import { CheckItem } from "@/components/site/check-item"
import { Icon } from "@/components/site/icon"
import { PageHero } from "@/components/site/page-hero"
import { Section } from "@/components/site/section"
import { ShareRow } from "@/components/site/share-row"
import { Separator } from "@/components/ui/separator"

export function PostView({ post }: { post: Post }) {
  return (
    <>
      <PageHero
        parent={post.parent}
        title={post.title}
        description={`${post.date} · by ${post.author}`}
        image={post.heroImage}
      />
      <Section containerClassName="flex flex-col gap-12 lg:flex-row lg:items-start">
        <article className="flex min-w-0 flex-1 flex-col gap-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm leading-normal font-medium text-muted-foreground">
            <p className="rounded-full border border-gold-100 bg-gold-50 px-3.5 py-1.5 font-semibold text-gold-700">
              {post.category}
            </p>
            <p className="flex items-center gap-2">
              <Icon name="fact-calendar" size={18} />
              {post.date}
            </p>
            <p className="flex items-center gap-2">
              <Icon name="user" size={18} />
              {post.author}
            </p>
          </div>
          {post.image && (
            <div
              className={cn(
                "relative h-56 overflow-hidden rounded-3xl",
                // Logos sit in a shorter box than photos.
                post.fit === "contain"
                  ? "border bg-white sm:h-[300px]"
                  : "sm:h-[420px]"
              )}
            >
              <Image
                src={post.image}
                alt={post.imageAlt ?? ""}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 792px, 100vw"
                className={
                  post.fit === "contain" ? "object-contain" : "object-cover"
                }
              />
            </div>
          )}
          <h2 className="text-2xl leading-[1.15] font-extrabold tracking-[-0.01em] sm:text-[32px]">
            {post.heading}
          </h2>
          {post.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg leading-[1.65] text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
          {post.gallery && (
            <ul className="grid gap-4 sm:grid-cols-2">
              {post.gallery.map((photo) => (
                <li
                  key={photo.src}
                  className="relative h-[260px] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 388px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
          {post.included && (
            <div className="flex flex-col gap-4 rounded-[20px] bg-muted p-6 sm:p-8">
              <h3 className="text-xl leading-[1.35] font-bold">
                {post.included.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {post.included.items.map((item) => (
                  <CheckItem key={item}>{item}</CheckItem>
                ))}
              </ul>
            </div>
          )}
          <Separator className="h-px w-full" />
          <ShareRow />
        </article>
        <BlogSidebar />
      </Section>
      <Cta />
    </>
  )
}

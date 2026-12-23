"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

import { postCategories, recentPosts, searchablePosts } from "@/lib/posts"
import { Icon } from "@/components/site/icon"
import { Input } from "@/components/ui/input"

const panel = "flex flex-col rounded-[20px] bg-muted p-6"

export function BlogSidebar() {
  const [query, setQuery] = useState("")
  const term = query.trim().toLowerCase()
  const results: { title: string; date: string; href?: string }[] = term
    ? searchablePosts.filter((post) =>
        `${post.title} ${post.text}`.toLowerCase().includes(term)
      )
    : recentPosts

  return (
    <aside className="flex w-full flex-col gap-6 lg:w-[360px] lg:shrink-0">
      <div className="flex items-center gap-2.5 rounded-xl border bg-muted px-[18px] focus-within:border-ring">
        <Icon name="search" size={20} />
        <Input
          type="search"
          aria-label="Search posts"
          placeholder="Search posts…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-auto border-0 bg-transparent px-0 py-[15px] text-base leading-[1.65] shadow-none focus-visible:ring-0 md:text-base"
        />
      </div>

      <nav aria-label="Categories" className={`${panel} gap-1`}>
        <h2 className="text-lg leading-[1.35] font-bold">Categories</h2>
        <ul className="flex flex-col gap-1">
          {postCategories.map((category) => (
            <li key={category.label} className="border-b">
              <Link
                href={category.href}
                className="flex items-center justify-between py-2.5 text-base leading-[1.65] hover:text-gold-700"
              >
                {category.label}
                <Icon name="arrow-right-small" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${panel} gap-4`}>
        <h2 className="text-lg leading-[1.35] font-bold">
          {term ? "Search results" : "Recent Posts"}
        </h2>
        <ul aria-live="polite" className="flex flex-col gap-4">
          {results.map((post) => (
            <li key={post.title} className="flex flex-col gap-1">
              {post.href ? (
                <Link
                  href={post.href}
                  className="text-base leading-[1.65] font-semibold hover:underline"
                >
                  {post.title}
                </Link>
              ) : (
                <p className="text-base leading-[1.65] font-semibold">
                  {post.title}
                </p>
              )}
              <p className="text-sm leading-normal font-medium text-muted-foreground">
                {post.date}
              </p>
            </li>
          ))}
          {results.length === 0 && (
            <li className="text-muted-foreground">No posts found.</li>
          )}
        </ul>
      </div>

      <div className="flex flex-col gap-3.5 rounded-[20px] bg-navy-900 p-7">
        <Image
          src="/images/logo.png"
          alt="Ultra MFS Group"
          width={150}
          height={40}
          className="h-10 w-[150px] object-contain"
        />
        <p className="text-base leading-[1.65] text-white/70">
          A one-stop solution for preservation work orders, with a QC team that
          follows every order to final submission.
        </p>
      </div>
    </aside>
  )
}

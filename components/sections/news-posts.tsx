"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"

import { FilterBar } from "@/components/site/filter-bar"
import { PostCard } from "@/components/site/post-card"
import { Section } from "@/components/site/section"
import { featuredPost, newsFilters, newsPosts } from "@/lib/news"

const all = "All Posts"

export function NewsPosts() {
  const category = useSearchParams().get("category")
  const [filter, setFilter] = useState(
    category && newsFilters.includes(category) ? category : all
  )
  const matches = (categories: string[]) =>
    filter === all || categories.includes(filter)
  const posts = newsPosts.filter((post) => matches(post.categories))

  return (
    <Section
      className="bg-background"
      containerClassName="flex flex-col gap-10"
    >
      <h2 className="sr-only">All news</h2>
      <FilterBar
        label="Filter by category"
        options={[all, ...newsFilters]}
        value={filter}
        onChange={setFilter}
      />
      <div aria-live="polite" className="flex flex-col gap-6">
        {matches(featuredPost.categories) && (
          <PostCard
            {...featuredPost}
            tag={`${featuredPost.tag} · ${featuredPost.date}`}
            featured
          />
        )}
        {posts.length > 0 && (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.title}>
                <PostCard {...post} tag={`${post.tag} · ${post.date}`} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

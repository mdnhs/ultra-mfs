"use client"

import { useState } from "react"

import { FilterBar } from "@/components/site/filter-bar"
import { PostCard } from "@/components/site/post-card"
import { Section } from "@/components/site/section"
import { clientServerFilters, clientServers } from "@/lib/client-servers"

const all = "All Servers"

export function ClientServerPosts() {
  const [filter, setFilter] = useState(all)
  const posts = clientServers.filter(
    (post) => filter === all || post.platform === filter
  )

  return (
    <Section
      className="bg-background"
      containerClassName="flex flex-col gap-10"
    >
      <h2 className="sr-only">Platforms we work with</h2>
      <FilterBar
        label="Filter by platform"
        options={[all, ...clientServerFilters]}
        value={filter}
        onChange={setFilter}
      />
      <ul
        aria-live="polite"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {posts.map((post) => (
          <li key={post.title}>
            <PostCard
              tag={`${post.platform} · ${post.date}`}
              title={post.title}
              text={post.text}
              image={post.image}
              imageAlt={post.imageAlt}
              fit={post.fit === "contain" ? "contain" : "cover"}
              href={post.href}
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}

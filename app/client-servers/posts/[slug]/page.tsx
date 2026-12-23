import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { postsUnder } from "@/lib/posts"
import { PostView } from "@/components/sections/post-view"

export const dynamicParams = false

const posts = postsUnder("/client-servers")

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

async function getPost(params: Promise<{ slug: string }>) {
  const { slug } = await params
  return posts.find((post) => post.slug === slug) ?? notFound()
}

export async function generateMetadata({
  params,
}: PageProps<"/client-servers/posts/[slug]">): Promise<Metadata> {
  const post = await getPost(params)
  return {
    title: `${post.title} — Ultra MFS Group`,
    description: post.paragraphs[0],
  }
}

export default async function PostPage({
  params,
}: PageProps<"/client-servers/posts/[slug]">) {
  return <PostView post={await getPost(params)} />
}

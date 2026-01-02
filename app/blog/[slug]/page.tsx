"use client"

import { useEffect, useState } from "react"
import { useParams, notFound } from "next/navigation"
import { BlogPostClient } from "./blog-post-client"
import { blogStore, BlogPost } from "@/lib/blog-store"

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    const foundPost = blogStore.getBySlug(slug)
    if (foundPost && foundPost.status === "published") {
      setPost(foundPost)
      // Get related posts from same category
      const related = blogStore.getPublished()
        .filter(p => p.id !== foundPost.id && p.category === foundPost.category)
        .slice(0, 3)
      setRelatedPosts(related)
    }
    setLoading(false)
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been removed.</p>
        <a href="/blog" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          Back to Blog
        </a>
      </div>
    )
  }

  return <BlogPostClient post={post} relatedPosts={relatedPosts} />
}

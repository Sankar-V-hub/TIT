"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, Tag, User, Share2, Twitter, Linkedin, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { BlogPost } from "@/lib/blog-store"
import { useState } from "react"

interface BlogPostClientProps {
  post: BlogPost
  relatedPosts?: BlogPost[]
}

export function BlogPostClient({ post, relatedPosts = [] }: BlogPostClientProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = (platform: "twitter" | "linkedin") => {
    const url = encodeURIComponent(window.location.href)
    const title = encodeURIComponent(post.title)

    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, "_blank")
    } else {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank")
    }
  }

  // Convert markdown-like content to HTML
  const renderContent = (content: string) => {
    return content
      .split('\n\n')
      .map((paragraph, index) => {
        // Handle headers
        if (paragraph.startsWith('## ')) {
          return `<h2 class="text-2xl font-bold mt-8 mb-4 text-foreground">${paragraph.replace('## ', '')}</h2>`
        }
        if (paragraph.startsWith('### ')) {
          return `<h3 class="text-xl font-semibold mt-6 mb-3 text-foreground">${paragraph.replace('### ', '')}</h3>`
        }
        // Handle lists
        if (paragraph.startsWith('- ')) {
          const items = paragraph.split('\n').map(item =>
            `<li class="flex items-start gap-2 mb-2"><span class="text-primary mt-1.5">•</span><span>${item.replace('- ', '')}</span></li>`
          ).join('')
          return `<ul class="my-4 space-y-1">${items}</ul>`
        }
        // Handle bold text
        const formattedParagraph = paragraph
          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')

        return `<p class="mb-4 leading-relaxed">${formattedParagraph}</p>`
      })
      .join('')
  }

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 hover:bg-primary/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </Link>
        </motion.div>

        {/* Hero Section with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: -10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
          style={{ perspective: "1500px" }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
            >
              {post.category}
            </motion.span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
              <span className="text-primary font-medium">| {post.authorRole}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime} min read</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Featured Image with 3D effect */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: -5 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{
            scale: 1.01,
            rotateY: 2,
            boxShadow: "0 30px 60px rgba(0,0,0,0.15)"
          }}
          className="relative aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl"
          style={{ transformStyle: "preserve-3d", perspective: "1500px" }}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 prose dark:prose-invert max-w-none"
          >
            <div
              className="text-lg leading-relaxed text-muted-foreground space-y-2 text-justify"
              dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
            />
          </motion.article>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Author Card with 3D effect */}
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 3 }}
              className="bg-card border rounded-xl p-6 sticky top-24"
              style={{ transformStyle: "preserve-3d" }}
            >
              <h3 className="font-bold mb-2">About Author</h3>
              <p className="text-lg font-medium text-foreground mb-1">{post.author}</p>
              <p className="text-sm text-primary">{post.authorRole}</p>
            </motion.div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card border rounded-xl p-6"
              >
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium hover:bg-primary/20 transition-colors cursor-pointer"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Share Section */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-card border rounded-xl p-6"
            >
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Share Article
              </h3>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare("twitter")}
                  className="flex-1"
                >
                  <Twitter className="w-4 h-4 mr-2" />
                  Twitter
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleShare("linkedin")}
                  className="flex-1"
                >
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyLink}
                className="w-full mt-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </>
                )}
              </Button>
            </motion.div>

            {/* CTA */}
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 2 }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-6"
              style={{ transformStyle: "preserve-3d" }}
            >
              <h3 className="font-bold mb-2">Want to Learn More?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get insights directly to your inbox with our monthly newsletter.
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90">Subscribe</Button>
            </motion.div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card border rounded-xl p-6"
              >
                <h3 className="font-bold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="block group">
                      <motion.div
                        whileHover={{ x: 4 }}
                        className="space-y-1"
                      >
                        <h4 className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">{relatedPost.readTime} min read</p>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 pt-12 border-t"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Link href="/blog" className="group">
              <motion.div
                whileHover={{ x: -4 }}
                className="flex items-center gap-3"
              >
                <ArrowLeft className="w-5 h-5 group-hover:text-primary transition-colors" />
                <div>
                  <p className="text-sm text-muted-foreground">Previous</p>
                  <h3 className="font-bold group-hover:text-primary transition-colors">
                    Back to All Articles
                  </h3>
                </div>
              </motion.div>
            </Link>

            <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground">Share:</p>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare("twitter")}
                  className="p-2 rounded-full bg-secondary hover:bg-primary/10 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare("linkedin")}
                  className="p-2 rounded-full bg-secondary hover:bg-primary/10 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyLink}
                  className="p-2 rounded-full bg-secondary hover:bg-primary/10 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

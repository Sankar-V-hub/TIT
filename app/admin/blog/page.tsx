"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { blogStore, BlogPost, generateSlug, calculateReadTime } from "@/lib/blog-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Search,
  ArrowLeft,
  Save,
  X,
  FileText,
  Calendar,
  User,
  Tag
} from "lucide-react"

type EditorMode = "list" | "create" | "edit"

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [mode, setMode] = useState<EditorMode>("list")
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all")
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    authorRole: "",
    category: "",
    excerpt: "",
    content: "",
    image: "",
    tags: "",
    status: "draft" as "draft" | "published"
  })

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = () => {
    setPosts(blogStore.getAll())
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || post.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const resetForm = () => {
    setFormData({
      title: "",
      author: "",
      authorRole: "",
      category: "",
      excerpt: "",
      content: "",
      image: "",
      tags: "",
      status: "draft"
    })
  }

  const handleCreate = () => {
    resetForm()
    setEditingPost(null)
    setMode("create")
  }

  const handleEdit = (post: BlogPost) => {
    setFormData({
      title: post.title,
      author: post.author,
      authorRole: post.authorRole,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      image: post.image,
      tags: post.tags.join(", "),
      status: post.status
    })
    setEditingPost(post)
    setMode("edit")
  }

  const handleSave = () => {
    const postData = {
      slug: generateSlug(formData.title),
      title: formData.title,
      author: formData.author,
      authorRole: formData.authorRole,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      readTime: calculateReadTime(formData.content),
      category: formData.category,
      excerpt: formData.excerpt,
      image: formData.image || "/blog/default-blog.jpg",
      content: formData.content,
      tags: formData.tags.split(",").map(tag => tag.trim()).filter(Boolean),
      status: formData.status
    }

    if (mode === "create") {
      blogStore.create(postData)
    } else if (mode === "edit" && editingPost) {
      blogStore.update(editingPost.id, postData)
    }

    loadPosts()
    setMode("list")
    resetForm()
  }

  const handleDelete = (id: string) => {
    blogStore.delete(id)
    loadPosts()
    setDeleteConfirm(null)
  }

  const handleToggleStatus = (post: BlogPost) => {
    blogStore.update(post.id, {
      status: post.status === "published" ? "draft" : "published"
    })
    loadPosts()
  }

  const handleCancel = () => {
    setMode("list")
    resetForm()
    setEditingPost(null)
  }

  return (
    <div className="min-h-screen py-10 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/admin" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Blog Management</h1>
              <p className="text-muted-foreground mt-1">Create, edit, and manage your blog posts</p>
            </div>
            {mode === "list" && (
              <Button onClick={handleCreate} className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
            )}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {mode === "list" ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex gap-2">
                  {(["all", "published", "draft"] as const).map((status) => (
                    <Button
                      key={status}
                      variant={statusFilter === status ? "default" : "outline"}
                      onClick={() => setStatusFilter(status)}
                      className="capitalize"
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{posts.length}</p>
                      <p className="text-sm text-muted-foreground">Total Posts</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-green-500/10">
                      <Eye className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{posts.filter(p => p.status === "published").length}</p>
                      <p className="text-sm text-muted-foreground">Published</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-6 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-yellow-500/10">
                      <EyeOff className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{posts.filter(p => p.status === "draft").length}</p>
                      <p className="text-sm text-muted-foreground">Drafts</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Posts List */}
              <div className="space-y-4">
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-12 bg-card rounded-xl border border-border">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No posts found</h3>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery ? "Try adjusting your search" : "Create your first blog post"}
                    </p>
                    {!searchQuery && (
                      <Button onClick={handleCreate}>
                        <Plus className="w-4 h-4 mr-2" />
                        Create Post
                      </Button>
                    )}
                  </div>
                ) : (
                  filteredPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={post.status === "published" ? "default" : "secondary"}>
                              {post.status}
                            </Badge>
                            <Badge variant="outline">{post.category}</Badge>
                          </div>
                          <h3 className="text-lg font-semibold mb-1">{post.title}</h3>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {post.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              {post.tags.slice(0, 2).join(", ")}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleStatus(post)}
                            title={post.status === "published" ? "Unpublish" : "Publish"}
                          >
                            {post.status === "published" ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(post)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => setDeleteConfirm(post.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          <Link href={`/blog/${post.slug}`} target="_blank">
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </Link>
                        </div>
                      </div>

                      {/* Delete Confirmation */}
                      <AnimatePresence>
                        {deleteConfirm === post.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-border"
                          >
                            <p className="text-sm text-muted-foreground mb-3">
                              Are you sure you want to delete this post? This action cannot be undone.
                            </p>
                            <div className="flex gap-2">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(post.id)}
                              >
                                Delete
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setDeleteConfirm(null)}
                              >
                                Cancel
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="editor"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-card rounded-xl border border-border p-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">
                  {mode === "create" ? "Create New Post" : "Edit Post"}
                </h2>
                <Button variant="ghost" onClick={handleCancel}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter post title"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Author & Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Author *</label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      placeholder="Author name"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Author Role</label>
                    <input
                      type="text"
                      value={formData.authorRole}
                      onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                      placeholder="e.g., Content Strategist"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category *</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="e.g., Marketing, SEO, Design"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "draft" | "published" })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label className="block text-sm font-medium mb-2">Featured Image URL</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/blog/your-image.jpg"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="AI, Marketing, Strategy"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-sm font-medium mb-2">Excerpt *</label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Brief summary of the post (displayed in listings)"
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-medium mb-2">Content * (Markdown supported)</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Write your blog post content here. You can use Markdown formatting."
                    rows={15}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:border-primary transition-colors resize-none font-mono text-sm"
                  />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-4 pt-4 border-t border-border">
                  <Button variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={!formData.title || !formData.author || !formData.category || !formData.excerpt || !formData.content}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {mode === "create" ? "Create Post" : "Save Changes"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

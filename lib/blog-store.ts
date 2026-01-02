// Blog Store - In-memory store with localStorage persistence for CRUD operations

export type BlogPost = {
  id: string
  slug: string
  title: string
  author: string
  authorRole: string
  date: string
  readTime: number
  category: string
  excerpt: string
  image: string
  content: string
  tags: string[]
  status: "draft" | "published"
  createdAt: string
  updatedAt: string
}

// Initial blog posts data
const initialBlogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "ai-marketing-future",
    title: "The Future of Marketing is AI: Why Every Brand Needs an AI Strategy Now",
    author: "Dhanalakshmi Senthilkumar",
    authorRole: "Data Analyst & AI Specialist",
    date: "December 10, 2024",
    readTime: 10,
    category: "AI & Marketing",
    excerpt: "AI is reshaping marketing. Discover how leading brands are leveraging machine learning to create personalized experiences, increase conversions by 35%, and achieve sustainable growth.",
    image: "/blog/ai-marketing-future.jpg",
    content: `Artificial Intelligence has moved from buzzword to business imperative. The brands leading their industries aren't just adopting AI—they're building it into their marketing DNA.

## The AI Marketing Revolution is Here

The data is compelling. Companies using AI for marketing see 50% improvement in lead quality, 35% increase in conversion rates, and 40% reduction in customer acquisition costs. But beyond the metrics, AI enables something fundamental: understanding customers at scale and delivering hyper-personalized experiences in real-time.

## Why AI Matters Now More Than Ever

The competitive landscape has changed. Brands that don't implement AI are falling behind. Your competitors are:
- Using predictive analytics to find high-value prospects
- Personalizing content and offers at scale
- Automating customer service while improving satisfaction
- Creating dynamic pricing and recommendations
- Generating content 10x faster

## The Four Pillars of AI Marketing

### 1. Predictive Analytics & Lead Scoring
Know what your customers will do before they do it. Predictive models analyze historical data to forecast buying behavior, churn risk, customer lifetime value, and purchase propensity with 80-90% accuracy.

### 2. Personalization at Scale
Gone are the days of one-size-fits-all messaging. AI enables true 1-to-1 personalization across millions of interactions.

### 3. Content Generation & Optimization
AI copilots are accelerating content creation without sacrificing quality. From email subject lines to social posts, video scripts, blog content, and sales copy.

### 4. Customer Service Automation & Chatbots
AI chatbots are handling 85% of customer service interactions, freeing up your team for complex issues.

## The Bottom Line

The question isn't "Should we invest in AI marketing?" It's "Can we afford not to?"`,
    tags: ["AI", "Marketing", "Automation", "Personalization", "Future Trends"],
    status: "published",
    createdAt: "2024-12-10T10:00:00Z",
    updatedAt: "2024-12-10T10:00:00Z"
  },
  {
    id: "2",
    slug: "seo-trends-2025",
    title: "SEO in 2025: Core Ranking Factors Every Digital Marketer Must Know",
    author: "Sankar Vengadesan",
    authorRole: "Full-Stack Developer & SEO Specialist",
    date: "December 8, 2024",
    readTime: 12,
    category: "SEO & SEM",
    excerpt: "Search algorithms are evolving faster than ever. Here's what actually matters for SEO in 2025, how to dominate rankings, and future-proof your strategy.",
    image: "/blog/seo-trends-2025.jpg",
    content: `Google's algorithm updates in 2024-2025 have fundamentally changed how we think about SEO. The days of simple keyword stuffing are long gone.

## The New SEO Trinity: E-E-A-T + Relevance

### Experience
Demonstrating real-world expertise. Google wants to know if you've actually done what you're writing about.

### Expertise
Building recognized authority in your niche through consistent, high-quality content.

### Authoritativeness
Getting cited and referenced by other authoritative sources in your industry.

### Trustworthiness
Security, transparency, and honest messaging are no longer optional.

## Technical SEO: The Non-Negotiable Foundation

Core Web Vitals aren't just nice to have—they're a ranking factor.

**Critical metrics to monitor:**
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- First Input Delay (FID): < 100ms

## The Bottom Line

SEO success comes from understanding your audience deeply, creating genuinely valuable content, maintaining excellent technical standards, and building authority over time.`,
    tags: ["SEO", "SEM", "Rankings", "Algorithm Updates", "Technical SEO"],
    status: "published",
    createdAt: "2024-12-08T10:00:00Z",
    updatedAt: "2024-12-08T10:00:00Z"
  },
  {
    id: "3",
    slug: "social-media-roi",
    title: "Measuring Social Media ROI: Stop Vanity Metrics, Start Real Impact",
    author: "Vignesh Mohan",
    authorRole: "Digital Marketing Specialist",
    date: "December 5, 2024",
    readTime: 9,
    category: "Social Media",
    excerpt: "Likes and follows don't drive revenue. Learn the metrics that actually matter, how to prove social media's business impact, and optimize spend.",
    image: "/blog/social-media-roi.jpg",
    content: `Most brands are tracking the wrong metrics on social media. Vanity metrics feel good but don't drive business results.

## The Vanity Metrics Problem

### What Most Brands Measure (And Why It's Wrong)
- Followers: A large following means nothing if they're not converting
- Likes: Engagement without conversion is meaningless
- Comments: Activity doesn't equal action or revenue

### What Actually Matters for Business
- Click-through Rate (CTR)
- Conversion Rate
- Customer Acquisition Cost (CAC)
- Return on Ad Spend (ROAS)

## The Social Media ROI Framework

### 1. Set Clear Objectives Aligned with Business Goals
Every campaign should have specific, measurable goals connected to business outcomes.

### 2. Track the Customer Journey End-to-End
Use UTM parameters and analytics integration to track users from social click to conversion.

### 3. Calculate ROI Properly
(Revenue from Social - Social Spend) / Social Spend × 100 = ROI %

## The Bottom Line

Stop measuring likes. Start measuring revenue. That's how you build sustainable, profitable social media marketing.`,
    tags: ["Social Media", "ROI", "Analytics", "Marketing Metrics"],
    status: "published",
    createdAt: "2024-12-05T10:00:00Z",
    updatedAt: "2024-12-05T10:00:00Z"
  },
  {
    id: "4",
    slug: "personal-branding",
    title: "Personal Branding in 2025: Turn Your Expertise Into Your Greatest Asset",
    author: "Sangavi Sankaran",
    authorRole: "Brand Strategist",
    date: "November 28, 2024",
    readTime: 11,
    category: "Branding",
    excerpt: "Your personal brand is your professional currency. Build it strategically and leverage for career growth, business opportunities, and massive influence.",
    image: "/blog/personal-branding.jpg",
    content: `Your personal brand is the unique combination of skills, values, and experiences that make you who you are professionally.

## Why Personal Branding Matters More Than Ever

The job market has fundamentally changed. Companies no longer expect loyalty, and job security is history.

Consider these facts:
- 75% of employers research candidates online before hiring
- Professionals with strong personal brands earn 15-25% more
- LinkedIn profiles with strong branding get 3x more profile views

## The Five Pillars of Personal Branding

### 1. Clarity of Purpose
Who are you? What do you stand for? What's your unique value proposition?

### 2. Consistency Across Channels
Your message, visual identity, and values should be consistent everywhere.

### 3. Expertise Demonstration
You can't just claim expertise—you need to show it continuously.

### 4. Authenticity and Story
People connect with people, not personas.

### 5. Network Building
Your network is your net worth.

## Getting Started This Week

1. Write your positioning statement (50 words max)
2. Optimize your LinkedIn profile
3. Schedule your first LinkedIn post
4. Comment on 5 people's content in your industry`,
    tags: ["Personal Branding", "Career Growth", "Thought Leadership", "LinkedIn"],
    status: "published",
    createdAt: "2024-11-28T10:00:00Z",
    updatedAt: "2024-11-28T10:00:00Z"
  },
  {
    id: "5",
    slug: "content-strategy-10x",
    title: "Content Strategy That 10x Your Growth: From Ideas to Execution",
    author: "Gokulpradass Perumal",
    authorRole: "Content Strategist",
    date: "November 22, 2024",
    readTime: 13,
    category: "Content Marketing",
    excerpt: "A solid content strategy is the difference between random content and a growth engine. Learn the framework generating 10x growth.",
    image: "/blog/content-strategy-10x.jpg",
    content: `Most brands create content reactively. This approach generates minimal results.

## The Content Strategy Framework

### Phase 1: Audience Research
Before writing a single word, understand your audience deeply.

### Phase 2: Topic Cluster Strategy
Build a strategic hierarchy with pillar topics, cluster topics, and long-tail topics.

### Phase 3: Keyword Research
Identify topics your audience is searching for.

### Phase 4: Content Calendar
Plan 3-6 months in advance with balanced educational, industry, and promotional content.

### Phase 5: Content Production
Decide formats based on audience: blogs, guides, videos, podcasts.

### Phase 6: Distribution and Amplification
Creating content isn't enough. Distribute it through owned, earned, and paid media.

### Phase 7: Measurement and Optimization
Track metrics that matter: traffic, conversions, time on page, leads generated.

## Content Strategy ROI

Expect:
- 3-6 month delay before results
- 5-10x ROI within 12 months
- Compounding growth over time`,
    tags: ["Content Marketing", "Strategy", "SEO", "Growth Marketing"],
    status: "published",
    createdAt: "2024-11-22T10:00:00Z",
    updatedAt: "2024-11-22T10:00:00Z"
  },
  {
    id: "6",
    slug: "design-psychology",
    title: "Design Psychology: How Small Changes 3x Your Conversions",
    author: "Gowtham Karthikeyan",
    authorRole: "UX/UI Designer",
    date: "November 15, 2024",
    readTime: 10,
    category: "Design & UX",
    excerpt: "Design isn't just about aesthetics. Psychology-driven design directly impacts behavior and conversions.",
    image: "/blog/design-psychology.jpg",
    content: `Design isn't just pretty. Good design is psychology applied to interfaces.

## The Psychology of Color

Colors trigger emotional responses:
- **Red:** Creates urgency and excitement
- **Green:** Signals safety, trust, growth
- **Blue:** Trust, calm, professionalism
- **Yellow/Orange:** Optimism, energy, action

## Hierarchy and Attention

Guide attention with:
1. Size: Larger = more important
2. Color: Contrasting colors attract attention
3. Whitespace: Empty space directs focus
4. Position: Upper left to lower right

## The Power of Simplicity

**Hick's Law:** Decision time increases with number of choices.

## Social Proof and Trust

Powerful elements:
- User testimonials with reviews
- Customer logos
- Case study results
- User-generated content

## Real-World Impact

Companies applying design psychology see:
- 25-50% increase in conversion rate
- 3-5% improvement per optimization
- Significant reduction in bounce rate`,
    tags: ["Design", "UX", "Psychology", "Conversion Optimization"],
    status: "published",
    createdAt: "2024-11-15T10:00:00Z",
    updatedAt: "2024-11-15T10:00:00Z"
  }
]

// Blog Store Class
class BlogStore {
  private posts: BlogPost[] = []
  private storageKey = "tit_blog_posts"

  constructor() {
    this.loadFromStorage()
  }

  private loadFromStorage() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(this.storageKey)
      if (stored) {
        try {
          this.posts = JSON.parse(stored)
        } catch {
          this.posts = [...initialBlogPosts]
          this.saveToStorage()
        }
      } else {
        this.posts = [...initialBlogPosts]
        this.saveToStorage()
      }
    } else {
      this.posts = [...initialBlogPosts]
    }
  }

  private saveToStorage() {
    if (typeof window !== "undefined") {
      localStorage.setItem(this.storageKey, JSON.stringify(this.posts))
    }
  }

  // Get all posts
  getAll(): BlogPost[] {
    this.loadFromStorage()
    return [...this.posts]
  }

  // Get published posts only
  getPublished(): BlogPost[] {
    this.loadFromStorage()
    return this.posts.filter(post => post.status === "published")
  }

  // Get single post by slug
  getBySlug(slug: string): BlogPost | undefined {
    this.loadFromStorage()
    return this.posts.find(post => post.slug === slug)
  }

  // Get single post by ID
  getById(id: string): BlogPost | undefined {
    this.loadFromStorage()
    return this.posts.find(post => post.id === id)
  }

  // Create new post
  create(post: Omit<BlogPost, "id" | "createdAt" | "updatedAt">): BlogPost {
    this.loadFromStorage()
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    this.posts.unshift(newPost)
    this.saveToStorage()
    return newPost
  }

  // Update existing post
  update(id: string, updates: Partial<BlogPost>): BlogPost | undefined {
    this.loadFromStorage()
    const index = this.posts.findIndex(post => post.id === id)
    if (index === -1) return undefined

    this.posts[index] = {
      ...this.posts[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    this.saveToStorage()
    return this.posts[index]
  }

  // Delete post
  delete(id: string): boolean {
    this.loadFromStorage()
    const index = this.posts.findIndex(post => post.id === id)
    if (index === -1) return false

    this.posts.splice(index, 1)
    this.saveToStorage()
    return true
  }

  // Search posts
  search(query: string): BlogPost[] {
    this.loadFromStorage()
    const lowerQuery = query.toLowerCase()
    return this.posts.filter(post =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.excerpt.toLowerCase().includes(lowerQuery) ||
      post.content.toLowerCase().includes(lowerQuery) ||
      post.author.toLowerCase().includes(lowerQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
  }

  // Get posts by category
  getByCategory(category: string): BlogPost[] {
    this.loadFromStorage()
    return this.posts.filter(post => post.category === category)
  }

  // Get posts by tag
  getByTag(tag: string): BlogPost[] {
    this.loadFromStorage()
    return this.posts.filter(post => post.tags.includes(tag))
  }

  // Get all categories
  getCategories(): string[] {
    this.loadFromStorage()
    return Array.from(new Set(this.posts.map(post => post.category)))
  }

  // Get all tags
  getTags(): string[] {
    this.loadFromStorage()
    return Array.from(new Set(this.posts.flatMap(post => post.tags)))
  }

  // Reset to initial data
  reset(): void {
    this.posts = [...initialBlogPosts]
    this.saveToStorage()
  }
}

// Export singleton instance
export const blogStore = new BlogStore()

// Helper function to generate slug from title
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

// Helper function to calculate read time
export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

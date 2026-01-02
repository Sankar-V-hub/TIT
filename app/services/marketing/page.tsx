"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, CheckCircle2, Megaphone, TrendingUp, Users, Mail, ShoppingCart, Video, Newspaper, Share2 } from "lucide-react"

const services = [
  {
    title: "Social Media Marketing",
    description: "Maximize your social presence with captivating designs that spark engagement and drive results. We create compelling content strategies across all major platforms including Facebook, Instagram, LinkedIn, Twitter, and TikTok.",
    features: ["Content Creation & Scheduling", "Community Management", "Paid Social Campaigns", "Analytics & Reporting"],
    image: "/social-media-marketing.jpg",
    icon: Share2
  },
  {
    title: "Search Engine Optimization",
    description: "Boost your online visibility and outrank competitors with strategic SEO solutions. Our comprehensive approach includes technical SEO, on-page optimization, and high-quality link building to drive organic traffic.",
    features: ["Keyword Research & Strategy", "Technical SEO Audits", "Content Optimization", "Link Building"],
    image: "/corporate-website-design.jpg",
    icon: TrendingUp
  },
  {
    title: "Performance Marketing",
    description: "Supercharge your marketing efforts with performance-driven strategies that deliver measurable results. We optimize campaigns across Google Ads, Meta Ads, and other platforms for maximum ROI.",
    features: ["PPC Campaign Management", "Conversion Rate Optimization", "A/B Testing", "ROI Tracking"],
    image: "/ai-artificial-intelligence-technology-growth-digit.jpg",
    icon: TrendingUp
  },
  {
    title: "Influencer Marketing",
    description: "Amplify your brand's reach and influence with impactful influencer partnerships. We connect you with the right influencers who authentically represent your brand values and resonate with your target audience.",
    features: ["Influencer Discovery & Vetting", "Campaign Strategy", "Content Collaboration", "Performance Tracking"],
    image: "/modern-office-collaboration.png",
    icon: Users
  },
  {
    title: "Email Marketing",
    description: "Unlock the power of personalized communication with targeted email campaigns. From automation workflows to newsletter design, we create email strategies that engage subscribers and drive conversions.",
    features: ["Email Automation", "List Segmentation", "A/B Testing", "Deliverability Optimization"],
    image: "/brand-identity-design.jpg",
    icon: Mail
  },
  {
    title: "E-Commerce Marketing",
    description: "Scale your online store and drive sales with strategic e-commerce marketing solutions. We optimize product listings, implement remarketing campaigns, and create compelling promotions that convert browsers into buyers.",
    features: ["Product Feed Optimization", "Shopping Campaigns", "Remarketing Strategies", "Customer Retention"],
    image: "/ecommerce-website-homepage.jpg",
    icon: ShoppingCart
  },
  {
    title: "Video Marketing",
    description: "Capture attention and tell your brand's story through compelling video content. From concept to production, we create engaging videos for social media, YouTube, and advertising campaigns.",
    features: ["Video Production", "YouTube Strategy", "Short-Form Content", "Video Advertising"],
    image: "/mobile-app-ui-design.jpg",
    icon: Video
  },
  {
    title: "PR & Content Marketing",
    description: "Shape your brand's narrative and generate buzz with strategic PR and content marketing. We create valuable content that educates your audience while building credibility and thought leadership.",
    features: ["Press Release Distribution", "Blog Content Strategy", "Guest Posting", "Brand Storytelling"],
    image: "/modern-product-packaging.jpg",
    icon: Newspaper
  }
]

export default function MarketingServicesPage() {
  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link href="/services" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-2xl mb-6">
            <Megaphone className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Marketing <span className="text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-justify">
            Power your digital marketing and take your company forward. Transform your business with our comprehensive marketing solutions designed to boost engagement, drive traffic, and maximize your ROI.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <motion.div
                className={`relative h-[350px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{ perspective: "1000px" }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
              </motion.div>

              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <h2 className="text-3xl font-bold">{service.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg text-justify">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href={`/contact?service=marketing&detail=${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    Get Started <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center bg-primary rounded-3xl p-12 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Ignite Your Marketing?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how our marketing services can help you achieve your business goals and drive sustainable growth.
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-8" asChild>
            <Link href="/contact?service=marketing">
              Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

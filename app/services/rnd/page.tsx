"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, CheckCircle2, FlaskConical, Building2, Car, MapPin, BookOpen, Monitor, Tv, Newspaper, BarChart3 } from "lucide-react"

const services = [
  {
    title: "Building Advertising",
    description: "Building advertising has emerged as a powerful tool to capture the attention of your target audience. From large-scale building wraps to LED displays, we create impactful outdoor campaigns that maximize visibility and brand recall in high-traffic urban areas.",
    features: ["Building Wraps & Murals", "LED Display Solutions", "Window Graphics", "Rooftop Signage"],
    image: "/corporate-website-design.jpg",
    icon: Building2
  },
  {
    title: "Vehicle Advertising",
    description: "Vehicle advertising leverages the widespread presence of transportation modes to maximize brand visibility. We design eye-catching vehicle wraps, fleet graphics, and transit advertising that turns every journey into a marketing opportunity.",
    features: ["Fleet Branding", "Vehicle Wraps", "Transit Advertising", "Mobile Billboards"],
    image: "/modern-office-collaboration.png",
    icon: Car
  },
  {
    title: "Outdoor Advertising",
    description: "Outdoor advertising captivates audiences and drives brand visibility in high-traffic locations. From billboards to street furniture, we strategically place your message where it matters most to reach your target demographic effectively.",
    features: ["Billboard Campaigns", "Street Furniture Ads", "Digital Displays", "Point of Sale Displays"],
    image: "/ai-artificial-intelligence-technology-growth-digit.jpg",
    icon: MapPin
  },
  {
    title: "Magazine Advertising",
    description: "Magazine advertising continues to be a valuable marketing tool for premium brand positioning. We create compelling print advertisements that make a lasting impact on your target audience through thoughtful design and strategic placement.",
    features: ["Print Ad Design", "Media Planning", "Premium Placements", "Industry Publications"],
    image: "/brand-identity-design.jpg",
    icon: BookOpen
  },
  {
    title: "Digital Advertising",
    description: "Digital advertising has emerged as a game-changer in marketing strategies. We empower brands to harness the full potential of digital channels including display ads, programmatic buying, and targeted campaigns across websites and apps.",
    features: ["Display Advertising", "Programmatic Buying", "Retargeting Campaigns", "Native Advertising"],
    image: "/social-media-marketing.jpg",
    icon: Monitor
  },
  {
    title: "Television Advertising",
    description: "Television advertising captivates audiences with visual appeal and storytelling capabilities. We create compelling TV commercials and strategic media placements that reach millions of viewers and build strong brand awareness.",
    features: ["TV Commercial Production", "Media Buying", "Regional & National Spots", "Infomercials"],
    image: "/mobile-app-ui-design.jpg",
    icon: Tv
  },
  {
    title: "Newspaper Advertising",
    description: "Newspaper advertising remains a timeless and effective marketing strategy for local market penetration. We design impactful print ads and advertorials that reach engaged readers and drive action in your target communities.",
    features: ["Display Advertisements", "Classified Ads", "Advertorials", "Supplement Inserts"],
    image: "/ecommerce-website-homepage.jpg",
    icon: Newspaper
  },
  {
    title: "Market Research & Analytics",
    description: "Leverage data-driven insights to understand market trends, consumer behavior, and competitive landscape. Our research team provides comprehensive analysis and actionable recommendations for informed decision-making and strategic planning.",
    features: ["Consumer Insights", "Competitive Analysis", "Market Sizing", "Trend Forecasting"],
    image: "/modern-product-packaging.jpg",
    icon: BarChart3
  }
]

export default function RnDServicesPage() {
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
            <FlaskConical className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Research & <span className="text-primary">Development</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-justify">
            Empower your brand's success with strategic promotion and advertising solutions. We combine traditional advertising channels with innovative research methodologies to create campaigns that resonate with your audience and deliver measurable results.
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
                  <Link href={`/contact?service=rnd&detail=${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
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
          <h2 className="text-3xl font-bold mb-4">Ready to Amplify Your Brand?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how our advertising and research services can help you reach new audiences and make data-driven decisions.
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-8" asChild>
            <Link href="/contact?service=rnd">
              Plan Your Campaign <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

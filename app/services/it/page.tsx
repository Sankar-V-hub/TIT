"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, CheckCircle2, Monitor, Globe, Palette, Package, FileText, Presentation, Smartphone, ShoppingBag } from "lucide-react"

const services = [
  {
    title: "Website Design & Development",
    description: "Transform your online presence with stunning, responsive websites that captivate visitors and drive results. We build custom websites using modern technologies like Next.js, React, and Tailwind CSS for optimal performance and user experience.",
    features: ["Custom Web Development", "Responsive Design", "CMS Integration", "Performance Optimization"],
    image: "/corporate-website-design.jpg",
    icon: Globe
  },
  {
    title: "UI/UX Design",
    description: "Elevate user experiences with seamless UI/UX design that delights visitors and drives engagement. Our design process focuses on user research, wireframing, prototyping, and creating intuitive interfaces that convert.",
    features: ["User Research & Analysis", "Wireframing & Prototyping", "Visual Design Systems", "Usability Testing"],
    image: "/mobile-app-ui-design.jpg",
    icon: Palette
  },
  {
    title: "Brand Identity",
    description: "Craft a memorable brand identity that leaves a lasting impression. We develop comprehensive branding solutions including logos, color palettes, typography, and brand guidelines that capture your unique essence.",
    features: ["Logo Design", "Color & Typography", "Brand Guidelines", "Visual Identity System"],
    image: "/brand-identity-design.jpg",
    icon: Palette
  },
  {
    title: "Mobile App Development",
    description: "Build powerful mobile applications that engage users and drive business growth. We develop native and cross-platform apps using React Native and Flutter, delivering seamless experiences across iOS and Android.",
    features: ["iOS & Android Development", "Cross-Platform Solutions", "App Store Optimization", "Push Notifications"],
    image: "/mobile-app-ui-design.jpg",
    icon: Smartphone
  },
  {
    title: "E-Commerce Solutions",
    description: "Create robust e-commerce platforms that drive sales and deliver seamless shopping experiences. From Shopify to custom solutions, we build online stores optimized for conversions and customer retention.",
    features: ["Shopping Cart Integration", "Payment Gateway Setup", "Inventory Management", "Order Tracking Systems"],
    image: "/ecommerce-website-homepage.jpg",
    icon: ShoppingBag
  },
  {
    title: "Package Design",
    description: "Unleash your product's potential with eye-catching package design that stands out on shelves and captivates customers. We create packaging that tells your brand story and elevates your product presence.",
    features: ["Structural Design", "Label & Wrapper Design", "Sustainable Packaging", "3D Mockups"],
    image: "/modern-product-packaging.jpg",
    icon: Package
  },
  {
    title: "Stationery Design",
    description: "Elevate your professional image with premium stationery design that inspires creativity and enhances your brand presence. From business cards to letterheads, we create cohesive corporate materials.",
    features: ["Business Cards", "Letterheads & Envelopes", "Corporate Folders", "Branded Templates"],
    image: "/brand-identity-design.jpg",
    icon: FileText
  },
  {
    title: "Pitch Deck Design",
    description: "Impress investors and secure funding with compelling pitch deck design that tells your story effectively. We create visually stunning presentations that communicate your business potential with clarity and impact.",
    features: ["Story Structure", "Data Visualization", "Custom Illustrations", "Investor-Ready Format"],
    image: "/modern-office-collaboration.png",
    icon: Presentation
  }
]

export default function ITServicesPage() {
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
            <Monitor className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            IT Based <span className="text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-justify">
            Your brand is your story. We help you portray it brilliantly through cutting-edge technology solutions, stunning designs, and seamless digital experiences that set you apart from the competition.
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
                  <Link href={`/contact?service=it&detail=${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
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
          <h2 className="text-3xl font-bold mb-4">Ready to Build Something Amazing?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how our IT services can help you create digital experiences that captivate your audience and drive growth.
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-8" asChild>
            <Link href="/contact?service=it">
              Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

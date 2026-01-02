"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Megaphone, Monitor, FlaskConical, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface ServiceData {
  id: string
  title: string
  icon: React.ReactNode
  tagline: string
  description: string
  image: string
  href: string
  preview: string[]
  services: Array<{ title: string; description: string }>
}

const servicesData: Record<string, ServiceData> = {
  marketing: {
    id: "marketing",
    title: "Marketing Services",
    icon: <Megaphone className="w-12 h-12 text-primary" />,
    tagline: "Power your digital marketing and take your company forward",
    description:
      "Transform your business with our game-changing service that will revolutionize the way you work and boost your bottom line.",
    image: "/social-media-marketing.jpg",
    href: "/services/marketing",
    preview: [
      "Social Media Marketing",
      "SEO & Performance Marketing",
      "Influencer Marketing",
      "Email Marketing",
      "E-Commerce Marketing",
      "Video & Content Marketing",
    ],
    services: [
      {
        title: "Social Media Marketing",
        description:
          "Maximize your social presence with a captivating design that sparks engagement and drives results. Level up your social media marketing game.",
      },
      {
        title: "Search Engine Optimization",
        description:
          "Boost your online visibility and outrank competitors with strategic SEO solutions that drive organic traffic and propel your business to new heights.",
      },
      {
        title: "Performance Marketing",
        description:
          "Supercharge your marketing efforts with performance-driven strategies that deliver measurable results and maximize your return on investment.",
      },
      {
        title: "Influencer Marketing",
        description:
          "Amplify your brand's reach and influence with impactful influencer marketing campaigns that engage audiences and drive authentic connections.",
      },
      {
        title: "Email Marketing",
        description:
          "Unlock the power of personalized communication and drive conversions with targeted email marketing campaigns that engage and inspire action.",
      },
      {
        title: "E-Commerce Marketing",
        description:
          "Scale your online store and drive sales with strategic ecommerce marketing solutions that attract, convert, and retain customers for sustainable growth.",
      },
      {
        title: "Video Marketing",
        description:
          "Capture attention and tell your brand's story through compelling video marketing that resonates, engages, and drives meaningful results.",
      },
      {
        title: "PR Marketing",
        description:
          "Shape your brand's narrative and generate buzz with strategic PR marketing that builds credibility, enhances reputation, and fuels growth.",
      },
      {
        title: "Content Marketing",
        description:
          "Fuel your digital presence with captivating content marketing strategies that engage, educate, and convert your audience into loyal customers.",
      },
    ],
  },
  it: {
    id: "it",
    title: "IT Based Services",
    icon: <Monitor className="w-12 h-12 text-primary" />,
    tagline: "Your brand is your story. We will help you portray it brilliantly!",
    description:
      "Stand out from the crowd and make a lasting impression with our expert branding service that will elevate your brand to new heights.",
    image: "/corporate-website-design.jpg",
    href: "/services/it",
    preview: [
      "Web Development",
      "UI/UX Design",
      "Brand Identity",
      "Package Design",
      "Stationery Design",
      "Pitch Deck Design",
    ],
    services: [
      {
        title: "Brand Identity",
        description:
          "Crafting your brand identity, leaving a lasting impression that captivates. Unlock your business's true potential with a distinct, memorable brand presence.",
      },
      {
        title: "Package Design",
        description:
          "Unleash your product's potential with an eye-catching package design. Stand out, captivate customers, and elevate your brand presence.",
      },
      {
        title: "Stationery Design",
        description:
          "Elevate your workspace with premium stationery essentials that inspire creativity and enhance productivity. Discover the perfect tools for your professional success.",
      },
      {
        title: "Website Design & Development",
        description:
          "Transform your online presence with stunning website design that captivates visitors and drives results. Stand out, engage, and succeed in the digital realm.",
      },
      {
        title: "UI/UX Design",
        description:
          "Elevate user experiences with seamless UI/UX design that delights visitors and drives engagement. Unlock the full potential of your digital platform.",
      },
      {
        title: "Pitch Deck Design",
        description:
          "Impress investors and secure funding with compelling pitch deck design that tells your story and showcases your business's potential.",
      },
      {
        title: "Mobile App Development",
        description:
          "Build powerful mobile applications that engage users and drive business growth with cutting-edge technology and intuitive design.",
      },
      {
        title: "E-Commerce Solutions",
        description:
          "Create robust e-commerce platforms that drive sales and deliver seamless shopping experiences for your customers.",
      },
    ],
  },
  rnd: {
    id: "rnd",
    title: "Research & Development",
    icon: <FlaskConical className="w-12 h-12 text-primary" />,
    tagline: "Empower Your Brand's Success with Strategic Promotion",
    description:
      "Supercharge your marketing with our advertising service that ignites your audience and accelerates your ROI like never before.",
    image: "/ai-artificial-intelligence-technology-growth-digit.jpg",
    href: "/services/rnd",
    preview: [
      "Building Advertising",
      "Vehicle Advertising",
      "Outdoor Advertising",
      "Digital Advertising",
      "Television & Newspaper Advertising",
    ],
    services: [
      {
        title: "Building Advertising",
        description:
          "Building advertising has emerged as a powerful tool to capture the attention of your target audience and promote your brand, products, and services.",
      },
      {
        title: "Vehicle Advertising",
        description:
          "Vehicle advertising has emerged as a powerful marketing strategy, leveraging the widespread presence of popular transportation modes to maximize brand visibility.",
      },
      {
        title: "Outdoor Advertising",
        description:
          "Outdoor advertising has emerged as a compelling medium to captivate audiences and drive brand visibility in high-traffic locations.",
      },
      {
        title: "Magazine Advertising",
        description:
          "Magazine advertising continues to be a valuable marketing tool that can make a lasting impact on your target audience with premium placements.",
      },
      {
        title: "Digital Advertising",
        description:
          "Digital advertising has emerged as a game-changer in marketing strategies. We empower brands to harness the full potential of digital channels.",
      },
      {
        title: "Television Advertising",
        description:
          "Television advertising has long been a dominant force in the marketing world, captivating audiences with its visual appeal and storytelling capabilities.",
      },
      {
        title: "Newspaper Advertising",
        description:
          "Newspaper advertising remains a timeless and effective marketing strategy that can give your business a competitive edge in local markets.",
      },
      {
        title: "Market Research & Analytics",
        description:
          "Leverage data-driven insights to understand market trends, consumer behavior, and competitive landscape for informed decision-making.",
      },
    ],
  },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive solutions tailored to ignite your brand's potential.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {Object.values(servicesData).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{
                y: -10,
                scale: 1.02,
                rotateY: 3,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-border hover:border-primary transition-all group"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg">
                  {service.icon}
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
                <p className="text-sm text-primary font-medium mb-4">{service.tagline}</p>
                <p className="text-muted-foreground mb-6 leading-relaxed text-justify">{service.description}</p>
                <ul className="space-y-2 mb-8">
                  {service.preview.slice(0, 5).map((detail) => (
                    <li key={detail} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    className="w-full bg-primary text-white hover:bg-primary/90"
                    asChild
                  >
                    <Link href={service.href}>
                      View Services <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </motion.div>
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
          className="mt-20 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Not Sure Which Service You Need?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let's discuss your goals and find the perfect solution for your brand. Our team is ready to help you succeed.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8" asChild>
            <Link href="/contact">
              Get a Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

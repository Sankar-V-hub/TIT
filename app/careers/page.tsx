"use client"

import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Clock, Briefcase, Phone, Mail, Megaphone, Monitor, FlaskConical, Users, Zap, Heart, Coffee, Award, ArrowRight } from "lucide-react"
import { JobApplicationDialog } from "@/components/job-application-dialog"
import { useState } from "react"
import Link from "next/link"

// Service-based job categories
const serviceCategories = [
  {
    id: "all",
    label: "All Positions",
    icon: Users,
    color: "bg-primary"
  },
  {
    id: "marketing",
    label: "Marketing Services",
    icon: Megaphone,
    color: "bg-orange-500"
  },
  {
    id: "it",
    label: "IT Based Services",
    icon: Monitor,
    color: "bg-blue-500"
  },
  {
    id: "rnd",
    label: "Research & Development",
    icon: FlaskConical,
    color: "bg-purple-500"
  }
]

// Service-aligned job positions
const jobs = [
  // Marketing Services
  {
    title: "Social Media Marketing Executive",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "marketing",
    description: "Create and manage social media campaigns across platforms to maximize engagement and brand visibility.",
    skills: ["Social Media", "Content Creation", "Analytics", "Campaign Management"]
  },
  {
    title: "SEO & Performance Marketing Specialist",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "marketing",
    description: "Optimize websites for search engines and manage performance marketing campaigns for maximum ROI.",
    skills: ["SEO", "Google Ads", "Analytics", "A/B Testing"]
  },
  {
    title: "Content Marketing Strategist",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "marketing",
    description: "Develop and execute content strategies that drive engagement, leads, and brand authority.",
    skills: ["Content Strategy", "Copywriting", "SEO", "Brand Voice"]
  },
  {
    title: "Email Marketing Specialist",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "marketing",
    description: "Design and execute email campaigns that nurture leads and drive conversions.",
    skills: ["Email Automation", "Mailchimp", "Copywriting", "Analytics"]
  },
  {
    title: "Influencer Marketing Manager",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "marketing",
    description: "Build and manage influencer partnerships to amplify brand reach and authenticity.",
    skills: ["Influencer Relations", "Campaign Management", "Negotiation", "Social Media"]
  },

  // IT Based Services
  {
    title: "Full Stack Web Developer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "it",
    description: "Build modern, responsive web applications using Next.js, React, and Node.js.",
    skills: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "UI/UX Designer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "it",
    description: "Create intuitive and visually stunning user interfaces that delight users and drive conversions.",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Design Systems"]
  },
  {
    title: "Brand Identity Designer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "it",
    description: "Develop comprehensive brand identities including logos, color palettes, and brand guidelines.",
    skills: ["Adobe Creative Suite", "Logo Design", "Typography", "Brand Strategy"]
  },
  {
    title: "Mobile App Developer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "it",
    description: "Build cross-platform mobile applications using React Native or Flutter.",
    skills: ["React Native", "Flutter", "Mobile UI", "API Integration"]
  },
  {
    title: "E-Commerce Solutions Developer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "it",
    description: "Develop and maintain e-commerce platforms with seamless shopping experiences.",
    skills: ["Shopify", "WooCommerce", "Payment Integration", "Inventory Systems"]
  },

  // Research & Development
  {
    title: "Digital Advertising Specialist",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "rnd",
    description: "Plan and execute digital advertising campaigns across multiple platforms.",
    skills: ["Google Ads", "Meta Ads", "Programmatic", "Analytics"]
  },
  {
    title: "Market Research Analyst",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "rnd",
    description: "Conduct market research and competitive analysis to inform strategic decisions.",
    skills: ["Data Analysis", "Survey Design", "Competitive Intelligence", "Reporting"]
  },
  {
    title: "AI & ML Innovation Trainer",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "rnd",
    description: "Train teams on AI/ML tools and develop innovative solutions for marketing automation.",
    skills: ["Machine Learning", "AI Tools", "Training", "Innovation"]
  },
  {
    title: "Media Planning & Buying Executive",
    type: "Full time",
    location: "Dharmapuri, Odasalpatti X Road",
    department: "rnd",
    description: "Plan and execute media buying strategies across TV, print, outdoor, and digital channels.",
    skills: ["Media Planning", "Negotiation", "Budget Management", "Analytics"]
  }
]

// Benefits
const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive health coverage for you and family" },
  { icon: Coffee, title: "Flexible Hours", description: "Work-life balance with flexible schedules" },
  { icon: Zap, title: "Growth Opportunities", description: "Continuous learning and career advancement" },
  { icon: Award, title: "Performance Bonus", description: "Quarterly bonuses based on performance" }
]

export default function CareersPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredJobs = activeFilter === "all"
    ? jobs
    : jobs.filter(job => job.department === activeFilter)

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Join Our Team</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Career</span> With Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-justify">
            We're more than just a workplace. Join a team of passionate innovators transforming brands through marketing, technology, and creative solutions. Find your dream role and start your journey with TIT.
          </p>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="tel:7904730223"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call: 7904730223
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
            >
              <Mail className="w-5 h-5" />
              Contact Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-white rounded-2xl p-6 border border-border/50 shadow-lg text-center"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">{benefit.title}</h3>
              <p className="text-xs text-muted-foreground">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Service Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {serviceCategories.map((category, index) => {
            const Icon = category.icon
            const isActive = activeFilter === category.id
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all ${
                  isActive
                    ? `${category.color} text-white shadow-lg`
                    : "bg-white text-foreground border border-border hover:border-primary/50"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-muted-foreground mb-8"
        >
          {filteredJobs.length} position{filteredJobs.length !== 1 ? "s" : ""} available
        </motion.p>

        {/* Job Listings */}
        <div className="grid gap-6 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.title}
                layout
                initial={{ opacity: 0, x: -30, rotateY: -5 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{
                  x: 8,
                  rotateY: 2,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className="bg-white p-6 md:p-8 rounded-2xl border border-border hover:border-primary/50 transition-all"
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      {serviceCategories.find(c => c.id === job.department) && (
                        <span className={`p-2 rounded-lg ${serviceCategories.find(c => c.id === job.department)?.color}/10`}>
                          {(() => {
                            const Icon = serviceCategories.find(c => c.id === job.department)?.icon || Briefcase
                            return <Icon className={`w-5 h-5 ${job.department === 'marketing' ? 'text-orange-500' : job.department === 'it' ? 'text-blue-500' : 'text-purple-500'}`} />
                          })()}
                        </span>
                      )}
                      <h3 className="text-xl font-bold">{job.title}</h3>
                    </div>

                    <p className="text-muted-foreground mb-4 text-justify">{job.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {serviceCategories.find(c => c.id === job.department)?.label}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs rounded-full bg-secondary/50 text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 lg:items-end">
                    <JobApplicationDialog jobTitle={job.title}>
                      <Button className="bg-primary hover:bg-primary/90 text-white px-6">
                        Apply Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </JobApplicationDialog>
                    <a
                      href="tel:7904730223"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      Call: 7904730223
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Contact CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't See Your Perfect Role?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and let's explore opportunities together.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:7904730223"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-bold hover:bg-white/90 transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call Us: 7904730223
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-primary transition-all"
            >
              <Mail className="w-5 h-5" />
              Send Your Resume
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

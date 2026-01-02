"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Zap, Megaphone, Monitor, FlaskConical, Layers, Sparkles } from "lucide-react"
import projects from "@/lib/projects"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, rotateX: 15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
  },
}

// Domain categories matching services
const domains = [
  { id: "all", label: "All Projects", icon: Layers, color: "bg-primary" },
  { id: "marketing", label: "Marketing", icon: Megaphone, color: "bg-orange-500" },
  { id: "it", label: "IT & Development", icon: Monitor, color: "bg-blue-500" },
  { id: "design", label: "Design & Branding", icon: Sparkles, color: "bg-purple-500" },
  { id: "rnd", label: "Research & Advertising", icon: FlaskConical, color: "bg-green-500" },
]

// Map projects to domains
const projectDomainMap: Record<string, string> = {
  "Web Development": "it",
  "UI/UX Design": "it",
  "Branding": "design",
  "Design": "design",
  "Marketing": "marketing",
}

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(project => projectDomainMap[project.category] === activeFilter)

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background" style={{ perspective: "2000px" }}>
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero Section with Premium Images */}
        <div className="mb-20">
          {/* Featured Images Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mb-12"
            style={{ perspective: "2000px" }}
          >
            <div className="grid grid-cols-12 gap-4 h-[400px] md:h-[500px]">
              {/* Main Large Image */}
              <motion.div
                className="col-span-12 md:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl"
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                whileHover={{
                  scale: 1.02,
                  rotateY: 3,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.2)"
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Image
                  src="/work/ecommerce-ai-platform.jpg"
                  alt="Featured Project - E-Commerce Platform"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <Badge className="bg-primary text-white mb-3">Featured</Badge>
                  <h3 className="text-white text-2xl font-bold">AI-Powered E-Commerce</h3>
                  <p className="text-white/80 text-sm mt-1">Web Development</p>
                </div>
              </motion.div>

              {/* Right Side Stacked Images */}
              <div className="col-span-12 md:col-span-5 grid grid-rows-2 gap-4">
                <motion.div
                  className="relative rounded-2xl overflow-hidden shadow-xl"
                  initial={{ opacity: 0, x: 50, rotateY: 10 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  whileHover={{
                    scale: 1.03,
                    rotateY: -3,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Image
                    src="/work/brand-identity-system.jpg"
                    alt="Brand Identity Project"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold">Brand Identity</p>
                    <p className="text-white/70 text-xs">Design & Branding</p>
                  </div>
                </motion.div>

                <motion.div
                  className="relative rounded-2xl overflow-hidden shadow-xl"
                  initial={{ opacity: 0, x: 50, rotateY: 10 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  whileHover={{
                    scale: 1.03,
                    rotateY: -3,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <Image
                    src="/work/social-media-viral-campaign.jpg"
                    alt="Marketing Campaign"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold">Social Media Campaign</p>
                    <p className="text-white/70 text-xs">Marketing</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <motion.div
              className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl -z-10"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: -30, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Our Portfolio</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Transforming Ideas Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                Digital Excellence
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-justify"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Explore our collection of award-winning projects that showcase innovation, creativity, and measurable business impact. Each project represents our commitment to excellence and client success.
            </motion.p>

            {/* Stats with 3D Cards */}
            <motion.div
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {[
                { value: `${projects.length}+`, label: "Projects Delivered", icon: "🚀" },
                { value: "50+", label: "Satisfied Clients", icon: "😊" },
                { value: "98%", label: "Success Rate", icon: "✨" },
                { value: "$10M+", label: "Revenue Generated", icon: "💰" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, rotateY: -15 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                  whileHover={{
                    scale: 1.08,
                    rotateY: 8,
                    rotateX: -5,
                    boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
                  }}
                  className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-lg relative overflow-hidden group"
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px"
                  }}
                >
                  <div className="absolute top-2 right-2 text-2xl opacity-20 group-hover:opacity-40 transition-opacity">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-primary" style={{ transform: "translateZ(20px)" }}>
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1" style={{ transform: "translateZ(10px)" }}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Domain Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {domains.map((domain, index) => {
            const Icon = domain.icon
            const isActive = activeFilter === domain.id
            return (
              <motion.button
                key={domain.id}
                onClick={() => setActiveFilter(domain.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/80 text-muted-foreground border border-border/50 hover:border-primary/50 hover:text-primary"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{domain.label}</span>
                {isActive && (
                  <span className="ml-1 px-2 py-0.5 text-xs bg-white/20 rounded-full">
                    {filteredProjects.length}
                  </span>
                )}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Projects Grid with 3D Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ perspective: "1500px" }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                variants={itemVariants}
                initial={{ opacity: 0, y: 30, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateX: -15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{
                  y: -15,
                  rotateY: 5,
                  rotateX: -5,
                  scale: 1.02,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.15)"
                }}
                className="group"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                <Link href={`/work/${project.slug}`}>
                  <div className="relative overflow-hidden rounded-3xl bg-white border border-border/50 hover:border-primary/30 transition-all duration-500 h-full">
                    {/* Image Container with 3D Effect */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.div
                        className="absolute inset-0"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                      {/* Category Badge with 3D */}
                      <motion.div
                        className="absolute top-4 left-4"
                        style={{ transform: "translateZ(30px)" }}
                      >
                        <Badge
                          variant="secondary"
                          className="bg-white/95 text-primary hover:bg-white backdrop-blur-sm shadow-lg"
                        >
                          {project.category}
                        </Badge>
                      </motion.div>

                      {/* Domain Icon */}
                      <div className="absolute top-4 right-4">
                        <motion.div
                          className={`w-10 h-10 rounded-full ${
                            domains.find(d => d.id === projectDomainMap[project.category])?.color || "bg-primary"
                          } text-white flex items-center justify-center shadow-lg`}
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          style={{ transform: "translateZ(25px)" }}
                        >
                          {(() => {
                            const DomainIcon = domains.find(d => d.id === projectDomainMap[project.category])?.icon || Layers
                            return <DomainIcon className="w-5 h-5" />
                          })()}
                        </motion.div>
                      </div>

                      {/* Floating Arrow */}
                      <motion.div
                        className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 shadow-lg"
                        initial={{ scale: 0, rotate: -45 }}
                        whileHover={{ scale: 1.1 }}
                        animate={{ scale: 1, rotate: 0 }}
                        style={{ transform: "translateZ(40px)" }}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6" style={{ transform: "translateZ(10px)" }}>
                      <p className="text-xs text-primary font-semibold mb-2 uppercase tracking-wider">
                        {project.subcategory}
                      </p>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2 text-justify">
                        {project.description}
                      </p>

                      {/* Results Preview */}
                      <div className="grid grid-cols-2 gap-3 py-4 border-t border-border/50">
                        {project.results.slice(0, 2).map((result, idx) => (
                          <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="text-center p-2 rounded-lg bg-secondary/30"
                          >
                            <p className="text-primary font-bold text-lg">{result.value}</p>
                            <p className="text-xs text-muted-foreground">{result.label}</p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <motion.span
                            key={tech}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                          >
                            {tech}
                          </motion.span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-3 py-1 text-xs rounded-full bg-secondary/50 text-muted-foreground">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <p className="text-muted-foreground text-lg">No projects found in this category.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => setActiveFilter("all")}
            >
              View All Projects
            </Button>
          </motion.div>
        )}

        {/* CTA Section with 3D */}
        <motion.div
          className="mt-24 relative overflow-hidden"
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ perspective: "1000px" }}
        >
          <div className="py-16 px-8 rounded-3xl bg-gradient-to-r from-primary to-primary/80 text-white text-center relative z-10">
            {/* 3D Floating Elements */}
            <motion.div
              className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-2xl"
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"
              animate={{
                y: [0, 20, 0],
                x: [0, -15, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Ready to Build Something Great?
            </motion.h2>
            <motion.p
              className="text-lg opacity-90 mb-8 max-w-2xl mx-auto relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Let's discuss your project and how we can deliver exceptional results for your business.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full hover:shadow-2xl transition-all font-bold text-lg"
              >
                Start Your Project
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

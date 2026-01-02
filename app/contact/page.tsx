"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  CheckCircle2,
  Megaphone,
  Monitor,
  FlaskConical,
  Star,
  ArrowRight,
  Sparkles,
  HeadphonesIcon
} from "lucide-react"
import { submitContact } from "@/app/actions"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

// Service options for inquiry
const serviceOptions = [
  { id: "marketing", label: "Marketing Services", icon: Megaphone, color: "bg-orange-500" },
  { id: "it", label: "IT Based Services", icon: Monitor, color: "bg-blue-500" },
  { id: "rnd", label: "Research & Development", icon: FlaskConical, color: "bg-purple-500" },
  { id: "other", label: "General Inquiry", icon: MessageCircle, color: "bg-primary" }
]

// Quick stats
const stats = [
  { value: "24/7", label: "Support Available" },
  { value: "<2hrs", label: "Response Time" },
  { value: "500+", label: "Happy Clients" },
  { value: "98%", label: "Satisfaction Rate" }
]

// Testimonials
const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "TechStart Solutions",
    message: "TIT transformed our digital presence completely. Their team is responsive and delivers exceptional results.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    company: "Fashion Forward",
    message: "The marketing campaign exceeded our expectations. We saw 300% growth in just 3 months!",
    rating: 5
  },
  {
    name: "Arun Venkat",
    company: "EduLearn Platform",
    message: "Professional, creative, and results-driven. Highly recommend their IT services.",
    rating: 5
  }
]

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState<{ success?: string; error?: string } | null>(null)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    setFormStatus(null)

    const result = await submitContact(formData)

    if (result.error) {
      setFormStatus({ error: result.error })
    } else if (result.success) {
      setFormStatus({ success: result.success })
      const form = document.querySelector("form") as HTMLFormElement
      form?.reset()
      setSelectedService(null)
    }

    setIsSubmitting(false)
  }

  const handleWhatsAppRedirect = () => {
    const service = selectedService ? serviceOptions.find(s => s.id === selectedService)?.label : "General"
    const message = encodeURIComponent(`Hi TIT Team! I'm interested in ${service}. Please contact me.`)
    window.open(`https://wa.me/917904730223?text=${message}`, "_blank")
  }

  const handleEmailRedirect = () => {
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=techthulirinfo@gmail.com", "_blank")
  }

  return (
    <div className="min-h-screen py-20 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="container mx-auto px-4 md:px-6">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Let's Connect</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ perspective: "1000px" }}
          >
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">Talk</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            Ready to transform your brand? We're here to help you succeed. Get in touch and let's create something amazing together.
          </motion.p>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-white rounded-2xl p-4 border border-border/50 shadow-lg"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

          {/* Left Side - Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid grid-cols-1 gap-4">
              {/* Phone Card */}
              <motion.a
                href="tel:7904730223"
                whileHover={{ scale: 1.02, rotateY: 3, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-lg cursor-pointer group"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Call Us Directly</h3>
                  <p className="text-primary font-semibold text-xl">+91 7904730223</p>
                  <p className="text-xs text-muted-foreground">Available Mon-Sat, 9AM-6PM</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.a>

              {/* WhatsApp Card */}
              <motion.a
                href="https://wa.me/917904730223"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, rotateY: 3, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-lg cursor-pointer group"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="p-4 rounded-2xl bg-gradient-to-br from-green-400 to-green-500 text-white shadow-lg">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">WhatsApp Chat</h3>
                  <p className="text-muted-foreground">Quick responses, instant support</p>
                  <p className="text-xs text-green-600 font-medium">Usually replies in minutes</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.a>

              {/* Email Card */}
              <motion.button
                onClick={handleEmailRedirect}
                whileHover={{ scale: 1.02, rotateY: 3, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-lg cursor-pointer group text-left w-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Email Us</h3>
                  <p className="text-primary">techthulirinfo@gmail.com</p>
                  <p className="text-xs text-muted-foreground">We'll respond within 24 hours</p>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.button>

              {/* Location Card */}
              <motion.div
                whileHover={{ scale: 1.02, rotateY: 3 }}
                className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-border/50 shadow-lg"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="p-4 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">Visit Our Office</h3>
                  <p className="text-muted-foreground">Odasalpatti X Road, Dharmapuri</p>
                  <p className="text-xs text-muted-foreground">Tamil Nadu – 635303</p>
                </div>
              </motion.div>
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.01 }}
              className="relative h-[300px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <iframe
                src="https://www.google.com/maps?q=Odasalpatti+X+Road,+Dharmapuri,+Tamil+Nadu+635303&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TIT Office Location - Odasalpatti X Road, Dharmapuri"
                className="rounded-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ boxShadow: "0 30px 60px rgba(0,0,0,0.1)" }}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border/50"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Send className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Send us a Message</h2>
                  <p className="text-sm text-muted-foreground">We'll get back to you soon</p>
                </div>
              </div>

              {/* Service Selection */}
              <div className="mb-6">
                <label className="text-sm font-medium mb-3 block">What are you interested in?</label>
                <div className="grid grid-cols-2 gap-3">
                  {serviceOptions.map((service) => {
                    const Icon = service.icon
                    const isSelected = selectedService === service.id
                    return (
                      <motion.button
                        key={service.id}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedService(service.id)}
                        className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all text-left ${
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isSelected ? service.color : "bg-secondary"}`}>
                          <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-muted-foreground"}`} />
                        </div>
                        <span className={`text-sm font-medium ${isSelected ? "text-primary" : ""}`}>
                          {service.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  const formData = new FormData(e.currentTarget)
                  if (selectedService) {
                    formData.append("service", selectedService)
                  }
                  await handleSubmit(formData)
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      required
                      className="rounded-xl h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="rounded-xl h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium">
                    Company / Business Name
                  </label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your company name (optional)"
                    className="rounded-xl h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project, goals, or any questions you have..."
                    className="min-h-[120px] rounded-xl resize-none"
                    required
                  />
                </div>

                <AnimatePresence>
                  {formStatus?.error && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm text-red-500 bg-red-50 p-3 rounded-lg"
                    >
                      {formStatus.error}
                    </motion.p>
                  )}
                  {formStatus?.success && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {formStatus.success}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="w-full h-12 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                  </motion.div>
                </div>
              </form>

              {/* Trust Indicators */}
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Quick Response
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    100% Secure
                  </span>
                  <span className="flex items-center gap-1">
                    <HeadphonesIcon className="w-3 h-3" />
                    24/7 Support
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Don't just take our word for it. Here's what our happy clients have to say about working with us.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, rotateY: 3, boxShadow: "0 25px 50px rgba(0,0,0,0.1)" }}
                className="bg-white p-6 rounded-2xl border border-border/50 shadow-lg"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.message}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-primary">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-12 text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and see how we can help you achieve your goals. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="tel:7904730223"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-bold shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call: 7904730223
            </motion.a>
            <motion.a
              href="https://wa.me/917904730223"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-primary transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

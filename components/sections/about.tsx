"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Award, Users, Globe } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Quality Assurance",
    description: "ISO-certified processes ensuring highest quality standards in every project",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "500+ skilled professionals with decades of combined experience",
  },
  {
    icon: Globe,
    title: "Pan-India Presence",
    description: "Operations across multiple states with local expertise",
  },
  {
    icon: CheckCircle2,
    title: "Timely Delivery",
    description: "98% on-time project completion rate across all contracts",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rkcpl-gold/10 border border-rkcpl-gold/20 text-rkcpl-gold text-sm font-medium mb-6">
            About Us
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            Building <span className="text-gradient">Excellence</span> Since 2020
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            RKCPL is a leading infrastructure development company specializing in
            road construction, highway maintenance, and civil engineering projects
            across India's most challenging terrains.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group hover:border-rkcpl-gold/50 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rkcpl-gold/20 to-rkcpl-gold/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7 text-rkcpl-gold" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-rkcpl-gold/10 to-transparent border border-rkcpl-gold/20">
            <div className="text-4xl font-bold text-rkcpl-gold mb-2">CIN: U45309JK2020PTC011614</div>
            <p className="text-sm text-muted-foreground">Corporate Identification Number</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-rkcpl-gold/10 to-transparent border border-rkcpl-gold/20">
            <div className="text-4xl font-bold text-rkcpl-gold mb-2">GSTIN: 01AAKCR3557N1Z2</div>
            <p className="text-sm text-muted-foreground">GST Registration</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-rkcpl-gold/10 to-transparent border border-rkcpl-gold/20">
            <div className="text-4xl font-bold text-rkcpl-gold mb-2">NHAI Partner</div>
            <p className="text-sm text-muted-foreground">Trusted by National Highways Authority</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

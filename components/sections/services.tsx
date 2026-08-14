"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Road,
  Building2,
  HardHat,
  Truck,
  ShieldCheck,
  Wrench,
  BarChart3,
  Globe,
} from "lucide-react"

const services = [
  {
    icon: Road,
    title: "Highway Construction",
    description:
      "Four-laning, six-laning, and upgradation of national and state highways with precision engineering.",
    tags: ["NH-44", "EPC Mode", "Four-Laning"],
  },
  {
    icon: Building2,
    title: "Bridge & Structure Works",
    description:
      "Design and construction of bridges, flyovers, and critical infrastructure components.",
    tags: ["Bridges", "Structures", "Design"],
  },
  {
    icon: HardHat,
    title: "Road Maintenance",
    description:
      "Comprehensive maintenance and rehabilitation of existing road networks.",
    tags: ["Maintenance", "Rehabilitation", "NHDP"],
  },
  {
    icon: Truck,
    title: "Earthwork & Excavation",
    description:
      "Large-scale earthmoving, excavation, and terrain preparation for infrastructure projects.",
    tags: ["Earthwork", "Excavation", "Terrain"],
  },
  {
    icon: ShieldCheck,
    title: "Toll Plaza Operations",
    description:
      "Installation, maintenance, and collection operations at NHAI toll plazas.",
    tags: ["NHAI", "Toll Collection", "Operations"],
  },
  {
    icon: Wrench,
    title: "Project Management",
    description:
      "End-to-end project management from planning to execution and handover.",
    tags: ["Planning", "Execution", "Delivery"],
  },
  {
    icon: BarChart3,
    title: "Quality Assurance",
    description:
      "Rigorous quality control and testing ensuring compliance with national standards.",
    tags: ["QA/QC", "Standards", "Compliance"],
  },
  {
    icon: Globe,
    title: "Remote Area Expertise",
    description:
      "Specialized capability to work in challenging terrains including Himalayan regions.",
    tags: ["Himalayan", "Remote", "Challenging"],
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-rkcpl-navy/5 to-background dark:via-rkcpl-navy/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rkcpl-gold/10 border border-rkcpl-gold/20 text-rkcpl-gold text-sm font-medium mb-6">
            What We Do
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive infrastructure solutions tailored to meet the demands of modern India.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group hover:border-rkcpl-gold/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rkcpl-gold/20 to-rkcpl-gold/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6 text-rkcpl-gold" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-rkcpl-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

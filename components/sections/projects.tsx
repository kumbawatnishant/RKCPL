"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Building2 } from "lucide-react"

const projects = [
  {
    title: "Ramban to Banihal Section, NH-44",
    location: "Jammu and Kashmir",
    employer: "National Highways Authority of India (NHAI)",
    scope: "Construction of Balance Work and Value Addition Works for Four-Laning. Upgrading and enhancing existing road infrastructure along the strategically important NH-44 highway.",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=800&q=80",
    tags: ["Four-Laning", "Highway", "NH-44"],
  },
  {
    title: "Four Laning of Ramban to Banihal Section",
    location: "NH-44, Jammu & Kashmir",
    employer: "National Highways Authority of India (NHAI)",
    scope: "Construction of Road Works, Highways & other Structure Works from Km 151.00 to Km 187.00 on EPC mode under NHDP Phase-II.",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
    tags: ["EPC Mode", "Road Works", "Structures"],
  },
  {
    title: "Culverts, MJB 3, RRM Walls & Earthwork",
    location: "Ramban to Banihal, NH-44",
    employer: "National Highways Authority of India (NHAI)",
    scope: "Providing manpower support for construction work of Culverts, MJB 3, RRM walls & Earthwork Excavation for balance works of four laning.",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1590644365607-1c5a0e1a2b6c?w=800&q=80",
    tags: ["Culverts", "Earthwork", "RRM Walls"],
  },
  {
    title: "Joshimath - Malari Road (NH-107B)",
    location: "Uttarakhand",
    employer: "M/s GECPL-CPPPL (JV)",
    scope: "Rehabilitation & Upgradation of Existing Road between KM 29.725 to KM 60.55 to Double Lane Specification on EPC Mode.",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    tags: ["Rehabilitation", "Double Lane", "EPC"],
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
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
            Portfolio
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Delivering excellence across some of India's most challenging terrains.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="overflow-hidden group hover:border-rkcpl-gold/50 transition-all duration-500 hover:shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge variant={project.status === "Completed" ? "success" : "blue"}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-rkcpl-gold transition-colors">
                    {project.title}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-rkcpl-gold" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="w-4 h-4 text-rkcpl-gold" />
                      {project.employer}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.scope}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

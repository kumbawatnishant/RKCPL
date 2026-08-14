"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Award } from "lucide-react"

const achievements = [
  "Construction of the Channi Jammu Complex",
  "Shastri Nagar Jammu Complex",
  "Construction of Royal Park Jammu",
  "Construction of Revanta Jammu",
  "JK Tubes (Pipe manufacturer in J&K)",
]

export function Leadership() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="leadership" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-rkcpl-gold/20 to-rkcpl-gold-light/20 rounded-3xl blur-2xl" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                  alt="Sh. Rakesh Kumar Choudhary"
                  className="w-full h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white">Sh. Rakesh Kumar Choudhary</h3>
                    <p className="text-rkcpl-gold font-medium">Founder & Director</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rkcpl-gold/10 border border-rkcpl-gold/20 text-rkcpl-gold text-sm font-medium mb-6">
              Leadership
            </div>

            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 leading-tight">
              Visionary <span className="text-gradient">Leadership</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With extensive experience in the construction industry and a proven ability to lead
              successful infrastructure projects, Sh. Rakesh Kumar Choudhary brings deep understanding
              of the Jammu and Kashmir region and its development needs.
            </p>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Award className="w-5 h-5 text-rkcpl-gold" />
                Notable Achievements
              </h3>
              <div className="grid gap-3">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-rkcpl-gold/30 transition-colors"
                  >
                    <Building2 className="w-5 h-5 text-rkcpl-gold shrink-0" />
                    <span className="text-sm font-medium">{achievement}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-rkcpl-gold/10 to-rkcpl-gold/5 border border-rkcpl-gold/20">
              <p className="text-sm italic text-muted-foreground leading-relaxed">
                "Committed to building high-quality infrastructure that contributes to the economic
                and social well-being of India."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

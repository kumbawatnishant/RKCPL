"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react"

const completedPlazas = [
  "Naini Toll Plaza",
  "Harro & Mungari Toll Plaza",
  "Beer Mandi Toll Plaza",
  "Tendua Toll Plaza",
]

const ongoingPlazas = [
  "Govindpur Toll Plaza",
  "Nijjarpura Toll Plaza",
  "Mandana Toll Plaza",
]

export function TollOperations() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="toll" className="py-24 relative">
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
            NHAI Operations
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6">
            Toll Collection <span className="text-gradient">Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Extensive experience in installation, maintenance, and collection of user fees
            at National Highways Authority of India (NHAI) toll plazas across multiple states.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full border-emerald-500/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Completed Projects</h3>
                    <p className="text-sm text-muted-foreground">Successfully delivered</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {completedPlazas.map((plaza) => (
                    <div key={plaza} className="flex items-center gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <span className="text-sm font-medium">{plaza}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="h-full border-blue-500/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Ongoing Operations</h3>
                    <p className="text-sm text-muted-foreground">Currently managing</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {ongoingPlazas.map((plaza) => (
                    <div key={plaza} className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                      <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0" />
                      <span className="text-sm font-medium">{plaza}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border">
            <ShieldCheck className="w-5 h-5 text-rkcpl-gold" />
            <span className="text-sm font-medium">Trusted Partner of National Highways Authority of India (NHAI)</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import Link from "next/link"
import { Building2, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Toll Operations", href: "#toll" },
  { name: "Leadership", href: "#leadership" },
  { name: "Contact", href: "#contact" },
]

const legal = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-rkcpl-navy text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=1920&q=80')] bg-cover bg-center opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rkcpl-gold to-rkcpl-gold-dark flex items-center justify-center">
                <Building2 className="w-7 h-7 text-rkcpl-navy" />
              </div>
              <div>
                <h3 className="text-xl font-bold">RKCPL</h3>
                <p className="text-xs text-gray-400 tracking-wider">Rakesh Kumar Choudhary Pvt. Ltd.</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md mb-6">
              Building India's future through world-class road construction, highway maintenance,
              and infrastructure development across the Himalayan region.
            </p>
            <div className="flex gap-4 text-sm text-gray-400">
              <span>CIN: U45309JK2020PTC011614</span>
              <span>•</span>
              <span>GSTIN: 01AAKCR3557N1Z2</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-rkcpl-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-rkcpl-gold">Legal</h4>
            <ul className="space-y-3 mb-8">
              {legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="border-white/20 text-white hover:bg-white/10"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>

        <Separator className="bg-white/10" />

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Rakesh Kumar Choudhary Private Limited. All rights reserved.</p>
          <p>Designed & Built for Excellence</p>
        </div>
      </div>
    </footer>
  )
}

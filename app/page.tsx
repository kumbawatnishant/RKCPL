import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Services } from "@/components/sections/services"
import { Projects } from "@/components/sections/projects"
import { TollOperations } from "@/components/sections/toll-operations"
import { Leadership } from "@/components/sections/leadership"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <TollOperations />
      <Leadership />
      <Contact />
    </>
  )
}

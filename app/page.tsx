import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Creative } from "@/components/creative"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { LeftSidebar, RightSidebar } from "@/components/side-elements"

export default function Page() {
  return (
    <>
      <Navbar />
      <LeftSidebar />
      <RightSidebar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Creative />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

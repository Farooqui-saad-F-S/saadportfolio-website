import About from "@/components/About"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import Projects from "@/components/Projects"
import ScrollProgress from "@/components/ScrollProgress"
import Skills from "@/components/Skills"

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-300">
      <a
        href="#about"
        className="sr-only z-[60] rounded-md bg-sky-500 px-4 py-2 font-semibold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

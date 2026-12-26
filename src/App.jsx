import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import NetworkCanvas from './components/NetworkCanvas'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050b18] text-slate-100">
        {/* First-visit intro curtain */}
        <Preloader />
        {/* Top scroll progress indicator */}
        <ScrollProgress />

        {/* Seamless full-site background (no section color cuts) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(14,165,233,0.14),transparent_70%),radial-gradient(circle_at_85%_22%,rgba(99,102,241,0.08),transparent_45%),radial-gradient(circle_at_15%_75%,rgba(20,184,166,0.06),transparent_45%)]"
        />
        <NetworkCanvas />

        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}

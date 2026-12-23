import { MotionConfig, motion } from 'framer-motion'
import { About } from './components/About'
import { BackgroundVideo } from './components/BackgroundVideo'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hackathons } from './components/Hackathons'
import { Hero } from './components/Hero'
import { Learning } from './components/Learning'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeViewer } from './components/ResumeViewer'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { DanceProvider } from './lib/dance'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DanceProvider>
        <a href="#about" className="sr-only z-[80] rounded-full bg-blood px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <BackgroundVideo />
        <ScrollProgress />
        <Navbar />
        {/* page entrance: a red curtain wipes away */}
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] origin-top bg-blood"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Hackathons />
          <Learning />
          <Contact />
        </main>
        <Footer />
        <ResumeViewer />
      </DanceProvider>
    </MotionConfig>
  )
}

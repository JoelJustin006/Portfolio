import { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  const { reduced, isMobile } = useReducedMotion()
  const [introComplete, setIntroComplete] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  // Lock scroll only while the desktop cinematic intro is actually running
  const scrollLocked = !reduced && !isMobile && !introComplete

  useLenis(scrollLocked)

  return (
    <main className="relative bg-black text-white antialiased">
      <Navbar reduced={reduced} />
      <Hero onIntroComplete={handleIntroComplete} />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  )
}
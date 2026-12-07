import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import HowItWorks from './components/HowItWorks'
import SampleCollection from './components/SampleCollection'
import TestTypes from './components/TestTypes'
import Results from './components/Results'
import CallToAction from './components/CallToAction'
import Ordering from './components/Ordering'
import Contact from './components/Contact'

export default function App() {
  const [active, setActive] = useState('ancestry')

  const openSector = (key) => {
    setActive(key)
    document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <SampleCollection />
        <TestTypes onSelect={openSector} />
        <Results active={active} setActive={setActive} />
        <CallToAction />
        <Ordering />
        <Contact />
      </main>
    </MotionConfig>
  )
}

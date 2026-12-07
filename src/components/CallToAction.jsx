import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import rack from '../assets/rack.jpg'
import Logo from './Logo'
import { Reveal } from './Motion'

export default function CallToAction() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-brand-900 py-32 text-white sm:py-40">
      <motion.img src={rack} alt="" style={{ scale }} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950/90 via-brand-900/50 to-brand-900/70" />
      <div className="container-site text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Ready to discover what your <Logo className="align-baseline" /> <span className="font-extrabold">DNA</span> test can tell you?
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <a href="#order" className="btn-primary mt-10 !px-8 !py-4 text-base">See how to order</a>
        </Reveal>
      </div>
    </section>
  )
}

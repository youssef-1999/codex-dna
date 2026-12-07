import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import molecule from '../assets/molecule.jpg'
import kit from '../assets/kit.jpg'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const kitY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-brand-900 text-white">
      <motion.img
        src={molecule}
        alt=""
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 h-[120%] w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/90 via-brand-900/60 to-brand-900/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#f7f9f4] to-transparent" />

      <div className="container-site grid items-center gap-12 pb-24 pt-28 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ opacity: textOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-brand-200"
          >
            De-code your DNA · Explore your future
          </motion.p>
          <h1 className="text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {['What is', 'DNA testing?'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {i === 1 ? (
                    <>
                      <strong className="font-extrabold">DNA</strong> testing?
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-6 max-w-md text-lg text-white/80"
          >
            Unlock the blueprint of your health — six genetic test sectors in one simple at-home kit.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#tests" className="btn-primary">Explore the 6 tests</a>
            <a href="#how" className="btn-ghost">How it works</a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: kitY }}
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-brand-400/20 blur-3xl" />
          <motion.img
            src={kit}
            alt="CODEX DNA test kit — 6 sectors"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full rounded-[2rem] shadow-2xl ring-1 ring-white/10"
          />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-ink/50 sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="20" height="32" rx="10" />
          <line x1="11" y1="8" x2="11" y2="14" strokeLinecap="round" />
        </svg>
      </motion.a>
    </section>
  )
}

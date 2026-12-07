import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import petri from '../assets/petri.jpg'
import { about } from '../data/content'
import { Reveal, slideLeft, slideRight } from './Motion'

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1])

  return (
    <section id="about" ref={ref} className="py-24 sm:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal variants={slideLeft}>
          <span className="eyebrow">About DNA testing</span>
          <h2 className="h-section mt-4">
            The instructions that make you <span className="text-brand-500">who you are.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">{about}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {['Eye color', 'Hair type', 'Disease risk', 'Drug response', 'Ancestry'].map((t) => (
              <span key={t} className="rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm text-brand-700">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal variants={slideRight} className="overflow-hidden rounded-[2rem] shadow-xl">
          <motion.img
            src={petri}
            alt="Scientist holding a petri dish"
            style={{ scale: imgScale }}
            className="aspect-[4/3] w-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  )
}

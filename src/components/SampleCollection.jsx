import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import tubes from '../assets/tubes.jpg'
import { sampleCollection } from '../data/content'
import { Stagger, StaggerItem } from './Motion'
import SectionHeading from './SectionHeading'

const icons = [
  <path key="a" d="M3 9l9-6 9 6v11a1 1 0 01-1 1H4a1 1 0 01-1-1V9z M9 21V12h6v9" />,
  <path key="b" d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4" />,
  <path key="c" d="M12 7v5l3 2 M12 21a9 9 0 100-18 9 9 0 000 18z" />,
  <path key="d" d="M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6" />,
]

export default function SampleCollection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-brand-800 py-24 text-white sm:py-32">
      <motion.img src={tubes} alt="" style={{ y }} className="absolute inset-0 -z-10 h-[120%] w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-900/80 via-brand-800/70 to-brand-900/90" />

      <div className="container-site">
        <SectionHeading
          light
          eyebrow="Sample collection"
          title="Simple at home. Analyzed in the UK."
          text="Everything you need to provide your sample comfortably — and receive clear results."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {sampleCollection.map((c, i) => (
            <StaggerItem
              key={c.title}
              className="group rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <svg className="h-9 w-9 text-brand-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {icons[i]}
              </svg>
              <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-white/75">{c.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

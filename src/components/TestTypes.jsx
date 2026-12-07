import { motion } from 'framer-motion'
import { sectors } from '../data/content'
import { fadeUp, Stagger, StaggerItem } from './Motion'
import SectionHeading from './SectionHeading'

export default function TestTypes({ onSelect }) {
  return (
    <section id="tests" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="One kit · Six sectors"
          title="6 types of CODEX tests"
          text="Every CODEX kit covers six areas of your genetic profile. Tap any test to see exactly what it analyzes."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {sectors.map((s) => (
            <StaggerItem key={s.key} variants={fadeUp}>
              <motion.button
                onClick={() => onSelect(s.key)}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-8 text-left shadow-sm transition-shadow hover:shadow-xl"
              >
                <span className="absolute -right-3 -top-6 text-[8rem] font-extrabold leading-none text-brand-50 transition-colors group-hover:text-brand-100">
                  {Number(s.no)}
                </span>
                <span className="relative text-sm font-bold text-brand-500">{s.no}</span>
                <h3 className="relative mt-3 text-xl font-bold leading-snug">
                  {s.title}
                  {s.subtitle && <span className="block text-base font-medium text-ink/55">({s.subtitle})</span>}
                </h3>
                <p className="relative mt-3 flex-1 text-ink/60">{s.short}</p>
                <div className="relative mt-6 flex items-center justify-between border-t border-black/5 pt-5">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink/80">
                    <span className="h-2.5 w-2.5 bg-brand-500" />
                    {s.claim}
                  </span>
                  <span className="text-brand-600 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

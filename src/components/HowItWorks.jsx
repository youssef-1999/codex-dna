import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll } from 'framer-motion'
import { howSteps, stats } from '../data/content'
import SectionHeading from './SectionHeading'
import { Stagger, StaggerItem } from './Motion'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.8, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

export default function HowItWorks() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="how" className="bg-white py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="The science"
          title="How genetic testing works"
          text="From a simple cheek swab to a full genetic report — five precise steps."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div ref={listRef} className="relative">
            <div className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-brand-100" />
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-brand-500"
            />
            <Stagger className="space-y-10" gap={0.12}>
              {howSteps.map((s, i) => (
                <StaggerItem key={s.title} className="relative flex gap-6">
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white ring-8 ring-white">
                    {i + 1}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/65">{s.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Stagger className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1" gap={0.1}>
            {stats.map((s) => (
              <StaggerItem key={s.label} className="rounded-3xl border border-brand-100 bg-brand-50 p-7">
                <div className="text-4xl font-extrabold tracking-tight text-brand-600">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-ink/60">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

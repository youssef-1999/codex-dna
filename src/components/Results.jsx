import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import lab from '../assets/lab.jpg'
import { sectors } from '../data/content'
import { Reveal } from './Motion'
import SectionHeading from './SectionHeading'

const ease = [0.22, 1, 0.36, 1]

export default function Results({ active, setActive }) {
  const [query, setQuery] = useState('')
  const sector = sectors.find((s) => s.key === active) ?? sectors[0]

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sector.items.map((name, i) => ({ name, n: i + 1 })).filter((it) => !q || it.name.toLowerCase().includes(q))
  }, [sector, query])

  const choose = (key) => {
    setActive(key)
    setQuery('')
  }

  return (
    <section id="results" className="bg-white">
      {/* Banner */}
      <div className="relative isolate overflow-hidden bg-brand-700 py-24 text-white sm:py-28">
        <img src={lab} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/85 to-brand-700/40" />
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="Your report"
            title="Interpretation of the results"
            text="Browse every item analyzed in each sector. Search to quickly find a condition, medication or trait."
          />
        </div>
      </div>

      <div id="results-panel" className="container-site scroll-mt-16 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          {/* Tabs */}
          <Reveal className="min-w-0">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" role="tablist">
              {sectors.map((s) => {
                const on = s.key === sector.key
                return (
                  <button
                    key={s.key}
                    role="tab"
                    aria-selected={on}
                    onClick={() => choose(s.key)}
                    className={`relative shrink-0 rounded-2xl px-5 py-4 text-left transition-colors ${
                      on ? 'text-white' : 'text-ink/70 hover:bg-brand-50'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="tab-bg"
                        className="absolute inset-0 rounded-2xl bg-brand-600"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative flex items-center gap-3">
                      <span className={`text-xs font-bold ${on ? 'text-brand-200' : 'text-brand-500'}`}>{s.no}</span>
                      <span className="whitespace-nowrap text-sm font-semibold lg:whitespace-normal">{s.title}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Panel */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={sector.key}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="text-6xl font-extrabold leading-none text-brand-100">{sector.no}</span>
                    <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                      {sector.title}
                      {sector.subtitle && <span className="block text-lg font-medium text-ink/50">({sector.subtitle})</span>}
                    </h3>
                  </div>
                  <span className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
                    {sector.items.length} items listed
                  </span>
                </div>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/65">{sector.description}</p>

                {sector.items.length > 12 && (
                  <div className="relative mt-8 max-w-md">
                    <svg className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                    </svg>
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={`Search ${sector.items.length} items…`}
                      className="w-full rounded-full border border-black/10 bg-[#f7f9f4] py-3 pl-12 pr-4 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
                    />
                  </div>
                )}

                <motion.ul
                  className="scrollbar-thin mt-8 grid max-h-[560px] gap-x-6 gap-y-1 overflow-y-auto pr-2 sm:grid-cols-2 xl:grid-cols-3"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.012 } } }}
                >
                  {items.map((it) => (
                    <motion.li
                      key={it.name}
                      variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                      className="flex gap-3 border-b border-black/5 py-3 text-sm"
                    >
                      <span className="w-7 shrink-0 text-right font-semibold tabular-nums text-brand-500">{it.n}</span>
                      <span className="text-ink/80">{it.name}</span>
                    </motion.li>
                  ))}
                  {items.length === 0 && <li className="py-6 text-ink/50">No items match “{query}”.</li>}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

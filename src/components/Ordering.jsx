import { orderSteps } from '../data/content'
import { Stagger, StaggerItem } from './Motion'
import SectionHeading from './SectionHeading'

export default function Ordering() {
  return (
    <section id="order" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading center eyebrow="Get started" title="Ordering is easy" text="Five simple steps from choosing your test to understanding your results." />

        <Stagger className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-5" gap={0.1}>
          {orderSteps.map((s, i) => (
            <StaggerItem key={s.title} className="relative flex flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-lg font-extrabold text-brand-600">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink/65">{s.text}</p>
              {s.bullets && (
                <ul className="mt-3 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-ink/65">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

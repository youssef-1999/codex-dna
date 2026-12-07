import flask from '../assets/flask.jpg'
import { contact, nav } from '../data/content'
import Logo from './Logo'
import { Reveal, slideLeft, slideRight } from './Motion'

export default function Contact() {
  return (
    <>
      <section id="contact" className="pb-24 sm:pb-32">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-[2.5rem] bg-brand-600 text-white lg:grid-cols-2">
            <Reveal variants={slideLeft} className="flex flex-col justify-center p-10 sm:p-16">
              <span className="eyebrow !text-brand-200">Contact us</span>
              <h2 className="h-section mt-4">Let’s decode your DNA together.</h2>
              <p className="mt-5 text-lg text-white/75">
                Questions about the tests, your kit or your results? Visit our website to get in touch.
              </p>
              <a href={contact.url} target="_blank" rel="noreferrer" className="btn mt-10 w-fit bg-white text-brand-700 hover:bg-brand-50">
                {contact.website} ↗
              </a>
            </Reveal>
            <Reveal variants={slideRight} className="relative min-h-[320px]">
              <img src={flask} alt="Laboratory flask" className="absolute inset-0 h-full w-full object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 bg-white py-10">
        <div className="container-site flex flex-col items-center justify-between gap-6 text-sm text-ink/55 md:flex-row">
          <div className="flex items-center gap-3">
            <Logo className="text-xl text-brand-600" />
            <span>De-code your DNA, explore your future.</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-6">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-brand-600">{n.label}</a>
            ))}
          </nav>
          <span>© {new Date().getFullYear()} CODEX by Natix</span>
        </div>
        <div className="container-site mt-8 border-t border-black/5 pt-6 text-center text-sm text-ink/55">
          Website designed by{' '}
          <span className="font-semibold text-ink/80">Youssef Ezz El Deen</span>
          <span className="mx-2 text-ink/25">·</span>
          <a href="tel:+201123683549" className="whitespace-nowrap font-semibold text-brand-600 hover:text-brand-700" dir="ltr">
            +20 112 368 3549
          </a>
        </div>
      </footer>
    </>
  )
}

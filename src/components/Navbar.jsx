import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Logo from './Logo'
import { nav } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  // Closing the menu animates its height, which cancels the browser's native
  // smooth hash scroll. So we close first and scroll once the exit finishes.
  const pendingTarget = useRef(null)

  const onMobileLinkClick = (e, id) => {
    e.preventDefault()
    pendingTarget.current = id
    setOpen(false)
  }

  const scrollToPending = () => {
    const id = pendingTarget.current
    pendingTarget.current = null
    if (!id) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    history.pushState(null, '', `#${id}`)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-white/85 text-ink shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md' : 'bg-transparent text-white'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between">
        <a href="#top" className="text-2xl" aria-label="CODEX home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-sm font-medium transition-colors ${solid ? 'text-ink/70 hover:text-brand-600' : 'text-white/80 hover:text-white'}`}
            >
              {item.label}
            </a>
          ))}
          <a href="#order" className="btn-primary !px-5 !py-2">
            Get your kit
          </a>
        </nav>

        <button
          className="relative h-10 w-10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`absolute left-2 right-2 h-0.5 bg-current transition-all ${open ? 'top-5 rotate-45' : 'top-3.5'}`} />
          <span className={`absolute left-2 right-2 top-5 h-0.5 bg-current transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`absolute left-2 right-2 h-0.5 bg-current transition-all ${open ? 'top-5 -rotate-45' : 'top-[1.625rem]'}`} />
        </button>
      </div>

      <AnimatePresence onExitComplete={scrollToPending}>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/5 md:hidden"
          >
            <div className="container-site flex flex-col py-4">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} onClick={(e) => onMobileLinkClick(e, item.id)} className="py-3 text-base font-medium text-ink/80">
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div style={{ scaleX: progress }} className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-brand-500" />
    </header>
  )
}

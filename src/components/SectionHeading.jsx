import { Reveal } from './Motion'

export default function SectionHeading({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span className={`eyebrow ${light ? '!text-brand-200' : ''}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`h-section mt-4 ${light ? 'text-white' : ''}`}>{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-ink/65'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}

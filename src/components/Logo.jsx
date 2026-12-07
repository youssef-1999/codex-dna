/** CODEX wordmark — the "E" is drawn as three bars, like the brochure logo. */
export default function Logo({ className = '', color = 'currentColor' }) {
  return (
    <span className={`inline-flex items-center font-semibold tracking-tight ${className}`} style={{ color }} aria-label="CODEX">
      <span aria-hidden>COD</span>
      <span aria-hidden className="mx-[0.04em] inline-flex h-[0.72em] w-[0.6em] flex-col justify-between">
        <span className="block h-[0.12em] w-full rounded-full bg-current" />
        <span className="block h-[0.12em] w-[80%] self-center rounded-full bg-current" />
        <span className="block h-[0.12em] w-full rounded-full bg-current" />
      </span>
      <span aria-hidden>X</span>
    </span>
  )
}

import { site, footer } from '../config.js'

export default function Footer() {
  const phrase = (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap">
          {footer.marquee} <span className="text-accent">✱</span>
        </span>
      ))}
    </>
  )

  return (
    <footer className="relative overflow-hidden px-4 pb-28 pt-10">
      <div className="panel relative overflow-hidden !py-14 text-center">
        {/* giant outlined name backdrop */}
        <p
          aria-hidden="true"
          className="footer-name heading pointer-events-none absolute inset-x-0 top-4 select-none whitespace-nowrap text-center text-[16vw] text-transparent opacity-60"
          style={{ WebkitTextStroke: '1px #DCDCDC' }}
        >
          {site.firstName} {site.lastName}
        </p>

        <div className="relative">
          {/* marquee */}
          <div className="overflow-hidden py-10" aria-label={footer.marquee}>
            <div className="flex w-max animate-marquee">
              <p className="heading text-4xl md:text-6xl">{phrase}</p>
              <p className="heading text-4xl md:text-6xl" aria-hidden="true">
                {phrase}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <a href={`mailto:${site.email}`} className="block text-sm font-medium text-ink/80 transition-colors hover:text-accent">
              ✉ {site.email}
            </a>
            <p className="text-xs text-muted">
              {site.location} · {site.timezone}
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between text-xs text-muted">
            <p>{footer.year}</p>
            <p>All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

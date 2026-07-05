import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { reviews } from '../config.js'

export default function Reviews() {
  return (
    <section id="reviews" className="px-4 py-10">
      <div className="panel">
        <SectionHead label={reviews.label} heading={reviews.heading} />
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.items.map((r, i) => (
            <Reveal key={i} delay={Math.min(i * 0.08, 0.25)}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-line bg-white p-7">
                <div>
                  <p className="text-accent" aria-hidden="true">
                    ★★★★★
                  </p>
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-ink/80">“{r.quote}”</blockquote>
                </div>
                <figcaption className="mt-6">
                  <p className="font-display text-sm font-bold">{r.name}</p>
                  <p className="text-xs text-muted">{r.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

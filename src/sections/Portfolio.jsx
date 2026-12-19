import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import MiniChart from '../components/MiniChart.jsx'
import Tilt3D from '../components/Tilt3D.jsx'
import { portfolio, site } from '../config.js'

export default function Portfolio() {
  return (
    <section id="data-analysis" className="px-4 py-10">
      <div className="panel">
        <SectionHead
          label={portfolio.label}
          heading={portfolio.heading}
          sub={portfolio.sub}
          right={
            site.github ? (
              <Reveal delay={0.2}>
                <a
                  href={site.github}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Complete Portfolio
                  <span aria-hidden="true">»</span>
                </a>
              </Reveal>
            ) : null
          }
        />
        <div className="grid gap-5 md:grid-cols-2">
          {portfolio.items.map((p, i) => {
            // Cards only become links once there is somewhere real to send people.
            const Card = p.url ? 'a' : 'div'
            const linkProps = p.url ? { href: p.url, target: '_blank', rel: 'noreferrer' } : {}
            return (
            <Reveal key={p.title} delay={Math.min(i * 0.07, 0.25)}>
              <Tilt3D max={5}>
                <Card
                  {...linkProps}
                  className="group block rounded-3xl border border-line bg-white p-5 transition-shadow duration-300 hover:shadow-card"
                >
                  <div className="flex items-center justify-center rounded-2xl bg-paper/70 py-8">
                    <MiniChart kind={p.chart} className="h-36 w-auto" />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1.5 pb-1 pt-5">
                    <div>
                      <h3 className="heading text-xl transition-colors group-hover:text-accent">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.summary}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5 px-1.5 pb-1">
                    {p.tools.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/60">
                        {t}
                      </span>
                    ))}
                  </div>
                </Card>
              </Tilt3D>
            </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

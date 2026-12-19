import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { websites } from '../config.js'

function SiteCard({ site, wide }) {
  // Cards only become links once the site is online.
  const Card = site.url ? 'a' : 'div'
  const linkProps = site.url ? { href: site.url, target: '_blank', rel: 'noreferrer' } : {}
  return (
    <Card
      {...linkProps}
      className={`group flex h-full flex-col rounded-3xl border border-line bg-white p-4 transition-shadow duration-300 hover:shadow-card ${
        wide ? 'md:flex-row md:items-center md:gap-8 md:p-5' : ''
      }`}
    >
      <div className={`overflow-hidden rounded-2xl border border-line bg-paper ${wide ? 'md:w-[58%] md:shrink-0' : ''}`}>
        <img
          src={site.image}
          alt={`${site.title} website`}
          width="1200"
          height="750"
          loading="lazy"
          className={`aspect-[16/10] w-full object-cover ${
            site.url ? 'transition-transform duration-500 group-hover:scale-[1.03]' : ''
          }`}
        />
      </div>
      <div className="flex grow flex-col px-1.5 pb-1.5 pt-5">
        <h4 className={`heading ${wide ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{site.title}</h4>
        <p className="mt-1 text-[13px] font-medium text-ink/60">{site.kind}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">{site.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {site.tools.map((t) => (
            <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/70">
              {t}
            </span>
          ))}
        </div>
        {site.url && (
          <p className="mt-auto pt-5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4">
            Visit site
          </p>
        )}
      </div>
    </Card>
  )
}

export default function Websites() {
  return (
    <section id="full-stack" className="px-4 py-10">
      <div className="panel">
        <SectionHead label={websites.label} heading={websites.heading} sub={websites.sub} />
        {websites.groups.map((g, gi) => (
          <div key={g.title} className={gi ? 'mt-16' : ''}>
            <h3 className="heading text-2xl">{g.title}</h3>
            {g.note && <p className="mt-2 text-sm text-ink/70">{g.note}</p>}
            <div className={`mt-6 grid gap-5 md:grid-cols-2 ${gi ? 'lg:grid-cols-3' : ''}`}>
              {g.items.map((s, i) => {
                const wide = i === 0
                return (
                  <Reveal key={s.title} delay={(i % 3) * 0.07} className={wide ? `md:col-span-2 ${gi ? 'lg:col-span-3' : ''}` : ''}>
                    <SiteCard site={s} wide={wide} />
                  </Reveal>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

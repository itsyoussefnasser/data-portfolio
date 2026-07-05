import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Tilt3D from '../components/Tilt3D.jsx'
import { about, site } from '../config.js'
import portrait from '../assets/portrait.jpg'

export default function About() {
  return (
    <section id="about" className="px-4 py-10">
      <div className="panel">
        <SectionHead label={about.label} heading={about.heading} />
        <div className="grid items-start gap-10 md:grid-cols-[380px_1fr]">
          <Reveal>
            <Tilt3D max={5} className="overflow-hidden rounded-3xl shadow-card">
              <img
                src={portrait}
                alt={`${site.firstName} ${site.lastName} at graduation, OSTİM Teknik Üniversitesi`}
                className="parallax-img aspect-[4/5] w-full object-cover"
              />
            </Tilt3D>
          </Reveal>
          <div>
            <Reveal delay={0.1}>
              <p className="max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">{about.body}</p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {about.stats.map((s, i) => (
                <Reveal key={s.name} delay={0.15 + i * 0.05}>
                  <div className="rounded-3xl border border-line bg-white p-5">
                    <p className="heading text-3xl text-accent md:text-4xl">{s.value}</p>
                    <p className="mt-1.5 text-xs font-medium text-muted">{s.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.cvUrl}
                  className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
                >
                  Download CV
                </a>
                <a
                  href={site.linkedin}
                  className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

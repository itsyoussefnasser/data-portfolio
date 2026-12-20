import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Tilt3D from '../components/Tilt3D.jsx'
import { skills } from '../config.js'

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-10">
      <div className="panel">
        <SectionHead label={skills.label} heading={skills.heading} sub={skills.sub} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.05, 0.3)} className={i === skills.items.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <Tilt3D className="group h-full rounded-3xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-card">
                <p className="font-display text-xs font-bold text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="heading mt-3 text-lg">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/60">
                      {t}
                    </span>
                  ))}
                </div>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

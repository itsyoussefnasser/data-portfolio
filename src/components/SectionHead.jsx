import Reveal from './Reveal.jsx'

// Handwritten label + two-tone bold heading, shared by every section
export default function SectionHead({ label, heading, sub, right }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <Reveal>
          <p className="hand-label mb-3">{label}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="heading text-4xl md:text-6xl">
            {heading[0]} <span className="text-accent">{heading[1]}</span>
          </h2>
        </Reveal>
        {sub && (
          <Reveal delay={0.16}>
            <p className="mt-4 max-w-xl text-sm text-muted md:text-base">{sub}</p>
          </Reveal>
        )}
      </div>
      {right}
    </div>
  )
}

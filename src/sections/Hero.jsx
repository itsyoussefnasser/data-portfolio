import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../config.js'
import avatar from '../assets/avatar.jpg'
import HeroScene from '../components/HeroScene.jsx'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const q = gsap.utils.selector(ref.current)
    const tl = gsap.timeline({ delay: 0.15 })
    tl.fromTo(q('.hero-item'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, stagger: 0.09, ease: 'power3.out' })
    return () => tl.kill()
  }, [])

  return (
    <section id="top" ref={ref} className="relative px-4 pb-10 pt-24 md:pt-28">
      {/* top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-paper/80 px-6 py-4 backdrop-blur md:px-10">
        <a href="#top" className="font-display text-sm font-bold tracking-tight">
          {site.firstName} {site.lastName} <span className="text-muted">©</span>
        </a>
        <p className="hidden text-xs text-muted sm:block">
          {site.location} · {site.timezone}
        </p>
      </div>

      <div className="panel relative overflow-hidden text-center">
        {/* soft geometric backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(52% 44% at 50% 0%, rgba(247,148,29,0.10), transparent 70%), radial-gradient(40% 34% at 12% 88%, rgba(0,0,0,0.045), transparent 70%), radial-gradient(40% 34% at 88% 88%, rgba(0,0,0,0.045), transparent 70%)',
          }}
        />
        <HeroScene />
        <div className="relative">
          <div className="hero-item mx-auto mb-7 h-24 w-24 overflow-hidden rounded-full shadow-card ring-4 ring-white md:h-28 md:w-28">
            <img src={avatar} alt={`${site.firstName} ${site.lastName}`} className="h-full w-full object-cover" />
          </div>
          <p className="hero-item mb-4 inline-block whitespace-nowrap rounded-full border border-line bg-white px-3 py-1.5 text-[11px] sm:px-4 sm:text-xs font-medium text-ink/70">
            {site.eyebrow}
          </p>
          <h1 className="hero-item heading text-6xl md:text-[7.5rem]">
            {site.firstName}
            <br />
            {site.lastName}
          </h1>
          <p className="hero-item mx-auto mt-6 max-w-md text-sm text-ink/70 md:text-base">{site.tagline}</p>
          <div className="hero-item mt-9 flex items-center justify-center gap-3">
            <a
              href="#full-stack"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accentdark"
            >
              Contact me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

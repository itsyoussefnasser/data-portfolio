import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Skills from './sections/Skills.jsx'
import About from './sections/About.jsx'
import Websites from './sections/Websites.jsx'
import Portfolio from './sections/Portfolio.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const lenis = new Lenis({ duration: 1.1, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // continuous scroll-down motion
    const ctx = gsap.context(() => {
      // section panels breathe in as they enter the viewport
      gsap.utils.toArray('main section .panel').forEach((panel, i) => {
        if (i === 0) return // hero handled below
        gsap.fromTo(
          panel,
          { scale: 0.94, y: 56 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top 96%', end: 'top 42%', scrub: true },
          },
        )
      })

      // hero drifts away with depth as you leave it
      gsap.to('#top .panel', {
        y: 90,
        scale: 0.96,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
      })

      // photos slide inside their frames
      gsap.utils.toArray('.parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.15 },
          {
            yPercent: 7,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      // alternating cards lag slightly behind for depth (two columns only: stacked cards would overlap)
      const lag = (sel, from, to) =>
        gsap.utils.toArray(sel).forEach((el) => {
          gsap.fromTo(el, { y: from }, {
            y: to,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      const twoColumns = window.matchMedia('(min-width: 768px)').matches
      if (window.matchMedia('(min-width: 1024px)').matches) lag('#skills .grid > div:nth-child(3n + 2) > div', 44, -24) // middle column
      if (twoColumns) lag('#data-analysis .grid > div:nth-child(even) > div', 60, -30)

      // giant footer name slides with the scroll
      gsap.fromTo('.footer-name', { xPercent: 3 }, {
        xPercent: -9,
        ease: 'none',
        scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    })

    return () => {
      ctx.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Websites />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

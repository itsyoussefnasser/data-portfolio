import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Perspective tilt-on-hover for cards
export default function Tilt3D({ children, className = '', max = 7 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    gsap.set(el, { transformPerspective: 900 })
    const toRX = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power2.out' })
    const toRY = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power2.out' })
    const toZ = gsap.quickTo(el, 'z', { duration: 0.55, ease: 'power2.out' })

    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      toRX(-py * max)
      toRY(px * max)
      toZ(14)
    }
    const leave = () => {
      toRX(0)
      toRY(0)
      toZ(0)
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [max])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Reveal({ children, className = '', delay = 0, y = 28 }) {
  const ref = useRef(null)

  useEffect(() => {
    const tw = gsap.fromTo(
      ref.current,
      { opacity: 0, y, rotationX: 7, transformPerspective: 900, transformOrigin: 'center 85%' },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1.2,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      },
    )
    return () => {
      tw.scrollTrigger?.kill()
      tw.kill()
    }
  }, [delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

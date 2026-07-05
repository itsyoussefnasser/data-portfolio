import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const ORANGE = 0xf7941d

// Soft-studio 3D props floating around the hero: an ascending bar chart,
// a torus and a few spheres. Mouse parallax + scroll drift.
export default function HeroScene() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const holder = canvas.parentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setClearColor(0x000000, 0)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60)
    camera.position.set(0, 0, 11)

    // soft white studio lighting with a warm kick
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdcdcdc, 1.15))
    const key = new THREE.DirectionalLight(0xffffff, 1.7)
    key.position.set(5, 8, 6)
    scene.add(key)
    const warm = new THREE.PointLight(ORANGE, 12, 30, 2)
    warm.position.set(-6, -3, 4)
    scene.add(warm)

    const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.05, clearcoat: 0.5 })
    const grey = new THREE.MeshPhysicalMaterial({ color: 0xe9e9e9, roughness: 0.35, metalness: 0.05 })
    const orange = new THREE.MeshPhysicalMaterial({ color: ORANGE, roughness: 0.3, metalness: 0.08, clearcoat: 0.4 })

    const group = new THREE.Group()
    scene.add(group)
    const floaters = []
    const add = (mesh, { x, y, z = 0, amp = 0.18, speed = 0.7, spin = 0.15, phase = Math.random() * Math.PI * 2 }) => {
      mesh.position.set(x, y, z)
      group.add(mesh)
      floaters.push({ mesh, baseY: y, amp, speed, spin, phase })
      return mesh
    }

    // left: ascending 3D bar chart, tallest in orange
    const barGeo = (h) => new RoundedBoxGeometry(0.68, h, 0.68, 4, 0.13)
    add(new THREE.Mesh(barGeo(1.0), grey), { x: -4.55, y: -1.35, amp: 0.12, speed: 0.6 })
    add(new THREE.Mesh(barGeo(1.6), white), { x: -3.65, y: -1.0, amp: 0.15, speed: 0.75 })
    add(new THREE.Mesh(barGeo(2.3), orange), { x: -2.75, y: -0.6, amp: 0.18, speed: 0.9 })

    // right: torus + spheres
    const torus = add(new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.3, 48, 96), white), {
      x: 4.15,
      y: 0.55,
      z: -0.8,
      amp: 0.22,
      speed: 0.55,
      spin: 0.25,
    })
    torus.rotation.set(0.7, -0.4, 0)
    add(new THREE.Mesh(new THREE.SphereGeometry(0.48, 48, 48), orange), { x: 3.1, y: -1.7, amp: 0.24, speed: 0.8 })
    add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 32), grey), { x: 4.6, y: -1.05, amp: 0.2, speed: 1.1 })

    // small accents up top
    add(new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), orange), { x: -3.4, y: 2.3, amp: 0.16, speed: 1.0 })
    add(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.13, 32, 64), grey), { x: 3.6, y: 2.5, amp: 0.18, speed: 0.7, spin: 0.4 })

    // mouse parallax (eased in the render loop)
    const mouse = { x: 0, y: 0 }
    const onMouse = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMouse)

    let raf = 0
    const clock = new THREE.Clock()
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()

      if (!reduced) {
        for (const f of floaters) {
          f.mesh.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * f.amp
          f.mesh.rotation.y += f.spin * 0.004
          f.mesh.rotation.x += f.spin * 0.0022
        }
        // scroll drift: shapes rise and rotate slightly as the hero scrolls away
        const p = Math.min(window.scrollY / window.innerHeight, 1.4)
        group.position.y = p * 1.6
        const targetRY = mouse.x * 0.14 + p * 0.35
        const targetRX = mouse.y * 0.09
        group.rotation.y += (targetRY - group.rotation.y) * 0.06
        group.rotation.x += (targetRX - group.rotation.x) * 0.06
      }
      renderer.render(scene, camera)
    }

    const resize = () => {
      const w = holder.clientWidth
      const h = holder.clientHeight
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(holder)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('mousemove', onMouse)
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
}

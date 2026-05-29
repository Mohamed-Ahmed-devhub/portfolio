// src/components/ParticleSphere.jsx
import { useEffect, useRef } from 'react'

export default function ParticleSphere() {
  const ref = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    // Dynamically load Three.js from CDN
    const existing = document.getElementById('three-cdn')
    const init = () => {
      const THREE = window.THREE
      if (!THREE) return

      const canvas = ref.current
      if (!canvas) return
      const parent = canvas.parentElement
      const W = () => parent.offsetWidth
      const H = () => parent.offsetHeight

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(W(), H())

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(60, W() / H(), 0.1, 1000)
      camera.position.z = 5

      const count = 900
      const geo = new THREE.BufferGeometry()
      const pos = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const th = Math.random() * Math.PI * 2
        const ph = Math.acos(2 * Math.random() - 1)
        const r  = 2 + Math.random() * 0.6
        pos[i*3]   = r * Math.sin(ph) * Math.cos(th)
        pos[i*3+1] = r * Math.sin(ph) * Math.sin(th)
        pos[i*3+2] = r * Math.cos(ph)
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const mat = new THREE.PointsMaterial({ color: 0xA78BFA, size: 0.022, transparent: true, opacity: 0.4, sizeAttenuation: true })
      const pts = new THREE.Points(geo, mat)
      scene.add(pts)

      let tx = 0, ty = 0
      const onMouse = e => { tx = (e.clientX / window.innerWidth - 0.5) * 0.8; ty = (e.clientY / window.innerHeight - 0.5) * -0.6 }
      document.addEventListener('mousemove', onMouse)

      const onResize = () => { renderer.setSize(W(), H()); camera.aspect = W() / H(); camera.updateProjectionMatrix() }
      window.addEventListener('resize', onResize)

      let fid
      const animate = t => {
        fid = requestAnimationFrame(animate)
        pts.rotation.y = t * 0.0002 + tx * 0.3
        pts.rotation.x = t * 0.00008 + ty * 0.25
        renderer.render(scene, camera)
      }
      requestAnimationFrame(animate)

      return () => {
        cancelAnimationFrame(fid)
        document.removeEventListener('mousemove', onMouse)
        window.removeEventListener('resize', onResize)
      }
    }

    if (window.THREE) {
      const cleanup = init()
      return cleanup
    } else {
      if (!existing) {
        const s = document.createElement('script')
        s.id = 'three-cdn'
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
        s.onload = init
        document.head.appendChild(s)
      } else {
        existing.addEventListener('load', init)
      }
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, opacity: 0.38, pointerEvents: 'none' }}
    />
  )
}

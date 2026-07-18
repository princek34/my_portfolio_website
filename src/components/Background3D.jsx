import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './Background3D.css'

const randomBetween = (min, max) => Math.random() * (max - min) + min

export default function Background3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const preferReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 720px)').matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2('#0a0f1c', 0.00045)

    const cameraGroup = new THREE.Group()
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 1200)
    camera.position.set(0, 1.9, 11)
    cameraGroup.add(camera)
    scene.add(cameraGroup)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1 : 1.2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x0a0f1c, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0x9fb6ff, 0.35)
    scene.add(ambientLight)

    const rimLight = new THREE.DirectionalLight(0xa3d9ff, 0.9)
    rimLight.position.set(-6, 10, 7)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight(0x4cb6ff, 0.18)
    fillLight.position.set(5, -3, 4)
    scene.add(fillLight)

    const starCount = mobile ? 120 : 220
    const starsGeometry = new THREE.BufferGeometry()
    const starsPositions = new Float32Array(starCount * 3)
    const starsColors = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount; i += 1) {
      const x = randomBetween(-90, 90)
      const y = randomBetween(-28, 28)
      const z = randomBetween(-120, -20)
      starsPositions[i * 3] = x
      starsPositions[i * 3 + 1] = y
      starsPositions[i * 3 + 2] = z

      const brightness = randomBetween(0.55, 0.95)
      starsColors[i * 3] = 0.72 + brightness * 0.2
      starsColors[i * 3 + 1] = 0.8 + brightness * 0.12
      starsColors[i * 3 + 2] = 1
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3))
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3))

    const starsMaterial = new THREE.PointsMaterial({
      size: mobile ? 0.9 : 1.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      sizeAttenuation: true,
    })

    const starField = new THREE.Points(starsGeometry, starsMaterial)
    scene.add(starField)

    const universeGroup = new THREE.Group()
    scene.add(universeGroup)
    const movingStars = []
    const planetMaterials = []
    const planetCount = mobile ? 1 : 2
    const planetSizes = [0.55, 0.75, 0.95]
    const planetColors = [0x4fb8ff, 0x8b6bff, 0x4de0ff]

    for (let i = 0; i < planetCount; i += 1) {
      const material = new THREE.MeshStandardMaterial({
        color: planetColors[i % planetColors.length],
        emissive: planetColors[i % planetColors.length],
        emissiveIntensity: 0.06,
        roughness: 0.55,
        metalness: 0.03,
        transparent: true,
        opacity: 0.78,
      })
      const planet = new THREE.Mesh(new THREE.SphereGeometry(planetSizes[i], 24, 24), material)
      planet.position.set(randomBetween(-4.8, 4.8), randomBetween(-2.4, 2.4), randomBetween(-20, -10))
      planet.userData = {
        speed: randomBetween(0.0006, 0.0011),
        phase: randomBetween(0, Math.PI * 2),
        baseX: planet.position.x,
        baseY: planet.position.y,
      }
      planetMaterials.push(material)
      universeGroup.add(planet)
    }

    const starCountExtra = mobile ? 6 : 8
    for (let i = 0; i < starCountExtra; i += 1) {
      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.045, 0),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false }),
      )
      star.position.set(randomBetween(-7, 7), randomBetween(-3.5, 3.5), randomBetween(-18, -8))
      star.userData = {
        speed: randomBetween(0.00035, 0.0008),
        phase: randomBetween(0, Math.PI * 2),
        baseX: star.position.x,
        baseY: star.position.y,
      }
      movingStars.push(star)
      universeGroup.add(star)
    }

    const grid = new THREE.GridHelper(140, 90, 0x19f8ff, 0x173656)
    grid.material.opacity = 0.05
    grid.material.transparent = true
    grid.rotation.x = Math.PI / 2
    grid.position.y = -3.4
    scene.add(grid)

    const useReducedEffects = preferReduced || mobile
    const mouse = { x: 0, y: 0 }
    const scrollState = { offset: 0 }
    let isVisible = !document.hidden

    const handlePointerMove = (event) => {
      mouse.x = (event.clientX / mount.clientWidth - 0.5) * 2
      mouse.y = (event.clientY / mount.clientHeight - 0.5) * 2
    }

    const handleScroll = () => {
      scrollState.offset = window.scrollY / window.innerHeight
    }

    const resizeRenderer = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const handleVisibility = () => {
      isVisible = !document.hidden
      if (isVisible && rafId === null) {
        clock.start()
        animate()
      }
    }

    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', resizeRenderer)
    document.addEventListener('visibilitychange', handleVisibility)

    let rafId = null
    const clock = new THREE.Clock()

    const animate = () => {
      if (document.hidden) {
        rafId = null
        return
      }
      const elapsed = clock.getElapsedTime()

      cameraGroup.rotation.x += (mouse.y * 0.04 - cameraGroup.rotation.x) * 0.025
      cameraGroup.rotation.y += (mouse.x * 0.05 - cameraGroup.rotation.y) * 0.025
      camera.position.z = 11.1 + scrollState.offset * 0.4
      starField.rotation.y = elapsed * 0.0004

      universeGroup.children.forEach((obj) => {
        if (!obj.userData) return
        obj.position.x = obj.userData.baseX + Math.sin(elapsed * obj.userData.speed * 50 + obj.userData.phase) * 0.08
        obj.position.y = obj.userData.baseY + Math.cos(elapsed * obj.userData.speed * 44 + obj.userData.phase) * 0.06
      })

      if (!useReducedEffects) {
        grid.material.opacity = 0.05 + Math.sin(elapsed * 0.5) * 0.008
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', resizeRenderer)
      document.removeEventListener('visibilitychange', handleVisibility)
      renderer.dispose()
      starsGeometry.dispose()
      starsMaterial.dispose()
      planetMaterials.forEach((material) => material.dispose())
      renderer.domElement.remove()
    }
  }, [])

  const particleCount = 14
  const backgroundParticles = Array.from({ length: particleCount }, (_, index) => {
    const x = randomBetween(10, 90)
    const y = randomBetween(8, 88)
    const size = randomBetween(8, 20)
    const delay = randomBetween(0, 10)
    const duration = randomBetween(9, 18)
    const alpha = randomBetween(0.15, 0.35)

    return (
      <span
        key={index}
        className="background-3d__particle"
        style={{
          '--x': `${x}%`,
          '--y': `${y}%`,
          '--size': `${size}px`,
          '--delay': `${delay}s`,
          '--duration': `${duration}s`,
          '--alpha': alpha,
        }}
      />
    )
  })

  return (
    <div className="background-3d" ref={mountRef} aria-hidden="true">
      <div className="background-3d__particles">{backgroundParticles}</div>
    </div>
  )
}

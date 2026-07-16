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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1 : 1.5))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x0a0f1c, 0)
    renderer.outputEncoding = THREE.sRGBEncoding
    mount.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(0x9fb6ff, 0.35)
    scene.add(ambientLight)

    const rimLight = new THREE.DirectionalLight(0xa3d9ff, 0.9)
    rimLight.position.set(-6, 10, 7)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight(0x4cb6ff, 0.18)
    fillLight.position.set(5, -3, 4)
    scene.add(fillLight)

    const starCount = mobile ? 900 : 2000
    const starsGeometry = new THREE.BufferGeometry()
    const starsPositions = new Float32Array(starCount * 3)
    const starsColors = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount; i += 1) {
      const x = randomBetween(-100, 100)
      const y = randomBetween(-35, 35)
      const z = randomBetween(-140, -15)
      starsPositions[i * 3] = x
      starsPositions[i * 3 + 1] = y
      starsPositions[i * 3 + 2] = z

      const brightness = randomBetween(0.6, 1)
      starsColors[i * 3] = 0.7 + brightness * 0.3
      starsColors[i * 3 + 1] = 0.8 + brightness * 0.15
      starsColors[i * 3 + 2] = 1
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3))
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3))

    const starsMaterial = new THREE.PointsMaterial({
      size: mobile ? 1.2 : 1.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      sizeAttenuation: true,
    })

    const starField = new THREE.Points(starsGeometry, starsMaterial)
    scene.add(starField)

    const dustCount = mobile ? 180 : 420
    const dustGeometry = new THREE.BufferGeometry()
    const dustPositions = new Float32Array(dustCount * 3)
    const dustColors = new Float32Array(dustCount * 3)

    for (let i = 0; i < dustCount; i += 1) {
      dustPositions[i * 3] = randomBetween(-90, 90)
      dustPositions[i * 3 + 1] = randomBetween(-30, 30)
      dustPositions[i * 3 + 2] = randomBetween(-110, -10)
      dustColors[i * 3] = 0.3
      dustColors[i * 3 + 1] = 0.45
      dustColors[i * 3 + 2] = 0.7
    }

    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
    dustGeometry.setAttribute('color', new THREE.BufferAttribute(dustColors, 3))

    const dustMaterial = new THREE.PointsMaterial({
      size: mobile ? 18 : 22,
      color: 0x80d6ff,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      sizeAttenuation: true,
    })

    const dustField = new THREE.Points(dustGeometry, dustMaterial)
    scene.add(dustField)

    const planetGroup = new THREE.Group()
    scene.add(planetGroup)

    const createPlanet = (radius, color, emissive, position, ringColor, ringOpacity) => {
      const geometry = new THREE.SphereGeometry(radius, 36, 32)
      const material = new THREE.MeshStandardMaterial({
        color,
        emissive,
        roughness: 0.35,
        metalness: 0.05,
        transparent: true,
        opacity: 0.98,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(...position)
      mesh.receiveShadow = false
      mesh.castShadow = false

      if (ringColor) {
        const ring = new THREE.RingGeometry(radius * 1.22, radius * 1.45, 64)
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: ringColor,
          transparent: true,
          opacity: ringOpacity,
          side: THREE.DoubleSide,
        })
        const ringMesh = new THREE.Mesh(ring, ringMaterial)
        ringMesh.rotation.x = Math.PI / 2
        ringMesh.position.copy(mesh.position)
        mesh.add(ringMesh)
      }

      planetGroup.add(mesh)
      return mesh
    }

    const planets = [
      createPlanet(1.25, 0x4db0ff, 0x234d95, [-3.7, 0.9, -18], 0x45f7ff, 0.28),
      createPlanet(0.95, 0x1b1f39, 0x1b1f39, [4.1, -0.5, -22], 0x8c68ff, 0.2),
      createPlanet(0.6, 0x9a68ff, 0x510eff, [2.5, 2.1, -13], 0x883dff, 0.18),
      createPlanet(0.72, 0x6ab8ff, 0x0b1a43, [-1.2, -2.3, -16], 0x7effff, 0.22),
    ]

    planets.forEach((planet, index) => {
      planet.userData = {
        base: planet.position.clone(),
        speed: randomBetween(0.0009, 0.0016),
        offset: randomBetween(0.4, 1.3) + index,
      }
    })

    const orbs = new THREE.Group()
    scene.add(orbs)
    const orbColors = [0x68f7ff, 0xb47efe, 0x8cf0ff, 0xffffff]
    const orbCount = mobile ? 4 : 8
    for (let i = 0; i < orbCount; i += 1) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(randomBetween(0.09, 0.18), 18, 18),
        new THREE.MeshBasicMaterial({
          color: orbColors[i % orbColors.length],
          transparent: true,
          opacity: 0.55,
        }),
      )
      orb.position.set(randomBetween(-5, 5), randomBetween(-2.5, 2.5), randomBetween(-20, -9))
      orb.userData = { speed: randomBetween(0.002, 0.005), phase: randomBetween(0, Math.PI * 2) }
      orbs.add(orb)
    }

    const cosmicParticles = new THREE.Group()
    scene.add(cosmicParticles)
    const particleMaterial = new THREE.MeshBasicMaterial({
      color: 0x8ce7ff,
      transparent: true,
      opacity: 0.32,
    })
    for (let i = 0; i < (mobile ? 14 : 24); i += 1) {
      const particle = new THREE.Mesh(
        new THREE.SphereGeometry(randomBetween(0.04, 0.09), 12, 12),
        particleMaterial,
      )
      particle.position.set(randomBetween(-18, 18), randomBetween(-10, 9), randomBetween(-32, -8))
      particle.userData = {
        speed: randomBetween(0.0006, 0.0011),
        phase: randomBetween(0, Math.PI * 2),
        baseX: particle.position.x,
        baseY: particle.position.y,
      }
      cosmicParticles.add(particle)
    }

    const ringedPlanet = createPlanet(1.5, 0x254b7a, 0x0a1a2e, [-6.5, 2.8, -24], 0x4fc8ff, 0.16)
    ringedPlanet.userData = { base: ringedPlanet.position.clone(), speed: 0.0008, offset: 0.7 }

    const techGroup = new THREE.Group()
    scene.add(techGroup)
    const techCount = mobile ? 8 : 16

    const createTechObject = (shape, color, pos, scale = 1) => {
      const material = new THREE.MeshStandardMaterial({
        color,
        emissive: 0x11364d,
        emissiveIntensity: 0.2,
        roughness: 0.35,
        metalness: 0.7,
      })
      const mesh = new THREE.Mesh(shape, material)
      mesh.position.set(...pos)
      mesh.scale.setScalar(scale)
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(shape),
        new THREE.LineBasicMaterial({ color: 0x67e3ff, transparent: true, opacity: 0.55 }),
      )
      mesh.add(edge)
      mesh.userData = { speed: randomBetween(0.0008, 0.0014), phase: randomBetween(0, Math.PI * 2) }
      techGroup.add(mesh)
      return mesh
    }

    for (let i = 0; i < techCount; i += 1) {
      const geometryType = i % 4
      const position = [randomBetween(-12, 12), randomBetween(-4, 4), randomBetween(-22, -10)]
      const shape =
        geometryType === 0
          ? new THREE.BoxGeometry(0.9, 0.9, 0.35)
          : geometryType === 1
          ? new THREE.TorusGeometry(0.8, 0.12, 16, 80)
          : geometryType === 2
          ? new THREE.IcosahedronGeometry(0.65, 0)
          : new THREE.OctahedronGeometry(0.6, 0)
      createTechObject(shape, 0x60e2ff, position, randomBetween(0.8, 1.4))
    }

    const neuralGroup = new THREE.Group()
    scene.add(neuralGroup)
    const neuralNodes = []
    const neuralCount = mobile ? 10 : 16
    const layoutRadius = 3.4

    for (let i = 0; i < neuralCount; i += 1) {
      const angle = (Math.PI * 2 * i) / neuralCount
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x7ad7ff, emissive: 0x36d4ff, emissiveIntensity: 0.8, roughness: 0.25 }),
      )
      const x = Math.cos(angle) * layoutRadius
      const y = randomBetween(-1.6, 1.6)
      const z = Math.sin(angle) * layoutRadius - 15
      node.position.set(x, y, z)
      node.userData = { phase: randomBetween(0, Math.PI * 2), basePos: node.position.clone() }
      neuralNodes.push(node)
      neuralGroup.add(node)
    }

    const connectionPositions = new Float32Array(neuralCount * neuralCount * 3)
    const connectionMaterial = new THREE.LineBasicMaterial({ color: 0x4fb3ff, transparent: true, opacity: 0.25 })
    const connectionGeometry = new THREE.BufferGeometry()
    connectionGeometry.setAttribute('position', new THREE.BufferAttribute(connectionPositions, 3))
    const connectionLines = new THREE.LineSegments(connectionGeometry, connectionMaterial)
    neuralGroup.add(connectionLines)

    const updateConnections = () => {
      const positions = connectionGeometry.attributes.position.array
      let index = 0
      neuralNodes.forEach((nodeA, aIndex) => {
        neuralNodes.forEach((nodeB, bIndex) => {
          if (aIndex === bIndex || Math.abs(aIndex - bIndex) > 3) return
          positions[index++] = nodeA.position.x
          positions[index++] = nodeA.position.y
          positions[index++] = nodeA.position.z
          positions[index++] = nodeB.position.x
          positions[index++] = nodeB.position.y
          positions[index++] = nodeB.position.z
        })
      })
      connectionGeometry.setDrawRange(0, index / 3)
      connectionGeometry.attributes.position.needsUpdate = true
    }

    updateConnections()

    const grid = new THREE.GridHelper(160, 120, 0x19f8ff, 0x173656)
    grid.material.opacity = 0.16
    grid.material.transparent = true
    grid.rotation.x = Math.PI / 2
    grid.position.y = -3.4
    scene.add(grid)

    const scanLines = new THREE.Mesh(
      new THREE.PlaneGeometry(120, 60, 1, 1),
      new THREE.MeshBasicMaterial({ color: 0x53d8ff, transparent: true, opacity: 0.04, side: THREE.DoubleSide }),
    )
    scanLines.rotation.x = Math.PI / 2
    scanLines.position.y = -3.39
    scene.add(scanLines)

    const useReducedEffects = preferReduced || mobile
    const mouse = { x: 0, y: 0 }
    const scrollState = { offset: 0 }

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

    window.addEventListener('mousemove', handlePointerMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', resizeRenderer)

    let rafId = null
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      cameraGroup.rotation.x += (mouse.y * 0.12 - cameraGroup.rotation.x) * 0.04
      cameraGroup.rotation.y += (mouse.x * 0.14 - cameraGroup.rotation.y) * 0.04
      camera.position.z = 11 + scrollState.offset * 1.2
      starField.rotation.y = elapsed * 0.002
      dustField.rotation.y = elapsed * 0.0012

      planets.forEach((planet, idx) => {
        planet.rotation.y += 0.002 + idx * 0.0004
        planet.position.x = planet.userData.base.x + Math.sin(elapsed * planet.userData.speed * 220 + planet.userData.offset) * 0.35
        planet.position.y = planet.userData.base.y + Math.cos(elapsed * planet.userData.speed * 210 + planet.userData.offset) * 0.25
      })

      orbs.children.forEach((orb) => {
        orb.position.x += Math.sin(elapsed * orb.userData.speed + orb.userData.phase) * 0.0014
        orb.position.y += Math.cos(elapsed * orb.userData.speed * 1.2 + orb.userData.phase) * 0.0016
      })

      cosmicParticles.children.forEach((particle, index) => {
        particle.position.x = particle.userData.baseX + Math.sin(elapsed * particle.userData.speed * 62 + particle.userData.phase) * 0.18
        particle.position.y = particle.userData.baseY + Math.cos(elapsed * particle.userData.speed * 45 + particle.userData.phase) * 0.16
      })

      if (ringedPlanet) {
        ringedPlanet.position.x = ringedPlanet.userData.base.x + Math.sin(elapsed * ringedPlanet.userData.speed * 210 + ringedPlanet.userData.offset) * 0.4
        ringedPlanet.position.y = ringedPlanet.userData.base.y + Math.cos(elapsed * ringedPlanet.userData.speed * 185 + ringedPlanet.userData.offset) * 0.26
      }

      techGroup.children.forEach((node, index) => {
        node.rotation.x += node.userData.speed * 1.4
        node.rotation.y += node.userData.speed * 1.1
        const drift = 0.18 + index * 0.01
        node.position.x += Math.sin(elapsed * node.userData.speed * 80 + node.userData.phase) * 0.0006
        node.position.y += Math.cos(elapsed * node.userData.speed * 84 + node.userData.phase) * 0.0005
        node.position.z += Math.sin(elapsed * node.userData.speed * 62 + node.userData.phase) * 0.0008
      })

      neuralNodes.forEach((node, index) => {
        node.position.x = node.userData.basePos.x + Math.sin(elapsed * 1.3 + node.userData.phase) * 0.22
        node.position.y = node.userData.basePos.y + Math.cos(elapsed * 1.1 + node.userData.phase * 1.5) * 0.18
      })
      updateConnections()

      if (!useReducedEffects) {
        grid.material.opacity = 0.16 + Math.sin(elapsed * 0.5) * 0.02
        scanLines.material.opacity = 0.04 + Math.cos(elapsed * 1.2) * 0.01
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
      renderer.dispose()
      starsGeometry.dispose()
      dustGeometry.dispose()
      dustMaterial.dispose()
      starsMaterial.dispose()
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

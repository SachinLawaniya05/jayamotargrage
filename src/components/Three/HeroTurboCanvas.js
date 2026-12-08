import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Turbo-Rotor, Alloy Wheel & Telemetry Grid built with Three.js.
 * Responds to pointer movement and renders at 60fps with clean WebGL disposal.
 */
const HeroTurboCanvas = ({ className = '' }) => {
  const mountRef = useRef(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setWebglFailed(true)
      return undefined
    }

    const scene = new THREE.Scene()
    const width = container.clientWidth || 640
    const height = container.clientHeight || 520

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    camera.position.set(0.2, 0.35, 6.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    container.appendChild(renderer.domElement)

    // Lighting — warm copper key light, cool cyan rim light, subtle studio ambient
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xff8c42, 2.8)
    keyLight.position.set(4, 5, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.1)
    rimLight.position.set(-5, -2, 3)
    scene.add(rimLight)

    const coreGlow = new THREE.PointLight(0xf97316, 3.2, 10)
    coreGlow.position.set(0, 0, 1.5)
    scene.add(coreGlow)

    // Root assembly
    const rootGroup = new THREE.Group()
    rootGroup.rotation.y = -0.38
    rootGroup.rotation.x = 0.14
    scene.add(rootGroup)

    // Materials
    const brushedMetal = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.92,
      roughness: 0.22,
    })

    const darkCarbon = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.78,
      roughness: 0.35,
    })

    const copperAccent = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      metalness: 0.85,
      roughness: 0.18,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.45,
    })

    const cyanHolo = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      wireframe: true,
    })

    // 1. Outer tire / carbon shroud
    const wheelGroup = new THREE.Group()
    rootGroup.add(wheelGroup)

    const tireGeo = new THREE.TorusGeometry(1.65, 0.26, 28, 72)
    const tireMesh = new THREE.Mesh(tireGeo, darkCarbon)
    wheelGroup.add(tireMesh)

    // 2. Machined alloy lip
    const rimGeo = new THREE.TorusGeometry(1.42, 0.065, 20, 72)
    const rimMesh = new THREE.Mesh(rimGeo, brushedMetal)
    rimMesh.position.z = 0.08
    wheelGroup.add(rimMesh)

    // 3. Ventilated glowing brake rotor disc
    const rotorGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.08, 48)
    rotorGeo.rotateX(Math.PI / 2)
    const rotorMesh = new THREE.Mesh(rotorGeo, brushedMetal)
    rotorMesh.position.z = -0.08
    wheelGroup.add(rotorMesh)

    // Copper inner rotor hat
    const hatGeo = new THREE.CylinderGeometry(0.48, 0.52, 0.18, 32)
    hatGeo.rotateX(Math.PI / 2)
    const hatMesh = new THREE.Mesh(hatGeo, copperAccent)
    hatMesh.position.z = 0.02
    wheelGroup.add(hatMesh)

    // 4. Radial turbine spokes (10 twin spokes)
    const spokeCount = 10
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI * 2
      const spokeGeo = new THREE.BoxGeometry(0.11, 1.02, 0.09)
      const spoke = new THREE.Mesh(spokeGeo, i % 2 === 0 ? brushedMetal : darkCarbon)
      spoke.position.x = Math.cos(angle) * 0.86
      spoke.position.y = Math.sin(angle) * 0.86
      spoke.position.z = 0.07
      spoke.rotation.z = angle + Math.PI / 2 + 0.16
      wheelGroup.add(spoke)
    }

    // Center lock nut
    const centerCapGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.26, 6)
    centerCapGeo.rotateX(Math.PI / 2)
    const centerCap = new THREE.Mesh(centerCapGeo, copperAccent)
    centerCap.position.z = 0.08
    wheelGroup.add(centerCap)

    // 5. Fixed performance brake caliper (non-rotating relative to wheel)
    const caliperGeo = new THREE.BoxGeometry(0.42, 0.82, 0.34)
    const caliperMesh = new THREE.Mesh(caliperGeo, copperAccent)
    caliperMesh.position.set(1.06, 0.42, 0.0)
    caliperMesh.rotation.z = -0.35
    rootGroup.add(caliperMesh)

    // 6. Orbiting holographic telemetry rings
    const ring1Geo = new THREE.TorusGeometry(2.18, 0.014, 12, 96)
    const ring1 = new THREE.Mesh(
      ring1Geo,
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.55 })
    )
    ring1.rotation.x = 0.72
    ring1.rotation.y = 0.25
    rootGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.48, 0.012, 12, 96)
    const ring2 = new THREE.Mesh(ring2Geo, cyanHolo)
    ring2.rotation.x = -0.65
    ring2.rotation.y = -0.35
    rootGroup.add(ring2)

    // 7. Subtle diagnostic floor grid
    const gridHelper = new THREE.GridHelper(12, 24, 0xf97316, 0x1e293b)
    gridHelper.position.y = -2.25
    gridHelper.material.transparent = true
    gridHelper.material.opacity = 0.28
    scene.add(gridHelper)

    // 8. Floating metallic spark particles
    const particleCount = 140
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xfb923c,
      size: 0.038,
      transparent: true,
      opacity: 0.72,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Pointer parallax state
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect()
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
      targetPointer.x = Math.max(-1, Math.min(1, nx))
      targetPointer.y = Math.max(-1, Math.min(1, ny))
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    // ResizeObserver for responsive canvas
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 640
      const h = container.clientHeight || 520
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    const resizeObserver =
      typeof window.ResizeObserver !== 'undefined'
        ? new window.ResizeObserver(handleResize)
        : null
    if (resizeObserver) resizeObserver.observe(container)

    // Animation loop
    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      animId = window.requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05

      // Mechanical spin + breathing float
      wheelGroup.rotation.z -= 0.012
      rootGroup.rotation.y = -0.38 + currentPointer.x * 0.28 + Math.sin(elapsed * 0.4) * 0.06
      rootGroup.rotation.x = 0.14 - currentPointer.y * 0.18
      rootGroup.position.y = Math.sin(elapsed * 1.1) * 0.08

      // Orbiting telemetry rings
      ring1.rotation.z += 0.008
      ring2.rotation.z -= 0.006
      ring2.rotation.x = -0.65 + Math.sin(elapsed * 0.6) * 0.08

      // Subtle particle drift
      particles.rotation.y = elapsed * 0.04
      particles.rotation.x = elapsed * 0.02

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', handlePointerMove)
      if (resizeObserver) resizeObserver.disconnect()

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
      renderer.dispose()
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (webglFailed) {
    return (
      <div className={`three-fallback ${className}`}>
        <div className='three-fallback__orb' />
      </div>
    )
  }

  return <div ref={mountRef} className={className} aria-hidden='true' />
}

export default HeroTurboCanvas

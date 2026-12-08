import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Aerodynamic Sports Coupe Wind-Tunnel & Laser Scan Scene.
 * Uses smooth spline-interpolated curves, airflow ribbons, and spinning alloy wheels
 * matching Jaya Motor Garage's Racing Red (#dc2626) & Carbon Black palette.
 */
const HeroCarCanvas = ({ className = '' }) => {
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
    const height = container.clientHeight || 480

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(4.4, 1.65, 5.1)
    camera.lookAt(0, 0.45, 0)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xf4f4f5, 0.7))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(4, 6, 4)
    scene.add(keyLight)

    const redRim = new THREE.DirectionalLight(0xdc2626, 3.0)
    redRim.position.set(-5, 2, -3)
    scene.add(redRim)

    const stage = new THREE.Group()
    scene.add(stage)

    // Helper: create smooth 3D tube along spline points
    const makeSplineTube = (points, radius, color, opacity = 1, segments = 64) => {
      const curve = new THREE.CatmullRomCurve3(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
      )
      const geo = new THREE.TubeGeometry(curve, segments, radius, 8, false)
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: opacity < 1,
        opacity,
      })
      return { mesh: new THREE.Mesh(geo, mat), curve }
    }

    const carGroup = new THREE.Group()
    stage.add(carGroup)

    // 1. Sculpted Aerodynamic Fastback Centerline & Roofline (smooth curves, no boxes!)
    const centerProfile = [
      [2.15, 0.34, 0],
      [1.85, 0.54, 0],
      [1.15, 0.68, 0],
      [0.45, 1.02, 0],
      [-0.25, 1.14, 0],
      [-1.05, 1.02, 0],
      [-1.78, 0.78, 0],
      [-2.08, 0.68, 0],
      [-2.05, 0.36, 0],
    ]
    carGroup.add(makeSplineTube(centerProfile, 0.014, 0xf4f4f5, 0.9).mesh)

    // Left & Right Sculpted Body Ribbons (hood -> fender -> beltline -> rear haunch)
    ;[-0.82, 0.82].forEach((zSide) => {
      const sideBeltline = [
        [2.05, 0.3, zSide * 0.82],
        [1.75, 0.5, zSide * 0.96],
        [1.15, 0.62, zSide * 1.0],
        [0.4, 0.64, zSide * 0.96],
        [-0.5, 0.68, zSide * 0.98],
        [-1.35, 0.76, zSide * 1.0],
        [-1.98, 0.66, zSide * 0.9],
        [-2.02, 0.32, zSide * 0.84],
      ]
      carGroup.add(makeSplineTube(sideBeltline, 0.013, 0xd4d4d8, 0.85).mesh)

      // Greenhouse / Window Arch
      const windowArch = [
        [0.95, 0.68, zSide * 0.82],
        [0.35, 0.98, zSide * 0.72],
        [-0.25, 1.08, zSide * 0.68],
        [-0.95, 0.96, zSide * 0.72],
        [-1.55, 0.74, zSide * 0.82],
      ]
      carGroup.add(makeSplineTube(windowArch, 0.01, 0xa1a1aa, 0.65).mesh)

      // Lower Rocker / Racing Red Sill Line
      const lowerSill = [
        [2.05, 0.22, zSide * 0.86],
        [1.55, 0.22, zSide * 0.98],
        [0.0, 0.21, zSide * 0.98],
        [-1.55, 0.23, zSide * 0.98],
        [-2.02, 0.28, zSide * 0.88],
      ]
      carGroup.add(makeSplineTube(lowerSill, 0.014, 0xdc2626, 0.95).mesh)
    })

    // Cross-sectional ribs connecting left & right for holographic 3D volume
    const crossRibs = [
      [1.85, 0.52, 0.78],
      [1.15, 0.66, 0.82],
      [0.4, 1.0, 0.58],
      [-0.25, 1.12, 0.56],
      [-1.05, 1.0, 0.6],
      [-1.78, 0.76, 0.74],
    ]
    crossRibs.forEach(([x, y, halfW]) => {
      const pts = [
        [x, y - 0.14, -halfW],
        [x, y, 0],
        [x, y - 0.14, halfW],
      ]
      carGroup.add(makeSplineTube(pts, 0.008, 0x71717a, 0.45, 24).mesh)
    })

    // Headlight & Crimson LED Taillight Lightbars
    ;[-0.62, 0.62].forEach((zPos) => {
      const head = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.04, 0.28),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      )
      head.position.set(2.04, 0.42, zPos)
      head.rotation.y = zPos > 0 ? -0.25 : 0.25
      carGroup.add(head)
    })

    const tailBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.045, 1.56),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    )
    tailBar.position.set(-2.02, 0.62, 0)
    carGroup.add(tailBar)

    // 2. Four Precision Multi-Spoke Alloy Wheels + Red Brake Rotors
    const wheels = []
    const wheelPositions = [
      [1.28, 0.36, 0.86],
      [1.28, 0.36, -0.86],
      [-1.24, 0.36, 0.86],
      [-1.24, 0.36, -0.86],
    ]

    const alloyMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.9,
      roughness: 0.18,
    })
    const redRotorMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.8,
      roughness: 0.25,
      emissive: 0x7f1d1d,
      emissiveIntensity: 0.45,
    })

    wheelPositions.forEach(([wx, wy, wz]) => {
      const wheel = new THREE.Group()
      wheel.position.set(wx, wy, wz)

      const outerTire = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.075, 16, 40),
        new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.7 })
      )
      wheel.add(outerTire)

      const rimRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.02, 12, 36),
        alloyMat
      )
      wheel.add(rimRing)

      const brakeDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.03, 24),
        redRotorMat
      )
      brakeDisc.rotation.x = Math.PI / 2
      wheel.add(brakeDisc)

      for (let s = 0; s < 7; s++) {
        const angle = (s / 7) * Math.PI * 2
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(0.022, 0.44, 0.025),
          alloyMat
        )
        spoke.rotation.z = angle
        wheel.add(spoke)
      }

      carGroup.add(wheel)
      wheels.push(wheel)
    })

    // 3. Wind-Tunnel Airflow Streamlines (flowing over the car)
    const airflowCurves = []
    ;[-0.45, 0, 0.45].forEach((zOff, idx) => {
      const streamPts = [
        [3.4, 0.25 + idx * 0.04, zOff],
        [2.2, 0.48, zOff],
        [1.1, 0.88, zOff],
        [-0.2, 1.32, zOff],
        [-1.5, 1.1, zOff],
        [-3.2, 0.65, zOff],
      ]
      const { curve } = makeSplineTube(streamPts, 0.004, 0xdc2626, 0.28, 72)
      airflowCurves.push(curve)
    })

    // Animated airflow pulse beads riding along the wind-tunnel curves
    const pulseBeads = []
    airflowCurves.forEach((curve, idx) => {
      for (let b = 0; b < 3; b++) {
        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 8, 8),
          new THREE.MeshBasicMaterial({
            color: idx === 1 ? 0xef4444 : 0xf4f4f5,
          })
        )
        stage.add(bead)
        pulseBeads.push({
          mesh: bead,
          curve,
          offset: b * 0.33 + idx * 0.12,
        })
      }
    })

    // 4. Sweeping Red Diagnostic Laser Scan Plane
    const scanRing = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 1.35, 2.3),
      new THREE.MeshBasicMaterial({
        color: 0xdc2626,
        transparent: true,
        opacity: 0.22,
      })
    )
    scanRing.position.y = 0.65
    stage.add(scanRing)

    // Subtle Dark Architectural Floor Grid
    const floorGrid = new THREE.GridHelper(12, 24, 0x27272a, 0x18181b)
    stage.add(floorGrid)

    // Pointer Interaction
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      targetPointer.x = Math.max(-1, Math.min(1, nx))
      targetPointer.y = Math.max(-1, Math.min(1, ny))
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // ResizeObserver
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 640
      const h = container.clientHeight || 480
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro =
      typeof window.ResizeObserver !== 'undefined'
        ? new window.ResizeObserver(handleResize)
        : null
    if (ro) ro.observe(container)

    let animId = 0
    const clock = new THREE.Clock()

    const animate = () => {
      animId = window.requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05

      // Spin alloy wheels smoothly
      wheels.forEach((w) => {
        w.rotation.z -= 0.08
      })

      // Move airflow particles along aerodynamic splines
      pulseBeads.forEach((item) => {
        const t = (elapsed * 0.42 + item.offset) % 1
        item.curve.getPointAt(t, item.mesh.position)
      })

      // Sweep diagnostic laser scan front-to-back
      scanRing.position.x = Math.sin(elapsed * 0.9) * 2.1

      // Smooth pointer orbit + gentle idle drift
      stage.rotation.y =
        -0.42 + currentPointer.x * 0.4 + Math.sin(elapsed * 0.3) * 0.1
      stage.rotation.x = currentPointer.y * 0.1

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      if (ro) ro.disconnect()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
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

export default HeroCarCanvas

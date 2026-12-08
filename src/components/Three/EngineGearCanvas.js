import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Interlocking Precision Gear Core for the Engineering / About section.
 */
const EngineGearCanvas = ({ className = '' }) => {
  const mountRef = useRef(null)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setWebglFailed(true)
      return undefined
    }

    const scene = new THREE.Scene()
    const width = container.clientWidth || 420
    const height = container.clientHeight || 380

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.2, 5.2)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xe2e8f0, 0.7))

    const orangeLight = new THREE.PointLight(0xdc2626, 4.0, 12)
    orangeLight.position.set(2.5, 2.5, 3.5)
    scene.add(orangeLight)

    const cyanLight = new THREE.PointLight(0xe4e4e7, 2.2, 12)
    cyanLight.position.set(-3, -2, 2.5)
    scene.add(cyanLight)

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      metalness: 0.9,
      roughness: 0.22,
    })

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x7f1d1d,
      emissiveIntensity: 0.35,
    })

    const buildGear = (radius, teethCount, thickness, material) => {
      const group = new THREE.Group()
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, radius * 0.16, 16, 48),
        material
      )
      group.add(ring)

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.32, radius * 0.32, thickness * 1.4, 24),
        copperMat
      )
      hub.rotation.x = Math.PI / 2
      group.add(hub)

      for (let i = 0; i < teethCount; i++) {
        const angle = (i / teethCount) * Math.PI * 2
        const tooth = new THREE.Mesh(
          new THREE.BoxGeometry(radius * 0.22, radius * 0.24, thickness),
          material
        )
        tooth.position.x = Math.cos(angle) * (radius + radius * 0.18)
        tooth.position.y = Math.sin(angle) * (radius + radius * 0.18)
        tooth.rotation.z = angle
        group.add(tooth)
      }

      for (let s = 0; s < 4; s++) {
        const angle = (s / 4) * Math.PI * 2
        const spoke = new THREE.Mesh(
          new THREE.BoxGeometry(radius * 1.6, radius * 0.12, thickness * 0.7),
          material
        )
        spoke.rotation.z = angle
        group.add(spoke)
      }

      return group
    }

    const rig = new THREE.Group()
    scene.add(rig)

    const mainGear = buildGear(1.05, 14, 0.22, metalMat)
    mainGear.position.set(-0.35, 0.15, 0)
    rig.add(mainGear)

    const secondaryGear = buildGear(0.68, 10, 0.2, copperMat)
    secondaryGear.position.set(1.25, -0.55, 0.12)
    rig.add(secondaryGear)

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.015, 10, 80),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 })
    )
    haloRing.rotation.x = 1.05
    rig.add(haloRing)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    }
    container.addEventListener('pointermove', onPointerMove, { passive: true })

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 420
      const h = container.clientHeight || 380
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
    const animate = () => {
      animId = window.requestAnimationFrame(animate)
      mainGear.rotation.z += 0.009
      secondaryGear.rotation.z -= 0.0126
      haloRing.rotation.z += 0.005

      rig.rotation.y += (pointer.x * 0.35 - rig.rotation.y) * 0.06
      rig.rotation.x += (-pointer.y * 0.25 - rig.rotation.x) * 0.06

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.cancelAnimationFrame(animId)
      container.removeEventListener('pointermove', onPointerMove)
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

  if (webglFailed) return null
  return <div ref={mountRef} className={className} aria-hidden='true' />
}

export default EngineGearCanvas

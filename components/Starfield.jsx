'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function useCircleTexture() {
  return useMemo(() => {
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    )
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.4, 'rgba(255,255,255,0.6)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
    return new THREE.CanvasTexture(canvas)
  }, [])
}

export default function Starfield() {
  const pointsRef = useRef()
  const circleTex = useCircleTexture()

  const [positions, colors] = useMemo(() => {
    const count = 1600
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const r = 50 + Math.random() * 140
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      const rc = Math.random()
      if (rc < 0.7) {
        col[i * 3] = 0.9
        col[i * 3 + 1] = 0.95
        col[i * 3 + 2] = 1.0
      } else if (rc < 0.9) {
        col[i * 3] = 0.7
        col[i * 3 + 1] = 0.8
        col[i * 3 + 2] = 1.0
      } else {
        col[i * 3] = 1.0
        col[i * 3 + 1] = 0.8
        col[i * 3 + 2] = 1.0
      }
    }
    return [pos, col]
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.006
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={circleTex}
        size={0.95}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.82}
        alphaTest={0.01}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function heartPoint(t, scale = 0.5, yOffset = 1) {
  const x = 16 * Math.pow(Math.sin(t), 3) * scale
  const y =
    (13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)) *
      scale +
    yOffset
  return [x, y]
}

export default function HeartConstellation({ progressRef }) {
  const pointsRef = useRef()
  const linesRef = useRef()
  const groupRef = useRef()

  const data = useMemo(() => {
    const N = 500
    const pStart = new Float32Array(N * 3)
    const pTarget = new Float32Array(N * 3)
    const pColors = new Float32Array(N * 3)

    for (let i = 0; i < N; i++) {
      // random start in sphere
      const r = 18 + Math.random() * 45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pStart[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pStart[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pStart[i * 3 + 2] = r * Math.cos(phi)

      // heart target
      const t = (i / N) * Math.PI * 2
      const [hx, hy] = heartPoint(t)
      pTarget[i * 3] = hx + (Math.random() - 0.5) * 0.3
      pTarget[i * 3 + 1] = hy + (Math.random() - 0.5) * 0.3
      pTarget[i * 3 + 2] = (Math.random() - 0.5) * 2

      // colors
      if (Math.random() < 0.5) {
        pColors[i * 3] = 1.0
        pColors[i * 3 + 1] = 0.4 + Math.random() * 0.4
        pColors[i * 3 + 2] = 0.7 + Math.random() * 0.3
      } else {
        pColors[i * 3] = 1.0
        pColors[i * 3 + 1] = 0.9 + Math.random() * 0.1
        pColors[i * 3 + 2] = 0.95 + Math.random() * 0.05
      }
    }

    // Lines (heart outline)
    const NL = 200
    const lineArr = []
    for (let i = 0; i < NL; i++) {
      const t1 = (i / NL) * Math.PI * 2
      const t2 = ((i + 1) / NL) * Math.PI * 2
      const [x1, y1] = heartPoint(t1)
      const [x2, y2] = heartPoint(t2)
      lineArr.push(x1, y1, 0, x2, y2, 0)
    }

    return {
      pStart,
      pTarget,
      pColors,
      linePositions: new Float32Array(lineArr),
      totalLineVerts: NL * 2,
    }
  }, [])

  const currentPositions = useMemo(
    () => new Float32Array(data.pStart),
    [data.pStart]
  )

  useFrame((state) => {
    const p = progressRef.current
    // easeInOutQuad
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2

    // Points
    if (pointsRef.current) {
      const pos = pointsRef.current.geometry.attributes.position
      const arr = pos.array
      for (let i = 0; i < arr.length; i++) {
        arr[i] = data.pStart[i] + (data.pTarget[i] - data.pStart[i]) * ease
      }
      pos.needsUpdate = true

      // Pulsing brightness when complete
      const pulse =
        0.85 + Math.sin(state.clock.elapsedTime * 2) * 0.15 * Math.max(0, ease - 0.9) * 10
      pointsRef.current.material.opacity = Math.min(1, pulse)
    }

    // Lines (draw-in effect)
    if (linesRef.current) {
      const segCount = Math.floor(ease * 200)
      linesRef.current.geometry.setDrawRange(0, segCount * 2)
      linesRef.current.material.opacity = Math.max(0, (ease - 0.3) * 1.5)
    }

    // Subtle scale pulse
    if (groupRef.current && ease >= 1) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.02
      groupRef.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[currentPositions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[data.pColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.7}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ff77bb"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  )
}
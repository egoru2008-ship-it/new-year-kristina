'use client'

import { useRef, useMemo, useEffect } from 'react'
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
    grad.addColorStop(0.35, 'rgba(255,255,255,0.85)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
    return new THREE.CanvasTexture(canvas)
  }, [])
}

export default function HeartConstellation({ progressRef, burstKey }) {
  const pointsRef = useRef()
  const linesRef = useRef()
  const groupRef = useRef()
  const pulseRef = useRef(0)
  const formedRef = useRef(false)
  const circleTex = useCircleTexture()

  useEffect(() => {
    if (burstKey > 0) pulseRef.current = 1
  }, [burstKey])

  const data = useMemo(() => {
    const N = 440
    const pStart = new Float32Array(N * 3)
    const pTarget = new Float32Array(N * 3)
    const pColors = new Float32Array(N * 3)

    for (let i = 0; i < N; i++) {
      const r = 18 + Math.random() * 45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pStart[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pStart[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pStart[i * 3 + 2] = r * Math.cos(phi)

      const t = (i / N) * Math.PI * 2
      const [hx, hy] = heartPoint(t)
      pTarget[i * 3] = hx + (Math.random() - 0.5) * 0.25
      pTarget[i * 3 + 1] = hy + (Math.random() - 0.5) * 0.25
      pTarget[i * 3 + 2] = (Math.random() - 0.5) * 1.6

      if (Math.random() < 0.55) {
        pColors[i * 3] = 1.0
        pColors[i * 3 + 1] = 0.45 + Math.random() * 0.35
        pColors[i * 3 + 2] = 0.75 + Math.random() * 0.25
      } else {
        pColors[i * 3] = 1.0
        pColors[i * 3 + 1] = 0.9 + Math.random() * 0.1
        pColors[i * 3 + 2] = 0.95 + Math.random() * 0.05
      }
    }

    const NL = 180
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
      lineCount: NL,
    }
  }, [])

  const currentPositions = useMemo(
    () => new Float32Array(data.pStart),
    [data.pStart]
  )

  useFrame((state, delta) => {
    const p = progressRef.current
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2

    if (pulseRef.current > 0) {
      pulseRef.current = Math.max(0, pulseRef.current - delta * 1.8)
    }
    const burstBoost = pulseRef.current * pulseRef.current

    // Пересчитываем позиции только пока идёт сборка сердца
    if (!formedRef.current && pointsRef.current) {
      const pos = pointsRef.current.geometry.attributes.position
      const arr = pos.array
      for (let i = 0; i < arr.length; i++) {
        arr[i] = data.pStart[i] + (data.pTarget[i] - data.pStart[i]) * ease
      }
      pos.needsUpdate = true

      if (linesRef.current) {
        const segCount = Math.floor(ease * data.lineCount)
        linesRef.current.geometry.setDrawRange(0, segCount * 2)
      }

      if (ease >= 1) {
        formedRef.current = true
        if (linesRef.current) {
          linesRef.current.geometry.setDrawRange(0, data.lineCount * 2)
        }
      }
    }

    if (pointsRef.current) {
      const pulse =
        0.8 +
        Math.sin(state.clock.elapsedTime * 2) * 0.12 +
        burstBoost * 0.22
      pointsRef.current.material.opacity = Math.min(1, pulse)
    }

    if (linesRef.current) {
      linesRef.current.material.opacity = Math.min(
        1,
        Math.max(0, (ease - 0.3) * 0.9) + burstBoost * 0.3
      )
    }

    if (groupRef.current && ease >= 1) {
      const beat =
        1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.015 + burstBoost * 0.075
      groupRef.current.scale.setScalar(beat)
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
          map={circleTex}
          size={0.42}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.9}
          alphaTest={0.01}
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
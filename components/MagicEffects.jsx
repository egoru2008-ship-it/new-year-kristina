'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function ShootingStar({ delay = 0, speed = 0.55 }) {
  const meshRef = useRef()
  const state = useRef({ t: -delay, startX: 0, startY: 0, startZ: 0 })

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const s = state.current
    s.t += delta * speed

    const cycle = 5.5
    if (s.t < 0) {
      meshRef.current.visible = false
      return
    }

    const progress = (s.t % cycle) / 1.6
    if (progress > 1) {
      meshRef.current.visible = false
      if (s.t % cycle < delta * speed * 2) {
        s.startX = 14 + Math.random() * 12
        s.startY = 9 + Math.random() * 5
        s.startZ = -8 + Math.random() * 8
      }
      return
    }

    meshRef.current.visible = true
    const x = s.startX - progress * 28
    const y = s.startY - progress * 16
    meshRef.current.position.set(x, y, s.startZ)
    const fade = Math.sin(progress * Math.PI)
    meshRef.current.material.opacity = fade * 0.95
  })

  return (
    <group ref={meshRef} rotation={[0, 0, -0.52]}>
      <mesh>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial
          color="#fff4fb"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 1.4, 0]} scale={[0.6, 14, 0.6]}>
        <coneGeometry args={[0.07, 0.3, 8]} />
        <meshBasicMaterial
          color="#ff8ec7"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function ClickWave({ burstKey }) {
  const ringRef = useRef()
  const progress = useRef(1)

  useFrame((_, delta) => {
    if (!ringRef.current) return
    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + delta * 1.8)
      const p = progress.current
      const scale = 1 + p * 14
      ringRef.current.scale.setScalar(scale)
      ringRef.current.material.opacity = (1 - p) * 0.65
      ringRef.current.visible = true
    } else {
      ringRef.current.visible = false
    }
  })

  useMemo(() => {
    progress.current = 0
  }, [burstKey])

  return (
    <mesh ref={ringRef} position={[0, 1, 0]} visible={false}>
      <ringGeometry args={[0.45, 0.55, 64]} />
      <meshBasicMaterial
        color="#ff9ed2"
        transparent
        opacity={0}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function MagicEffects({ burstKey }) {
  return (
    <>
      {/* Мягкие новогодние искры вокруг сердца */}
      <Sparkles
        count={90}
        scale={[18, 14, 10]}
        position={[0, 1, 0]}
        size={3.2}
        speed={0.35}
        opacity={0.75}
        color="#ff9ed2"
      />
      <Sparkles
        count={50}
        scale={[22, 16, 12]}
        position={[0, 1, -2]}
        size={2.6}
        speed={0.25}
        opacity={0.65}
        color="#ffe2a6"
      />

      <ShootingStar delay={0.8} speed={0.55} />
      <ShootingStar delay={3.1} speed={0.48} />
      <ShootingStar delay={5.4} speed={0.62} />

      <ClickWave burstKey={burstKey} />
    </>
  )
}
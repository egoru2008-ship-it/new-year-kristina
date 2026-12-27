'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function ShootingStar({ delay = 0, speed = 0.55 }) {
  const groupRef = useRef()
  const coreMat = useRef()
  const trailMat = useRef()
  const state = useRef({
    t: -delay,
    startX: 14,
    startY: 10,
    startZ: -6,
  })

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const s = state.current
    s.t += delta * speed

    const cycle = 6.0
    if (s.t < 0) {
      groupRef.current.visible = false
      return
    }

    const local = s.t % cycle
    const progress = local / 1.5
    if (progress > 1) {
      groupRef.current.visible = false
      if (local < delta * speed * 2) {
        s.startX = 14 + Math.random() * 10
        s.startY = 9 + Math.random() * 4
        s.startZ = -8 + Math.random() * 6
      }
      return
    }

    groupRef.current.visible = true
    groupRef.current.position.set(
      s.startX - progress * 28,
      s.startY - progress * 16,
      s.startZ
    )

    const fade = Math.sin(progress * Math.PI)
    if (coreMat.current) coreMat.current.opacity = fade * 0.9
    if (trailMat.current) trailMat.current.opacity = fade * 0.45
  })

  return (
    <group ref={groupRef} rotation={[0, 0, -0.52]} visible={false}>
      <mesh>
        <sphereGeometry args={[0.09, 10, 10]} />
        <meshBasicMaterial
          ref={coreMat}
          color="#fff4fb"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 1.4, 0]} scale={[0.6, 14, 0.6]}>
        <coneGeometry args={[0.07, 0.3, 6]} />
        <meshBasicMaterial
          ref={trailMat}
          color="#ff8ec7"
          transparent
          opacity={0}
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

  useEffect(() => {
    if (burstKey > 0) progress.current = 0
  }, [burstKey])

  useFrame((_, delta) => {
    if (!ringRef.current) return
    if (progress.current < 1) {
      progress.current = Math.min(1, progress.current + delta * 2.0)
      const p = progress.current
      ringRef.current.scale.setScalar(1 + p * 13)
      ringRef.current.material.opacity = (1 - p) * 0.55
      ringRef.current.visible = true
    } else if (ringRef.current.visible) {
      ringRef.current.visible = false
    }
  })

  return (
    <mesh ref={ringRef} position={[0, 1, 0]} visible={false}>
      <ringGeometry args={[0.45, 0.55, 48]} />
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
      <Sparkles
        count={45}
        scale={[16, 12, 8]}
        position={[0, 1, 0]}
        size={2.6}
        speed={0.3}
        opacity={0.7}
        color="#ff9ed2"
      />
      <Sparkles
        count={25}
        scale={[20, 14, 10]}
        position={[0, 1, -2]}
        size={2.2}
        speed={0.22}
        opacity={0.6}
        color="#ffe2a6"
      />

      <ShootingStar delay={1.2} speed={0.55} />
      <ShootingStar delay={4.4} speed={0.48} />

      <ClickWave burstKey={burstKey} />
    </>
  )
}
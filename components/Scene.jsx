'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import HeartConstellation from './HeartConstellation'
import Starfield from './Starfield'
import Nebula from './Nebula'

function CameraRig() {
  useFrame((state) => {
    const { camera, pointer, clock } = state
    const t = clock.elapsedTime

    const targetX = pointer.x * 2.5 + Math.sin(t * 0.15) * 1.5
    const targetY = pointer.y * 2 + Math.cos(t * 0.2) * 1
    const targetZ = 25

    camera.position.x += (targetX - camera.position.x) * 0.02
    camera.position.y += (targetY - camera.position.y) * 0.02
    camera.position.z += (targetZ - camera.position.z) * 0.02
    camera.lookAt(0, 1, 0)
  })
  return null
}

function SceneContent({ onHeartComplete }) {
  const progress = useRef(0)
  const completed = useRef(false)

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (t < 2) {
      progress.current = 0
    } else if (t < 5.5) {
      progress.current = (t - 2) / 3.5
    } else {
      progress.current = 1
      if (!completed.current) {
        completed.current = true
        onHeartComplete?.()
      }
    }
  })

  return (
    <>
      <color attach="background" args={['#000008']} />
      <ambientLight intensity={0.4} />

      <Nebula />
      <Starfield />
      <HeartConstellation progressRef={progress} />
      <CameraRig />

      <EffectComposer>
        <Bloom
          intensity={1.4}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </>
  )
}

export default function Scene({ onHeartComplete }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 25], fov: 60 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
    >
      <SceneContent onHeartComplete={onHeartComplete} />
    </Canvas>
  )
}
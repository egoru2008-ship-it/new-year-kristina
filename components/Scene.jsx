'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import HeartConstellation from './HeartConstellation'
import Starfield from './Starfield'
import Nebula from './Nebula'

function CameraRig() {
  const { size } = useThree()
  const aspect = size.width / size.height
  const isPortrait = aspect < 1

  // На вертикальном экране отодвигаем камеру, чтобы сердце целиком влезало по ширине
  const targetZ = isPortrait
    ? Math.min(44, Math.max(30, 21 / (1.1547 * aspect)))
    : 25

  // На телефоне чуть поднимаем сердце вверх, чтобы снизу было место под текст
  const targetLookY = isPortrait ? -1.8 : 0.5

  useFrame((state) => {
    const { camera, pointer, clock } = state
    const t = clock.elapsedTime

    const parallaxX =
      pointer.x * (isPortrait ? 1.2 : 2.5) + Math.sin(t * 0.15) * (isPortrait ? 0.6 : 1.5)
    const parallaxY =
      pointer.y * (isPortrait ? 0.8 : 1.8) + Math.cos(t * 0.2) * 0.6

    camera.position.x += (parallaxX - camera.position.x) * 0.04
    camera.position.y += (parallaxY - camera.position.y) * 0.04
    camera.position.z += (targetZ - camera.position.z) * 0.05
    camera.lookAt(0, targetLookY, 0)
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
          intensity={1.05}
          luminanceThreshold={0.3}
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
      camera={{ position: [0, 0, 30], fov: 60 }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
    >
      <SceneContent onHeartComplete={onHeartComplete} />
    </Canvas>
  )
}
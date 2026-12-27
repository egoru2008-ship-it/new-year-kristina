'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useState } from 'react'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import HeartConstellation from './HeartConstellation'
import Starfield from './Starfield'
import Nebula from './Nebula'
import MagicEffects from './MagicEffects'

let audioCtx = null

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    if (!audioCtx) audioCtx = new AudioCtx()
    if (audioCtx.state === 'suspended') audioCtx.resume()

    const now = audioCtx.currentTime
    const freqs = [523.25, 659.25, 783.99]

    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq

      gain.gain.setValueAtTime(0.0001, now + i * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.06 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.9)

      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now + i * 0.06)
      osc.stop(now + i * 0.06 + 1.0)
    })
  } catch (e) {
    // ignore
  }
}

function CameraRig() {
  const { size } = useThree()
  const aspect = size.width / size.height
  const isPortrait = aspect < 1

  const targetZ = isPortrait
    ? Math.min(44, Math.max(30, 21 / (1.1547 * aspect)))
    : 25

  const targetLookY = isPortrait ? -1.8 : 0.5

  useFrame((state) => {
    const { camera, pointer, clock } = state
    const t = clock.elapsedTime

    const parallaxX =
      pointer.x * (isPortrait ? 1.0 : 2.2) + Math.sin(t * 0.15) * (isPortrait ? 0.5 : 1.2)
    const parallaxY =
      pointer.y * (isPortrait ? 0.7 : 1.5) + Math.cos(t * 0.2) * 0.5

    camera.position.x += (parallaxX - camera.position.x) * 0.04
    camera.position.y += (parallaxY - camera.position.y) * 0.04
    camera.position.z += (targetZ - camera.position.z) * 0.05
    camera.lookAt(0, targetLookY, 0)
  })

  return null
}

function SceneContent({ onHeartComplete, burstKey }) {
  const progress = useRef(0)
  const completed = useRef(false)
  const { size } = useThree()
  const isMobile = size.width < 768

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
      <HeartConstellation progressRef={progress} burstKey={burstKey} />
      <MagicEffects burstKey={burstKey} />
      <CameraRig />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={isMobile ? 0.8 : 1.0}
          luminanceThreshold={0.32}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
      </EffectComposer>
    </>
  )
}

export default function Scene({ onHeartComplete }) {
  const [burstKey, setBurstKey] = useState(0)
  const lastClick = useRef(0)

  const handlePointerDown = () => {
    const now = performance.now()
    if (now - lastClick.current < 280) return
    lastClick.current = now
    setBurstKey((k) => k + 1)
    playChime()
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 30], fov: 60 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      dpr={[1, 1.5]}
      onPointerDown={handlePointerDown}
    >
      <SceneContent onHeartComplete={onHeartComplete} burstKey={burstKey} />
    </Canvas>
  )
}
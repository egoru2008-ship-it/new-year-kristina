'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Nebula() {
  const materialRef = useRef()

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh scale={500}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
        vertexShader={`
          varying vec3 vPos;
          void main() {
            vPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vPos;
          uniform float uTime;
          void main() {
            vec3 dir = normalize(vPos);
            float n = sin(dir.x * 3.0 + uTime * 0.08) * sin(dir.y * 2.0 + dir.z * 2.5);
            vec3 col = mix(vec3(0.08, 0.0, 0.25), vec3(0.35, 0.0, 0.45), n * 0.5 + 0.5);
            col += vec3(0.05, 0.03, 0.15) * (dir.y * 0.5 + 0.5);
            gl_FragColor = vec4(col, 0.35 + n * 0.1);
          }
        `}
      />
    </mesh>
  )
}
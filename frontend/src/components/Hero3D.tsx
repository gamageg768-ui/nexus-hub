import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MotionValue } from 'framer-motion'

/* Fibonacci (golden-angle) sphere — dotted globe with scroll scrub */
function ParticleGlobe({ scrollProgress }: { scrollProgress?: MotionValue<number> }) {
  const ref   = useRef<THREE.Points>(null)
  const COUNT  = 1800
  const RADIUS = 2.7

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const phi   = Math.acos(-1 + (2 * i) / COUNT)
      const theta = Math.sqrt(COUNT * Math.PI) * phi
      arr[i * 3]     = RADIUS * Math.cos(theta) * Math.sin(phi)
      arr[i * 3 + 1] = RADIUS * Math.sin(theta) * Math.sin(phi)
      arr[i * 3 + 2] = RADIUS * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return

    /* Time-based rotation */
    ref.current.rotation.y = clock.getElapsedTime() * 0.07
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.09) * 0.07

    /* Scroll scrub: expand + fade out as hero leaves viewport */
    const progress = scrollProgress?.get() ?? 0
    ref.current.scale.setScalar(1 + progress * 1.4)
    const mat = ref.current.material as THREE.PointsMaterial
    mat.opacity = 0.72 * Math.max(0, 1 - progress * 2)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#2563eb"
        transparent
        opacity={0.72}
        sizeAttenuation
      />
    </points>
  )
}

/* Subtle orbital rings */
function Ring({ r, tilt, speed }: { r: number; tilt: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.y = clock.getElapsedTime() * speed
  })
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[r, 0.007, 16, 240]} />
      <meshBasicMaterial color="#3b82f6" transparent opacity={0.18} />
    </mesh>
  )
}

export function Hero3DScene({ scrollProgress }: { scrollProgress?: MotionValue<number> }) {
  return (
    <div className="hero-globe-canvas">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ParticleGlobe scrollProgress={scrollProgress} />
        <Ring r={3.18} tilt={0.48}  speed={0.13}  />
        <Ring r={3.56} tilt={-0.28} speed={-0.09} />
        <Ring r={3.86} tilt={0.9}   speed={0.06}  />
      </Canvas>
    </div>
  )
}

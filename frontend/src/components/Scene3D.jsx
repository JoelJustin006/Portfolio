import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import HeroObject from './HeroObject'
import Particles from './Particles'

export default function Scene3D({ lowPower = false }) {
  return (
    <Canvas
      dpr={[1, lowPower ? 1.2 : 2]}
      camera={{ position: [0, 0, 5], fov: 42 }}
      gl={{
        antialias: !lowPower,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} color="#a5b4fc" />
        <directionalLight position={[-4, -2, -3]} intensity={0.7} color="#8b5cf6" />

        <Environment resolution={256}>
          <Lightformer
            position={[0, 4, -8]}
            intensity={1.5}
            color="#6366f1"
            form="rect"
            scale={[10, 10, 1]}
          />
          <Lightformer
            position={[-6, 0, 0]}
            intensity={1.2}
            color="#8b5cf6"
            form="rect"
            scale={[6, 6, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            position={[6, -2, 2]}
            intensity={0.9}
            color="#3b82f6"
            form="rect"
            scale={[6, 6, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </Environment>

        <HeroObject lowPower={lowPower} />
        {!lowPower && <Particles count={36} />}
      </Suspense>
    </Canvas>
  )
}

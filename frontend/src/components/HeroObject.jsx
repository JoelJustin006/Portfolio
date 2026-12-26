import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { heroScroll } from '../animations/scrollState'

export default function HeroObject({ lowPower = false }) {
  const group = useRef()
  const innerRef = useRef()
  const ringOrbit1 = useRef()
  const ringOrbit2 = useRef()

  useFrame((state, delta) => {
    if (!group.current) return

    const p = heroScroll.progress
    const targetY = -p * 1.8
    const targetZ = p * 0.5
    const targetScale = 1 - p * 0.55

    const scrollSmooth = 1 - Math.exp(-6 * delta)
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      targetY,
      scrollSmooth
    )
    group.current.position.z = THREE.MathUtils.lerp(
      group.current.position.z,
      targetZ,
      scrollSmooth
    )
    group.current.scale.setScalar(
      THREE.MathUtils.lerp(group.current.scale.x, targetScale, scrollSmooth)
    )

    const mx = state.pointer.x * 0.3
    const my = state.pointer.y * 0.3
    const mouseSmooth = 1 - Math.exp(-3 * delta)
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mx,
      mouseSmooth
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -my,
      mouseSmooth
    )

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.15
      innerRef.current.rotation.x += delta * 0.05
    }

    if (ringOrbit1.current) ringOrbit1.current.rotation.y += delta * 0.25
    if (ringOrbit2.current) ringOrbit2.current.rotation.y -= delta * 0.15
  })

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.9, 2]} />
          <meshStandardMaterial
            color="#0b0b18"
            metalness={1}
            roughness={0.25}
            envMapIntensity={1.2}
          />
        </mesh>

        {!lowPower && (
          <mesh>
            <sphereGeometry args={[1.35, 40, 40]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.4}
              chromaticAberration={0.35}
              anisotropy={0.2}
              distortion={0.3}
              distortionScale={0.2}
              temporalDistortion={0.1}
              ior={1.4}
              roughness={0.05}
              transmission={1}
              color="#ffffff"
              attenuationColor="#6f5cff"
              attenuationDistance={2.4}
            />
          </mesh>
        )}
      </Float>

      <group ref={ringOrbit1}>
        <mesh rotation={[Math.PI / 2.4, 0, Math.PI / 6]}>
          <torusGeometry args={[1.7, 0.012, 16, 128]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#6366f1"
            emissiveIntensity={1.8}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
      </group>
      <group ref={ringOrbit2}>
        <mesh rotation={[Math.PI / 1.8, Math.PI / 4, 0]}>
          <torusGeometry args={[1.9, 0.008, 16, 128]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={1.6}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  )
}

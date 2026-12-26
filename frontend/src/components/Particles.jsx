import { Sparkles } from '@react-three/drei'

export default function Particles({ count = 40 }) {
  return (
    <>
      <Sparkles
        count={count}
        scale={[12, 8, 8]}
        size={2}
        speed={0.2}
        opacity={0.45}
        color="#a5b4fc"
      />
      <Sparkles
        count={Math.floor(count * 0.6)}
        scale={[10, 6, 6]}
        size={3}
        speed={0.15}
        opacity={0.3}
        color="#c4b5fd"
      />
    </>
  )
}

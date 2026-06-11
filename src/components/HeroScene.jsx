import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Heart, Sparkles as SparklesIcon } from 'lucide-react'
import * as THREE from 'three'

const seededValue = (seed) => {
  const value = Math.sin(seed * 999.91) * 43758.5453
  return value - Math.floor(value)
}

function FloatGroup({
  children,
  floatIntensity = 0.7,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  rotationIntensity = 0.35,
  scale = 1,
  speed = 1,
}) {
  const groupRef = useRef(null)
  const phase = useMemo(() => {
    const seed = position.reduce((total, value, index) => total + value * (index + 1), speed)
    return seededValue(seed) * Math.PI * 2
  }, [position, speed])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const time = clock.elapsedTime * speed + phase
    groupRef.current.position.y = position[1] + Math.sin(time) * 0.12 * floatIntensity
    groupRef.current.rotation.x = rotation[0] + Math.sin(time * 0.8) * 0.16 * rotationIntensity
    groupRef.current.rotation.y = rotation[1] + Math.cos(time * 0.7) * 0.16 * rotationIntensity
    groupRef.current.rotation.z = rotation[2] + Math.sin(time * 0.55) * 0.12 * rotationIntensity
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {children}
    </group>
  )
}

function SparklePoints() {
  const positions = useMemo(() => {
    const values = new Float32Array(42 * 3)
    for (let index = 0; index < 42; index += 1) {
      values[index * 3] = (seededValue(index + 1) - 0.5) * 5.6
      values[index * 3 + 1] = (seededValue(index + 101) - 0.5) * 3.2
      values[index * 3 + 2] = (seededValue(index + 201) - 0.5) * 2.2
    }
    return values
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#d9ab50" size={0.036} sizeAttenuation transparent opacity={0.42} />
    </points>
  )
}

function HeartMesh({ position, scale = 1, color = '#e88fa1' }) {
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, -0.46)
    shape.bezierCurveTo(-0.58, -0.04, -0.7, 0.36, -0.43, 0.6)
    shape.bezierCurveTo(-0.22, 0.78, -0.04, 0.64, 0, 0.48)
    shape.bezierCurveTo(0.04, 0.64, 0.22, 0.78, 0.43, 0.6)
    shape.bezierCurveTo(0.7, 0.36, 0.58, -0.04, 0, -0.46)
    return shape
  }, [])

  return (
    <FloatGroup
      position={position}
      rotation={[0.2, -0.35, 0]}
      scale={scale}
      speed={1.45}
      rotationIntensity={0.35}
      floatIntensity={0.75}
    >
      <mesh>
        <extrudeGeometry
          args={[
            heartShape,
            {
              depth: 0.16,
              bevelEnabled: true,
              bevelSegments: 2,
              bevelSize: 0.02,
              bevelThickness: 0.02,
            },
          ]}
        />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.02} />
      </mesh>
    </FloatGroup>
  )
}

function Balloon({ position, color, scale = 1 }) {
  return (
    <FloatGroup position={position} scale={scale} speed={1.1} rotationIntensity={0.2} floatIntensity={0.9}>
      <mesh>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshStandardMaterial color={color} roughness={0.44} metalness={0.05} />
      </mesh>
      <mesh position={[0, -0.42, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.08, 0.16, 4]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
    </FloatGroup>
  )
}

function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        position: [
          Math.sin(index * 1.7) * 2.6,
          Math.cos(index * 0.9) * 1.25,
          -0.8 + (index % 5) * 0.28,
        ],
        rotation: [0.7, 0, index * 0.55],
        scale: 0.08 + (index % 4) * 0.018,
      })),
    [],
  )

  return (
    <>
      {petals.map((petal, index) => (
        <FloatGroup
          key={index}
          position={petal.position}
          rotation={petal.rotation}
          scale={petal.scale}
          speed={1 + index * 0.02}
          floatIntensity={0.45}
          rotationIntensity={0.35}
        >
          <mesh>
            <circleGeometry args={[1, 18]} />
            <meshStandardMaterial color={index % 2 ? '#f4b7c3' : '#f6d6a7'} side={THREE.DoubleSide} />
          </mesh>
        </FloatGroup>
      ))}
    </>
  )
}

function SceneContent({ pointer }) {
  const groupRef = useRef(null)

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += (pointer.current.x * 0.18 - groupRef.current.rotation.y) * 0.045
    groupRef.current.rotation.x += (-pointer.current.y * 0.11 - groupRef.current.rotation.x) * 0.045
    groupRef.current.position.x += (pointer.current.x * 0.12 - groupRef.current.position.x) * 0.05
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={1.6} />
      <pointLight position={[3.5, 3.5, 4]} intensity={2.2} color="#fff2d1" />
      <pointLight position={[-3, -2, 2]} intensity={1.2} color="#ffd7df" />

      <SparklePoints />
      <HeartMesh position={[0, 0.95, -0.08]} scale={0.72} />
      <HeartMesh position={[-1.7, -0.74, -0.2]} scale={0.32} color="#f4b7c3" />
      <HeartMesh position={[1.72, -0.7, -0.1]} scale={0.3} color="#d9ab50" />
      <Balloon position={[-2.15, 0.86, -0.4]} color="#ffd7df" scale={0.54} />
      <Balloon position={[2.16, 0.88, -0.35]} color="#f7dfad" scale={0.5} />
      <Balloon position={[1.42, -1.08, -0.5]} color="#d7e9dc" scale={0.42} />
      <Petals />
    </group>
  )
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="grid grid-cols-3 gap-5 text-[#c86f82] opacity-35">
        <Heart size={52} fill="currentColor" />
        <SparklesIcon size={44} />
        <Heart size={46} fill="currentColor" />
        <SparklesIcon size={38} />
        <Heart size={68} fill="currentColor" />
        <SparklesIcon size={42} />
      </div>
    </div>
  )
}

function HeroScene({ title, subtitle, prefersReducedMotion }) {
  const pointer = useRef({ x: 0, y: 0 })

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    }
  }

  return (
    <section
      className="relative flex min-h-[88svh] items-center overflow-hidden px-5 py-14 soft-page-gradient"
      onPointerMove={handlePointerMove}
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 opacity-45 md:opacity-55" aria-hidden="true">
        {prefersReducedMotion ? (
          <HeroFallback />
        ) : (
          <Canvas
            camera={{ position: [0, 0, 5.2], fov: 46 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <SceneContent pointer={pointer} />
          </Canvas>
        )}
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-semibold text-[#8b4d57] shadow-sm">
          <SparklesIcon size={16} aria-hidden="true" />
          birthday mode kecil
        </div>

        <h2
          id="hero-title"
          className="max-w-[20rem] text-balance text-3xl font-black leading-[1.1] text-[#392a2d] sm:text-4xl md:max-w-3xl md:text-7xl"
        >
          {title}
        </h2>

        <p className="mt-6 max-w-[20rem] text-balance text-base leading-7 text-[#674b51] md:max-w-2xl md:text-xl md:leading-8">
          {subtitle}
        </p>
      </div>

      <div className="absolute bottom-0 left-1/2 h-px w-4/5 -translate-x-1/2 gold-line" />
    </section>
  )
}

export default HeroScene

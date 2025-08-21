import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial, Float, Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface Scene3DProps {
  currentSection: string
}

// 파티클 시스템 컴포넌트
function Particles() {
  const ref = useRef<THREE.Points>(null!)
  const { size } = useThree()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(5000 * 3)
    
    for (let i = 0; i < 5000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50  
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10
      ref.current.rotation.y -= delta / 15
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={particlesPosition} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

// 플로팅 3D 오브젝트들
function FloatingObjects({ currentSection }: { currentSection: string }) {
  const groupRef = useRef<THREE.Group>(null!)
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5
    }
  })

  const sectionColors: Record<string, string> = {
    hero: '#3b82f6',
    about: '#8b5cf6', 
    skills: '#10b981',
    projects: '#f59e0b',
    contact: '#ef4444'
  }

  return (
    <group ref={groupRef}>
      <Float speed={1} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[0.5, 64, 64]} position={[-3, 2, -2]}>
          <meshStandardMaterial 
            color={sectionColors[currentSection] || '#3b82f6'} 
            transparent 
            opacity={0.6}
            roughness={0.1}
            metalness={0.9}
          />
        </Sphere>
      </Float>
      
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[3, -1, -1]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color={sectionColors[currentSection] || '#8b5cf6'} 
            transparent 
            opacity={0.4}
            wireframe
          />
        </mesh>
      </Float>
      
      <Float speed={0.8} rotationIntensity={0.5} floatIntensity={3}>
        <mesh position={[0, 3, -3]}>
          <torusGeometry args={[1, 0.3, 16, 100]} />
          <meshStandardMaterial 
            color={sectionColors[currentSection] || '#10b981'} 
            transparent 
            opacity={0.5}
            emissive={sectionColors[currentSection] || '#10b981'}
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>
    </group>
  )
}

// 동적 조명 시스템
function DynamicLighting({ currentSection }: { currentSection: string }) {
  const lightRef = useRef<THREE.PointLight>(null!)
  
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime) * 3
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime) * 3
    }
  })

  const lightColors: Record<string, string> = {
    hero: '#3b82f6',
    about: '#8b5cf6',
    skills: '#10b981', 
    projects: '#f59e0b',
    contact: '#ef4444'
  }

  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight 
        ref={lightRef}
        position={[0, 0, 5]} 
        intensity={1}
        color={lightColors[currentSection] || '#ffffff'}
        distance={20}
        decay={2}
      />
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={0.3}
        color="#ffffff"
        castShadow
      />
    </>
  )
}

export default function Scene3D({ currentSection }: Scene3DProps) {
  return (
    <>
      <DynamicLighting currentSection={currentSection} />
      <Particles />
      <FloatingObjects currentSection={currentSection} />
      
      {/* 배경 그라데이션 메쉬 */}
      <mesh position={[0, 0, -10]} scale={[50, 50, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial 
          transparent 
          opacity={0.1}
          color={currentSection === 'hero' ? '#1e3a8a' : '#1a1a1a'}
        />
      </mesh>
    </>
  )
}
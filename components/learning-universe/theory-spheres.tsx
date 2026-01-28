"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { TheoryInfo } from "./types"

export const THEORIES: TheoryInfo[] = [
  {
    id: "klassisk",
    name: "Klassisk betingning",
    color: "#ef4444",
    position: [-2.5, -1.5, -1.5],
    level: 0,
    depth: "mekaniskt",
    description: "Läroprocess baserad på associationer mellan stimuli. Reflexmässigt lärande utan medveten kontroll.",
    keyPoints: ["Pavlovs hundar", "Stimulus-respons koppling", "Ovillkorlig reflex", "Betingad respons"],
    theorists: ["Ivan Pavlov", "John Watson"]
  },
  {
    id: "operant",
    name: "Operant betingning",
    color: "#6b7280",
    position: [-1.5, -1, -1],
    level: 1,
    depth: "dynamiskt",
    description: "Lärande genom konsekvenser. Beteenden förstärks eller försvagas baserat på belöning eller bestraffning.",
    keyPoints: ["Förstärkning", "Bestraffning", "Formning av beteende", "Skinnerbox"],
    theorists: ["B.F. Skinner", "Edward Thorndike"]
  },
  {
    id: "kognitivt",
    name: "Kognitivt lärande",
    color: "#f97316",
    position: [-0.5, -0.5, -0.5],
    level: 1,
    depth: "dialektiskt",
    description: "Lärande som fokuserar på mentala processer. Kunskap konstrueras genom tankeprocesser och problemlösning.",
    keyPoints: ["Scheman", "Kognitiv belastning", "Metakognition", "Informationsbearbetning"],
    theorists: ["Jean Piaget", "Jerome Bruner"]
  },
  {
    id: "verksamhet",
    name: "Verksamhetsteori",
    color: "#facc15",
    position: [0.5, 0.5, 0],
    level: 2,
    depth: "dialektiskt",
    description: "Sociokulturell teori som betonar att lärande är en verksamhet. Man reflekterar över läroprocessen.",
    keyPoints: ["Dialektisk relation", "Zone of proximal development", "Mediering", "Verksamhetsformer"],
    theorists: ["Lev Vygotskij", "Aleksej Leontiev"]
  },
  {
    id: "systemisk",
    name: "Systemisk teori",
    color: "#84cc16",
    position: [1.5, 1, 0.5],
    level: 2,
    depth: "dialektiskt",
    description: "Ser lärande som del av större system. Fokus på relationer och mönster i komplexa sammanhang.",
    keyPoints: ["Helhetsperspektiv", "Feedback-loopar", "Cirkulära samband", "Emergenta egenskaper"],
    theorists: ["Gregory Bateson", "Niklas Luhmann"]
  },
  {
    id: "psykodynamisk",
    name: "Psykodynamisk teori",
    color: "#3b82f6",
    position: [2.5, 1.5, 1],
    level: 3,
    depth: "dialektiskt",
    description: "Betonar omedvetna processer och deras inverkan på lärande. Känslor och motivation spelar central roll.",
    keyPoints: ["Omedvetna processer", "Försvarmekanismer", "Överföring", "Affektiv lärande"],
    theorists: ["Sigmund Freud", "Melanie Klein"]
  },
  {
    id: "existentialistisk",
    name: "Existentialistisk teori",
    color: "#14b8a6",
    position: [3, 2, 1.5],
    level: 3,
    depth: "dialektiskt",
    description: "Fokus på meningsskapande och autentiskt lärande. Individens fria val och ansvar.",
    keyPoints: ["Meningsskapande", "Autenticitet", "Frihet och ansvar", "Existentiell ångest"],
    theorists: ["Jean-Paul Sartre", "Martin Heidegger"]
  }
]

interface TheorySpheresProps {
  activeTheoryId: string | null
}

export function TheorySpheres({ activeTheoryId }: TheorySpheresProps) {
  const activeTheory = THEORIES.find(t => t.id === activeTheoryId)

  return (
    <group>
      {activeTheory && <ActiveTheorySphere theory={activeTheory} />}
    </group>
  )
}

interface TheorySphereProps {
  theory: TheoryInfo
}

function ActiveTheorySphere({ theory }: TheorySphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const outerGlowRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)
  
  const particleCount = 150
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      const r = 0.5 + Math.random() * 0.8
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    return positions
  }, [])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const floatY = Math.sin(time * 0.8) * 0.1
    
    if (meshRef.current) {
      meshRef.current.position.y = theory.position[1] + floatY
      // Pulse effect
      const pulse = 1 + Math.sin(time * 2) * 0.05
      meshRef.current.scale.setScalar(pulse * 1.2)
    }
    
    if (glowRef.current) {
      glowRef.current.position.y = theory.position[1] + floatY
      const glowPulse = 1.8 + Math.sin(time * 1.5) * 0.2
      glowRef.current.scale.setScalar(glowPulse)
      const material = glowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.3 + Math.sin(time * 2) * 0.1
    }
    
    if (outerGlowRef.current) {
      outerGlowRef.current.position.y = theory.position[1] + floatY
      const outerPulse = 2.5 + Math.sin(time * 1.2) * 0.3
      outerGlowRef.current.scale.setScalar(outerPulse)
      const material = outerGlowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.15 + Math.sin(time * 1.5) * 0.05
    }
    
    if (particlesRef.current) {
      particlesRef.current.position.y = theory.position[1] + floatY
      particlesRef.current.rotation.y = time * 0.3
      particlesRef.current.rotation.x = Math.sin(time * 0.15) * 0.2
      const particleScale = 1.5 + Math.sin(time * 0.8) * 0.2
      particlesRef.current.scale.setScalar(particleScale)
    }
  })

  return (
    <group position={[theory.position[0], 0, theory.position[2]]}>
      {/* Core sphere */}
      <mesh
        ref={meshRef}
        position={[0, theory.position[1], 0]}
      >
        <sphereGeometry args={[0.4, 64, 64]} />
        <meshStandardMaterial
          color={theory.color}
          emissive={theory.color}
          emissiveIntensity={1.5}
          roughness={0.05}
          metalness={0.2}
        />
      </mesh>
      
      {/* Inner glow */}
      <mesh
        ref={glowRef}
        position={[0, theory.position[1], 0]}
      >
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial
          color={theory.color}
          transparent
          opacity={0.35}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Outer glow */}
      <mesh
        ref={outerGlowRef}
        position={[0, theory.position[1], 0]}
      >
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial
          color={theory.color}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Particles */}
      <points
        ref={particlesRef}
        position={[0, theory.position[1], 0]}
      >
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={theory.color}
          size={0.06}
          transparent
          opacity={0.85}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      
      {/* Point light at sphere position */}
      <pointLight 
        position={[0, theory.position[1], 0]} 
        color={theory.color} 
        intensity={2} 
        distance={5}
      />
    </group>
  )
}

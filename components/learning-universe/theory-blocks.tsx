"use client"

import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import type { Mesh } from "three"
import type { TheoryInfo } from "./types"

const THEORIES: TheoryInfo[] = [
  // Klassisk betingning (röd) - Mekaniskt lärande
  {
    id: "klassisk-0",
    name: "Klassisk betingning",
    color: "#ef4444",
    position: [-2.5, -2.5, -2],
    level: 0,
    depth: "mekaniskt",
    description: "Läroprocess baserad på associationer mellan stimuli. Reflexmässigt lärande utan medveten kontroll.",
    keyPoints: [
      "Pavlovs hundar",
      "Stimulus-respons koppling",
      "Ovillkorlig reflex",
      "Betingad respons"
    ],
    theorists: ["Ivan Pavlov", "John Watson"]
  },
  {
    id: "klassisk-1",
    name: "Klassisk betingning",
    color: "#ef4444",
    position: [-2.5, -0.5, -0.5],
    level: 1,
    depth: "dialektiskt",
    description: "Läroprocess baserad på associationer mellan stimuli. Reflexmässigt lärande utan medveten kontroll.",
    keyPoints: [
      "Pavlovs hundar",
      "Stimulus-respons koppling",
      "Ovillkorlig reflex",
      "Betingad respons"
    ],
    theorists: ["Ivan Pavlov", "John Watson"]
  },
  // Operant betingning (grå) - Mekaniskt/Dynamiskt
  {
    id: "operant-0",
    name: "Operant betingning",
    color: "#6b7280",
    position: [-1.5, -2.5, -2],
    level: 0,
    depth: "mekaniskt",
    description: "Lärande genom konsekvenser. Beteenden förstärks eller försvagas baserat på belöning eller bestraffning.",
    keyPoints: [
      "Förstärkning",
      "Bestraffning",
      "Formning av beteende",
      "Skinnerbox"
    ],
    theorists: ["B.F. Skinner", "Edward Thorndike"]
  },
  {
    id: "operant-1",
    name: "Operant betingning",
    color: "#6b7280",
    position: [-1.5, -1.5, -1],
    level: 1,
    depth: "dynamiskt",
    description: "Lärande genom konsekvenser. Beteenden förstärks eller försvagas baserat på belöning eller bestraffning.",
    keyPoints: [
      "Förstärkning",
      "Bestraffning",
      "Formning av beteende",
      "Skinnerbox"
    ],
    theorists: ["B.F. Skinner", "Edward Thorndike"]
  },
  // Kognitivt lärande (röd/orange) - Mekaniskt till Dialektiskt
  {
    id: "kognitivt-0",
    name: "Kognitivt lärande",
    color: "#f97316",
    position: [-0.5, -2.5, -2],
    level: 0,
    depth: "mekaniskt",
    description: "Lärande som fokuserar på mentala processer. Kunskap konstrueras genom tankeprocesser och problemlösning.",
    keyPoints: [
      "Scheman",
      "Kognitiv belastning",
      "Metakognition",
      "Informationsbearbetning"
    ],
    theorists: ["Jean Piaget", "Jerome Bruner"]
  },
  {
    id: "kognitivt-1",
    name: "Kognitivt lärande",
    color: "#f97316",
    position: [-0.5, -0.5, -0.5],
    level: 1,
    depth: "dialektiskt",
    description: "Lärande som fokuserar på mentala processer. Kunskap konstrueras genom tankeprocesser och problemlösning.",
    keyPoints: [
      "Scheman",
      "Kognitiv belastning",
      "Metakognition",
      "Informationsbearbetning"
    ],
    theorists: ["Jean Piaget", "Jerome Bruner"]
  },
  // Verksamhetsteori (gul) - Dialektiskt lärande
  {
    id: "verksamhet-0",
    name: "Verksamhetsteori",
    color: "#facc15",
    position: [0.5, -0.5, -0.5],
    level: 1,
    depth: "dialektiskt",
    description: "Sociokulturell teori som betonar att lärande är en verksamhet. Dialektisk relation mellan lärande och utveckling.",
    keyPoints: [
      "Dialektisk relation",
      "Verksamhetsformer: lek, lärande, arbete, konst",
      "Zone of proximal development",
      "Mediering"
    ],
    theorists: ["Lev Vygotskij", "Aleksej Leontiev"]
  },
  {
    id: "verksamhet-1",
    name: "Verksamhetsteori",
    color: "#facc15",
    position: [0.5, 0.5, -0.5],
    level: 2,
    depth: "dialektiskt",
    description: "Sociokulturell teori som betonar att lärande är en verksamhet. Man reflekterar över läroprocessen.",
    keyPoints: [
      "Dialektisk relation mellan tanke och språk",
      "Lärande är en verksamhet",
      "Reflekterar över läroprocessen",
      "Nivå 2 lärande"
    ],
    theorists: ["Lev Vygotskij", "Aleksej Leontiev"]
  },
  // Systemisk teori (grön) - Dynamiskt till Dialektiskt
  {
    id: "systemisk-0",
    name: "Systemisk teori",
    color: "#84cc16",
    position: [1.5, -1.5, -1],
    level: 1,
    depth: "dynamiskt",
    description: "Ser lärande som del av större system. Fokus på relationer och mönster i komplexa sammanhang.",
    keyPoints: [
      "Helhetsperspektiv",
      "Feedback-loopar",
      "Cirkulära samband",
      "Emergenta egenskaper"
    ],
    theorists: ["Gregory Bateson", "Niklas Luhmann"]
  },
  {
    id: "systemisk-1",
    name: "Systemisk teori",
    color: "#84cc16",
    position: [1.5, 0.5, -0.5],
    level: 2,
    depth: "dialektiskt",
    description: "Ser lärande som del av större system. Fokus på relationer och mönster i komplexa sammanhang.",
    keyPoints: [
      "Helhetsperspektiv",
      "Feedback-loopar",
      "Cirkulära samband",
      "Emergenta egenskaper"
    ],
    theorists: ["Gregory Bateson", "Niklas Luhmann"]
  },
  // Psykodynamisk teori (blå) - Dynamiskt till Dialektiskt
  {
    id: "psykodynamisk-0",
    name: "Psykodynamisk teori",
    color: "#2563eb",
    position: [2.5, -1.5, -1],
    level: 1,
    depth: "dynamiskt",
    description: "Betonar omedvetna processer och deras inverkan på lärande. Känslor och motivation spelar central roll.",
    keyPoints: [
      "Omedvetna processer",
      "Försvarmekanismer",
      "Överföring",
      "Affektiv lärande"
    ],
    theorists: ["Sigmund Freud", "Melanie Klein"]
  },
  {
    id: "psykodynamisk-1",
    name: "Psykodynamisk teori",
    color: "#2563eb",
    position: [2.5, 1.5, 0],
    level: 3,
    depth: "dialektiskt",
    description: "Metareflekterande lärande genom psykodynamiskt perspektiv. Personlig kris och förändring.",
    keyPoints: [
      "Metareflektion",
      "Personlig transformation",
      "Djuppsykologisk insikt",
      "Nivå 3 lärande"
    ],
    theorists: ["Sigmund Freud", "Melanie Klein"]
  },
  // Existentialistisk teori (turkos/grön) - Dialektiskt
  {
    id: "existentialistisk-0",
    name: "Existentialistisk teori",
    color: "#10b981",
    position: [2.5, -0.5, -0.5],
    level: 1,
    depth: "dialektiskt",
    description: "Fokus på meningsskapande och autentiskt lärande. Individens fria val och ansvar.",
    keyPoints: [
      "Meningsskapande",
      "Autenticitet",
      "Frihet och ansvar",
      "Existentiell ångest"
    ],
    theorists: ["Jean-Paul Sartre", "Martin Heidegger"]
  },
  {
    id: "existentialistisk-1",
    name: "Existentialistisk teori",
    color: "#10b981",
    position: [2.5, 1.5, 0],
    level: 3,
    depth: "dialektiskt",
    description: "Metareflekterande existentiellt lärande. Reflektion över livets mening och villkor.",
    keyPoints: [
      "Metareflekterande",
      "Livets mening",
      "Transformation",
      "Nivå 3-4 lärande"
    ],
    theorists: ["Jean-Paul Sartre", "Martin Heidegger"]
  },
  // Cyan block for higher levels
  {
    id: "meta-cyan",
    name: "Metareflekterande lärande",
    color: "#06b6d4",
    position: [-1.5, 0.5, 0],
    level: 2,
    depth: "dialektiskt",
    description: "Nivå 3: Reflektion över reflektionen av läroprocessen. Personlig kris kan leda till vision och förändring.",
    keyPoints: [
      "Reflektion över reflektion",
      "Personlig transformation",
      "Vision och förändring",
      "Överskridande moment"
    ]
  }
]

interface TheoryBlocksProps {
  onHover: (theory: TheoryInfo | null) => void
  onSelect: (theory: TheoryInfo | null) => void
}

export function TheoryBlocks({ onHover, onSelect }: TheoryBlocksProps) {
  return (
    <group>
      {THEORIES.map((theory) => (
        <TheoryBlock
          key={theory.id}
          theory={theory}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

interface TheoryBlockProps {
  theory: TheoryInfo
  onHover: (theory: TheoryInfo | null) => void
  onSelect: (theory: TheoryInfo | null) => void
}

function TheoryBlock({ theory, onHover, onSelect }: TheoryBlockProps) {
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((_, delta) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = theory.position[1] + Math.sin(Date.now() * 0.001 + theory.position[0]) * 0.03
      
      // Scale animation on hover
      const targetScale = hovered ? 1.15 : 1
      meshRef.current.scale.lerp(
        { x: targetScale, y: targetScale, z: targetScale },
        delta * 8
      )
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={theory.position}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        onHover(theory)
        document.body.style.cursor = "pointer"
      }}
      onPointerOut={() => {
        setHovered(false)
        onHover(null)
        document.body.style.cursor = "auto"
      }}
      onClick={(e) => {
        e.stopPropagation()
        setClicked(!clicked)
        onSelect(clicked ? null : theory)
      }}
    >
      <boxGeometry args={[0.7, 0.7, 0.7]} />
      <meshStandardMaterial
        color={theory.color}
        emissive={theory.color}
        emissiveIntensity={hovered ? 0.4 : 0.15}
        roughness={0.3}
        metalness={0.2}
        transparent
        opacity={hovered ? 1 : 0.85}
      />
    </mesh>
  )
}

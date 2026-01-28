"use client"

import { useRef } from "react"
import { Line } from "@react-three/drei"
import type { Group } from "three"

export function LearningCube() {
  const groupRef = useRef<Group>(null)

  const size = 6
  const gridDivisions = 6

  // Generate grid lines for the cube
  const gridLines: Array<{ start: [number, number, number]; end: [number, number, number] }> = []

  // Bottom face (XZ plane at Y=0)
  for (let i = 0; i <= gridDivisions; i++) {
    const pos = (i / gridDivisions) * size
    // X direction lines
    gridLines.push({ start: [0, 0, pos], end: [size, 0, pos] })
    // Z direction lines
    gridLines.push({ start: [pos, 0, 0], end: [pos, 0, size] })
  }

  // Back face (XY plane at Z=size)
  for (let i = 0; i <= gridDivisions; i++) {
    const pos = (i / gridDivisions) * size
    // X direction lines
    gridLines.push({ start: [0, pos, size], end: [size, pos, size] })
    // Y direction lines
    gridLines.push({ start: [pos, 0, size], end: [pos, size, size] })
  }

  // Left face (YZ plane at X=0)
  for (let i = 0; i <= gridDivisions; i++) {
    const pos = (i / gridDivisions) * size
    // Y direction lines
    gridLines.push({ start: [0, pos, 0], end: [0, pos, size] })
    // Z direction lines
    gridLines.push({ start: [0, 0, pos], end: [0, size, pos] })
  }

  // Main axes (thicker lines)
  const mainEdges: Array<{ start: [number, number, number]; end: [number, number, number] }> = [
    // Bottom frame
    { start: [0, 0, 0], end: [size, 0, 0] },
    { start: [size, 0, 0], end: [size, 0, size] },
    { start: [0, 0, 0], end: [0, 0, size] },
    { start: [0, 0, size], end: [size, 0, size] },
    // Vertical edges
    { start: [0, 0, size], end: [0, size, size] },
    { start: [size, 0, size], end: [size, size, size] },
    // Top back edge
    { start: [0, size, size], end: [size, size, size] },
    // Left vertical edge
    { start: [0, 0, 0], end: [0, size, 0] },
    // Left top edges
    { start: [0, size, 0], end: [0, size, size] },
  ]

  return (
    <group ref={groupRef} position={[-2.5, -3, -3]}>
      {/* Grid lines */}
      {gridLines.map((line, i) => (
        <Line
          key={`grid-${i}`}
          points={[line.start, line.end]}
          color="#6ea2ff"
          lineWidth={1.2}
          transparent
          opacity={0.85}
        />
      ))}

      {/* Main edges */}
      {mainEdges.map((edge, i) => (
        <Line
          key={`edge-${i}`}
          points={[edge.start, edge.end]}
          color="#cfe1ff"
          lineWidth={2.4}
          transparent
          opacity={1}
        />
      ))}

      {/* Floor plane (semi-transparent with glow effect) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[size / 2, 0.01, size / 2]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial 
          color="#1c2740" 
          transparent 
          opacity={0.75}
          emissive="#2f4c7a"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Back wall */}
      <mesh position={[size / 2, size / 2, size - 0.01]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial 
          color="#151c2e" 
          transparent 
          opacity={0.35}
          emissive="#2f4c7a"
          emissiveIntensity={0.06}
        />
      </mesh>

      {/* Left wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[0.01, size / 2, size / 2]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial 
          color="#151c2e" 
          transparent 
          opacity={0.35}
          emissive="#2f4c7a"
          emissiveIntensity={0.06}
        />
      </mesh>
    </group>
  )
}

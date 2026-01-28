"use client"

import { Text } from "@react-three/drei"

export function AxisLabels() {
  const size = 6
  const offset = -3

  // Y-axis levels (Lärandets vertikalitet)
  const yLabels = ["Nivå 0", "Nivå 1", "Nivå 2", "Nivå 3", "Nivå 4"]

  return (
    <group>
      {/* Y-axis labels (right side) */}
      {yLabels.map((label, i) => (
        <Text
          key={`y-${i}`}
          position={[offset + size + 0.5, offset + (i * size) / 5 + 0.2, offset + size]}
          fontSize={0.25}
          color="#a78bfa"
          anchorX="left"
          anchorY="middle"
          rotation={[0, Math.PI, 0]}
        >
          {label}
        </Text>
      ))}
    </group>
  )
}

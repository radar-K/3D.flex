"use client"

import { cn } from "@/lib/utils"
import type { TheoryInfo } from "./types"
import { DEPTHS, LEVELS } from "./types"

interface InfoPanelProps {
  theory: TheoryInfo | null
  isSelected: boolean
  onClose: () => void
}

export function InfoPanel({ theory, isSelected, onClose: _onClose }: InfoPanelProps) {
  if (!theory) {
    return (
      null
    )
  }

  const levelInfo = LEVELS.find(l => l.level === theory.level)
  const depthInfo = DEPTHS[theory.depth]

  return (
    <div 
      className={cn(
        "absolute top-1/2 right-6 -translate-y-1/2 w-80 min-h-[520px] backdrop-blur-xl border rounded-2xl shadow-2xl overflow-hidden transition-all duration-500",
        isSelected ? "ring-2" : ""
      )}
      style={{
        backgroundColor: `rgba(15, 20, 35, 0.9)`,
        borderColor: isSelected ? theory.color : "rgba(255,255,255,0.1)",
        boxShadow: `0 0 40px ${theory.color}20, 0 25px 50px -12px rgba(0, 0, 0, 0.5)`,
        ...(isSelected && { ringColor: theory.color })
      }}
    >
      {/* Header with glowing effect */}
      <div 
        className="p-5 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${theory.color}20 0%, transparent 60%)` 
        }}
      >
        {/* Glow orb */}
        <div 
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-40"
          style={{ backgroundColor: theory.color }}
        />
        
        <div className="flex items-center gap-3 relative z-10">
          {/* Glowing sphere indicator */}
          <div className="relative">
            <div 
              className="w-5 h-5 rounded-full"
              style={{ 
                backgroundColor: theory.color,
                boxShadow: `0 0 15px ${theory.color}, 0 0 30px ${theory.color}50`
              }}
            />
            <div 
              className="absolute inset-0 rounded-full animate-ping opacity-30"
              style={{ backgroundColor: theory.color }}
            />
          </div>
          <h3 className="font-bold text-white text-lg tracking-tight">{theory.name}</h3>
        </div>
        
        {theory.theorists && (
          <p className="text-xs text-white/50 mt-2 ml-8">
            {theory.theorists.join(" • ")}
          </p>
        )}
      </div>

      <div className="p-5 space-y-4">
        {/* Description */}
        <p className="text-sm text-white/80 leading-relaxed">
          {theory.description}
        </p>

        {/* Level & Depth info */}
        <div className="grid grid-cols-2 gap-3">
          <div 
            className="rounded-xl p-3 border border-white/5"
            style={{ backgroundColor: `${theory.color}10` }}
          >
            <p className="text-xs font-semibold mb-1" style={{ color: theory.color }}>
              {levelInfo?.name}
            </p>
            <p className="text-xs text-white/50 leading-snug">
              {levelInfo?.description.slice(0, 50)}...
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/5">
            <p className="text-xs font-semibold text-accent mb-1">
              {depthInfo.name}
            </p>
            <p className="text-xs text-white/50 leading-snug">
              {depthInfo.description.slice(0, 50)}...
            </p>
          </div>
        </div>

        {/* Key points */}
        <div>
          <p className="text-xs font-semibold text-white/70 mb-2 uppercase tracking-wider">Nyckelbegrepp</p>
          <div className="flex flex-wrap gap-1.5">
            {theory.keyPoints.map((point, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs rounded-full border transition-colors"
                style={{ 
                  borderColor: `${theory.color}30`,
                  backgroundColor: `${theory.color}10`,
                  color: "rgba(255,255,255,0.7)"
                }}
              >
                {point}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

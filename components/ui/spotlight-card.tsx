"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface GlowCardProps {
  children: ReactNode
  className?: string
  glowColor?: "blue" | "purple" | "green" | "red" | "orange"
  customSize?: boolean
  width?: string | number
  height?: string | number
}

// Tuned to Everforest HSL hues
const glowColorMap = {
  green:  { base: 82,  spread: 55 },
  blue:   { base: 175, spread: 50 },
  orange: { base: 38,  spread: 50 },
  purple: { base: 318, spread: 55 },
  red:    { base: 359, spread: 50 },
}

export function GlowCard({
  children,
  className = "",
  glowColor = "green",
  customSize = false,
  width,
  height,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = (e: PointerEvent) => {
      const card = cardRef.current
      if (!card) return
      card.style.setProperty("--x",  e.clientX.toFixed(2))
      card.style.setProperty("--y",  e.clientY.toFixed(2))
      card.style.setProperty("--xp", (e.clientX / window.innerWidth).toFixed(2))
      card.style.setProperty("--yp", (e.clientY / window.innerHeight).toFixed(2))
    }
    document.addEventListener("pointermove", sync)
    return () => document.removeEventListener("pointermove", sync)
  }, [])

  const { base, spread } = glowColorMap[glowColor]

  const inlineStyle: React.CSSProperties & Record<string, string | number> = {
    "--base":             base,
    "--spread":           spread,
    "--radius":           "16",
    "--border":           "2",
    "--backdrop":         "rgba(55,65,69,0.85)",
    "--backup-border":    "rgba(167,192,128,0.12)",
    "--size":             "220",
    "--outer":            "1",
    "--border-size":      "calc(var(--border, 2) * 1px)",
    "--spotlight-size":   "calc(var(--size, 150) * 1px)",
    "--hue":              "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px) calc(var(--y, 0) * 1px),
      hsl(var(--hue,210) calc(var(--saturation,100)*1%) calc(var(--lightness,70)*1%) / var(--bg-spot-opacity,0.08)),
      transparent
    )`,
    backgroundColor:      "var(--backdrop, transparent)",
    backgroundSize:       "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition:   "50% 50%",
    backgroundAttachment: "fixed",
    border:               "var(--border-size) solid var(--backup-border)",
    position:             "relative",
    touchAction:          "none",
    ...(width  !== undefined ? { width:  typeof width  === "number" ? `${width}px`  : width  } : {}),
    ...(height !== undefined ? { height: typeof height === "number" ? `${height}px` : height } : {}),
  }

  return (
    <div
      ref={cardRef}
      data-glow
      style={inlineStyle}
      className={cn(
        !customSize && "w-64 h-80",
        "rounded-2xl relative grid grid-rows-[1fr_auto] shadow-[0_1rem_2rem_-1rem_rgba(0,0,0,0.6)] p-0 backdrop-blur-[5px]",
        className,
      )}
    >
      <div data-glow />
      {children}
    </div>
  )
}

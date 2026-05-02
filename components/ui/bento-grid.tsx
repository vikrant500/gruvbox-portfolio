"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { GlowCard, type GlowCardProps } from "@/components/ui/spotlight-card"

export interface BentoItem {
  title: string
  description: string
  icon: ReactNode
  status?: string
  tags?: string[]
  meta?: string
  colSpan?: number
  hasPersistentHover?: boolean
  glowColor?: GlowCardProps["glowColor"]
  tagStyle?: string
}

interface BentoGridProps {
  items: BentoItem[]
}

export function BentoGrid({ items }: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            "col-span-1",
            item.colSpan === 2 && "md:col-span-2",
          )}
        >
          <GlowCard
            customSize
            glowColor={item.glowColor ?? "green"}
            className="w-full h-full min-h-[220px] p-5 flex flex-col gap-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-dracula-selection/70 group-hover:bg-dracula-selection transition-colors duration-300">
                {item.icon}
              </div>
              {item.status && (
                <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-dracula-selection/60 text-dracula-comment border border-dracula-green/10">
                  {item.status}
                </span>
              )}
            </div>

            {/* Text */}
            <div className="space-y-1.5">
              <h3 className="font-semibold text-dracula-foreground tracking-tight text-[15px]">
                {item.title}
                {item.meta && (
                  <span className="ml-2 text-xs text-dracula-comment font-normal">{item.meta}</span>
                )}
              </h3>
              <p className="text-sm text-dracula-comment leading-snug">{item.description}</p>
            </div>

            {/* Dot-grid pattern (persistent on hasPersistentHover cards) */}
            <div
              className={cn(
                "absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-2xl overflow-hidden",
                item.hasPersistentHover ? "opacity-100" : "opacity-0 group-hover:opacity-100",
              )}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(167,192,128,0.03)_1px,transparent_1px)] bg-[length:5px_5px]" />
            </div>

            {/* Tags / skill pills */}
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                {item.tags.map((tag, j) => (
                  <span
                    key={j}
                    className={cn(
                      "px-2.5 py-1 rounded-full border text-[11px] font-medium transition-all duration-150",
                      item.tagStyle ??
                        "bg-dracula-green/10 border-dracula-green/25 text-dracula-green hover:bg-dracula-green/20",
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </GlowCard>
        </div>
      ))}
    </div>
  )
}

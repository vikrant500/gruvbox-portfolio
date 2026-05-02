"use client"

import React from "react"
import { motion } from "framer-motion"

export interface HighlightItem {
  text: string
  image: string
  name: string
  role: string
  icon: React.ReactNode
}

export const TestimonialsColumn = ({
  className,
  testimonials,
  duration = 10,
}: {
  className?: string
  testimonials: HighlightItem[]
  duration?: number
}) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex flex-col gap-5 pb-5"
      >
        {[...Array(2)].map((_, pass) => (
          <React.Fragment key={pass}>
            {testimonials.map(({ text, image, name, role, icon }, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-dracula-green/20 bg-dracula-current/50 backdrop-blur-sm shadow-lg shadow-dracula-green/5 max-w-xs w-full hover:border-dracula-cyan/40 hover:shadow-dracula-green/15 transition-all duration-300"
              >
                {/* Achievement image */}
                <div className="relative w-full h-28 rounded-xl overflow-hidden mb-4 border border-dracula-green/10">
                  <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dracula-darker/60 to-transparent" />
                </div>

                {/* Description */}
                <p className="text-dracula-foreground/85 text-sm leading-relaxed mb-4">{text}</p>

                {/* Footer */}
                <div className="flex items-center gap-3 pt-3 border-t border-dracula-green/10">
                  <div className="p-2 rounded-full bg-dracula-green/15 border border-dracula-green/25 text-dracula-green flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-dracula-green leading-tight">{name}</div>
                    <div className="text-xs text-dracula-comment leading-tight mt-0.5">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  )
}

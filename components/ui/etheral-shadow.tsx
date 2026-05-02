"use client"

import { useRef, useId, useEffect, type CSSProperties } from "react"
import { animate, useMotionValue, type AnimationPlaybackControls } from "framer-motion"

interface AnimationConfig {
  scale: number
  speed: number
}

interface NoiseConfig {
  opacity: number
  scale: number
}

interface EtherealShadowProps {
  sizing?: "fill" | "stretch"
  color?: string
  animation?: AnimationConfig
  noise?: NoiseConfig
  style?: CSSProperties
  className?: string
}

function mapRange(v: number, fl: number, fh: number, tl: number, th: number): number {
  if (fl === fh) return tl
  return tl + ((v - fl) / (fh - fl)) * (th - tl)
}

export function EtherealShadow({
  sizing = "fill",
  color = "rgba(167, 192, 128, 0.25)",
  animation,
  noise,
  style,
  className,
}: EtherealShadowProps) {
  const rawId = useId().replace(/:/g, "")
  const id = `ethereal-${rawId}`
  const animationEnabled = !!animation && animation.scale > 0
  const feColorMatrixRef = useRef<SVGFEColorMatrixElement>(null)
  const hueMotionValue = useMotionValue(180)
  const hueAnimation = useRef<AnimationPlaybackControls | null>(null)

  const displacementScale = animation ? mapRange(animation.scale, 1, 100, 20, 100) : 0
  const animationDuration = animation ? mapRange(animation.speed, 1, 100, 1000, 50) : 1

  useEffect(() => {
    if (!feColorMatrixRef.current || !animationEnabled) return
    hueAnimation.current?.stop()
    hueMotionValue.set(0)
    hueAnimation.current = animate(hueMotionValue, 360, {
      duration: animationDuration / 25,
      repeat: Infinity,
      repeatType: "loop",
      ease: "linear",
      onUpdate: (v) => {
        feColorMatrixRef.current?.setAttribute("values", String(v))
      },
    })
    return () => hueAnimation.current?.stop()
  }, [animationEnabled, animationDuration, hueMotionValue])

  return (
    <div
      className={className}
      style={{ overflow: "hidden", position: "relative", width: "100%", height: "100%", ...style }}
    >
      <div
        style={{
          position: "absolute",
          inset: -displacementScale,
          filter: animationEnabled ? `url(#${id}) blur(6px)` : "none",
        }}
      >
        {animationEnabled && (
          <svg style={{ position: "absolute", width: 0, height: 0 }}>
            <defs>
              <filter id={id}>
                <feTurbulence
                  result="undulation"
                  numOctaves="2"
                  baseFrequency={`${mapRange(animation!.scale, 0, 100, 0.001, 0.0005)},${mapRange(animation!.scale, 0, 100, 0.004, 0.002)}`}
                  seed="0"
                  type="turbulence"
                />
                <feColorMatrix ref={feColorMatrixRef} in="undulation" type="hueRotate" values="180" />
                <feColorMatrix
                  in="dist"
                  result="circulation"
                  type="matrix"
                  values="4 0 0 0 1  4 0 0 0 1  4 0 0 0 1  1 0 0 0 0"
                />
                <feDisplacementMap in="SourceGraphic" in2="circulation" scale={displacementScale} result="dist" />
                <feDisplacementMap in="dist" in2="undulation" scale={displacementScale} result="output" />
              </filter>
            </defs>
          </svg>
        )}

        <div
          style={{
            backgroundColor: color,
            maskImage: `url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')`,
            maskSize: sizing === "stretch" ? "100% 100%" : "cover",
            maskRepeat: "no-repeat",
            maskPosition: "center",
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      {noise && noise.opacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png")`,
            backgroundSize: noise.scale * 200,
            backgroundRepeat: "repeat",
            opacity: noise.opacity / 2,
          }}
        />
      )}
    </div>
  )
}

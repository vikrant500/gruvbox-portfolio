"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Code, GraduationCap, Briefcase, Award, Target } from "lucide-react"
import { cn } from "@/lib/utils"

const FEATURES = [
  {
    id: "beginning",
    label: "The Beginning",
    subtitle: "My Journey into Tech",
    icon: Code,
    image: "/professional/judge behas.jpeg",
    description:
      "My fascination with technology began at age 11, when I wrote my first line of code in QBasic. What started as curiosity soon became a passion for building seamless, interactive digital experiences.",
  },
  {
    id: "academic",
    label: "Academic Excellence",
    subtitle: "Education & Learning",
    icon: GraduationCap,
    image: "/professional/dean's list.jpeg",
    description:
      "B.Tech. CSE (Honours in IoT) at Manipal University Jaipur with 8.5+ CGPA. Dean's List for Academic Excellence, certified in Data Science and ML by IBM and Google.",
  },
  {
    id: "professional",
    label: "Professional Growth",
    subtitle: "Career Milestones",
    icon: Briefcase,
    image: "/professional/navo pod.png",
    description:
      "Led Sharanya Care's website revamp and HMS integration at Agilus Labs. Built AI-powered projects — Smart Notes, Itadaki Masu, Infinity Gate, and ICARUS.",
  },
  {
    id: "achievements",
    label: "Achievements",
    subtitle: "Milestones & Awards",
    icon: Award,
    image: "/professional/navo award.jpeg",
    description:
      "Dean's List honoree, Vice Chairperson at Indian Summit 2024 (MNIT Jaipur), USG at MUJMUN 11.0, and Top 50 in both SIH 2024 and HackX MUJ out of 250–350+ teams.",
  },
  {
    id: "current",
    label: "Current Focus",
    subtitle: "Present & Future",
    icon: Target,
    image: "/professional/navo pod nc new.png",
    description:
      "Building AI-driven platforms for learning and healthcare. Mentoring and leading technical teams at LITMUS. Pursuing advanced roles in AI, web development, and product engineering.",
  },
]

const AUTO_PLAY_INTERVAL = 4000
const ITEM_HEIGHT = 68

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

export function AboutSection() {
  const [step, setStep] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const currentIndex = ((step % FEATURES.length) + FEATURES.length) % FEATURES.length

  const nextStep = useCallback(() => setStep((s) => s + 1), [])

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + FEATURES.length) % FEATURES.length
    if (diff > 0) setStep((s) => s + diff)
  }

  useEffect(() => {
    if (isPaused) return
    const id = setInterval(nextStep, AUTO_PLAY_INTERVAL)
    return () => clearInterval(id)
  }, [nextStep, isPaused])

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex
    const len = FEATURES.length
    let d = diff
    if (diff > len / 2) d -= len
    if (diff < -len / 2) d += len
    if (d === 0) return "active"
    if (d === -1) return "prev"
    if (d === 1) return "next"
    return "hidden"
  }

  return (
    <section id="about" className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-dracula-green to-dracula-cyan bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg md:text-xl text-dracula-foreground/70">
            My journey, achievements, and passion for technology
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] lg:rounded-[3rem] flex flex-col lg:flex-row min-h-[600px] lg:aspect-video border border-dracula-green/20"
        >

          {/* ── Left panel: scrolling chip list ── */}
          <div
            className="w-full lg:w-[40%] min-h-[320px] md:min-h-[400px] lg:h-full relative z-30 flex flex-col items-start justify-center overflow-hidden px-8 md:px-16 lg:pl-16"
            style={{ backgroundColor: "#A7C080" }}
          >
            {/* Fade top */}
            <div
              className="absolute inset-x-0 top-0 h-14 md:h-20 z-40 pointer-events-none"
              style={{ background: "linear-gradient(to bottom, #A7C080 0%, #A7C08000 100%)" }}
            />
            {/* Fade bottom */}
            <div
              className="absolute inset-x-0 bottom-0 h-14 md:h-20 z-40 pointer-events-none"
              style={{ background: "linear-gradient(to top, #A7C080 0%, #A7C08000 100%)" }}
            />

            <div className="relative w-full h-full flex items-center justify-center lg:justify-start z-20">
              {FEATURES.map((feature, index) => {
                const isActive = index === currentIndex
                const distance = index - currentIndex
                const wrapped = wrap(-(FEATURES.length / 2), FEATURES.length / 2, distance)
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.id}
                    style={{ height: ITEM_HEIGHT, width: "fit-content" }}
                    animate={{
                      y: wrapped * ITEM_HEIGHT,
                      opacity: 1 - Math.abs(wrapped) * 0.25,
                    }}
                    transition={{ type: "spring", stiffness: 90, damping: 22, mass: 1 }}
                    className="absolute flex items-center justify-start"
                  >
                    <button
                      onClick={() => handleChipClick(index)}
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                      className={cn(
                        "relative flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-500 text-left border",
                        isActive
                          ? "bg-dracula-bg text-dracula-green border-dracula-bg z-10 shadow-lg"
                          : "bg-transparent text-dracula-bg/60 border-dracula-bg/25 hover:border-dracula-bg/50 hover:text-dracula-bg/90",
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-[18px] h-[18px] flex-shrink-0 transition-colors duration-500",
                          isActive ? "text-dracula-green" : "text-dracula-bg/50",
                        )}
                      />
                      <span className="font-medium text-sm md:text-[15px] tracking-tight whitespace-nowrap uppercase">
                        {feature.label}
                      </span>
                    </button>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* ── Right panel: stacked image cards ── */}
          <div className="flex-1 min-h-[420px] md:min-h-[520px] lg:h-full relative bg-dracula-current/60 flex items-center justify-center py-14 md:py-20 lg:py-14 px-6 md:px-12 overflow-hidden border-t lg:border-t-0 lg:border-l border-dracula-green/20">
            <div className="relative w-full max-w-[400px] aspect-[4/5] flex items-center justify-center">
              {FEATURES.map((feature, index) => {
                const status = getCardStatus(index)
                const isActive = status === "active"
                const isPrev = status === "prev"
                const isNext = status === "next"

                return (
                  <motion.div
                    key={feature.id}
                    initial={false}
                    animate={{
                      x: isActive ? 0 : isPrev ? -90 : isNext ? 90 : 0,
                      scale: isActive ? 1 : isPrev || isNext ? 0.86 : 0.7,
                      opacity: isActive ? 1 : isPrev || isNext ? 0.35 : 0,
                      rotate: isPrev ? -3 : isNext ? 3 : 0,
                      zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 25, mass: 0.8 }}
                    className="absolute inset-0 rounded-[2rem] overflow-hidden border-4 md:border-[6px] border-dracula-bg bg-dracula-bg origin-center"
                  >
                    <img
                      src={feature.image}
                      alt={feature.label}
                      className={cn(
                        "w-full h-full object-cover transition-all duration-700",
                        isActive ? "grayscale-0 blur-0" : "grayscale blur-[2px] brightness-60",
                      )}
                      draggable={false}
                    />

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.35 }}
                          className="absolute inset-x-0 bottom-0 p-8 pt-28 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end pointer-events-none"
                        >
                          <div className="bg-dracula-bg text-dracula-green px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] w-fit shadow-lg mb-3 border border-dracula-green/30">
                            {String(index + 1).padStart(2, "0")} · {feature.subtitle}
                          </div>
                          <p className="text-dracula-foreground font-normal text-lg md:text-xl leading-snug tracking-tight drop-shadow-md">
                            {feature.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Live dot */}
                    <div className={cn(
                      "absolute top-6 left-6 flex items-center gap-2.5 transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0",
                    )}>
                      <div className="w-2 h-2 rounded-full bg-dracula-green shadow-[0_0_8px_#A7C080]" />
                      <span className="text-dracula-foreground/70 text-[10px] uppercase tracking-[0.3em] font-mono">
                        {feature.label}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-8"
        >
          {[
            { label: "Years Experience", value: "2+", color: "dracula-green" },
            { label: "Projects Completed", value: "15+", color: "dracula-cyan" },
            { label: "Day LeetCode Streak", value: "300+", color: "dracula-yellow" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="backdrop-blur-sm bg-dracula-current/30 border border-dracula-green/20 rounded-2xl text-center hover:border-dracula-green hover:shadow-lg hover:shadow-dracula-green/15 transition-all duration-300 overflow-hidden relative p-4 md:p-6"
            >
              <div className="absolute inset-0 shimmer opacity-0 hover:opacity-100 transition-opacity duration-500" />
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`text-2xl md:text-3xl font-bold text-${stat.color} mb-2 relative z-10`}
              >
                {stat.value}
              </motion.div>
              <p className="text-dracula-foreground/70 text-xs md:text-sm relative z-10">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

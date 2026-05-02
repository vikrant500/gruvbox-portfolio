"use client"

import { motion } from "framer-motion"
import { Code2, Wrench, BookOpen, Package } from "lucide-react"
import { BentoGrid, type BentoItem } from "@/components/ui/bento-grid"

const bentoItems: BentoItem[] = [
  {
    title: "Languages",
    description: "Core programming and query languages",
    icon: <Code2 className="w-4 h-4 text-dracula-green" />,
    status: "9 skills",
    colSpan: 2,
    hasPersistentHover: true,
    glowColor: "green",
    tagStyle: "bg-dracula-green/10 border-dracula-green/25 text-dracula-green hover:bg-dracula-green/20 hover:border-dracula-green/50",
    tags: ["Java", "Python", "C/C++", "SQL (Postgres)", "JavaScript", "TypeScript", "HTML/CSS", "Lua", "Embedded C"],
  },
  {
    title: "Frameworks",
    description: "Web and backend development frameworks",
    icon: <Package className="w-4 h-4 text-dracula-cyan" />,
    status: "4 skills",
    colSpan: 1,
    glowColor: "blue",
    tagStyle: "bg-dracula-cyan/10 border-dracula-cyan/25 text-dracula-cyan hover:bg-dracula-cyan/20 hover:border-dracula-cyan/50",
    tags: ["React", "Node.js", "Django", "FastAPI"],
  },
  {
    title: "Developer Tools",
    description: "Platforms, infrastructure, and dev environments",
    icon: <Wrench className="w-4 h-4 text-dracula-yellow" />,
    status: "13 skills",
    colSpan: 2,
    hasPersistentHover: true,
    glowColor: "orange",
    tagStyle: "bg-dracula-yellow/10 border-dracula-yellow/25 text-dracula-yellow hover:bg-dracula-yellow/20 hover:border-dracula-yellow/50",
    tags: ["Git", "Docker", "Excel", "Jupyter", "MongoDB", "Anaconda", "WSL", "Nvim", "Matlab", "AWS", "LLAMA", "Arduino", "Raspberry Pi"],
  },
  {
    title: "Libraries",
    description: "Data science and machine learning libraries",
    icon: <BookOpen className="w-4 h-4 text-dracula-purple" />,
    status: "6 skills",
    colSpan: 1,
    glowColor: "purple",
    tagStyle: "bg-dracula-purple/10 border-dracula-purple/25 text-dracula-purple hover:bg-dracula-purple/20 hover:border-dracula-purple/50",
    tags: ["Pandas", "NumPy", "Matplotlib", "PyTorch", "scikit-learn", "TensorFlow"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-dracula-green to-dracula-cyan bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <p className="text-lg md:text-xl text-dracula-foreground/70">
            My technical expertise across multiple domains
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
        >
          <BentoGrid items={bentoItems} />
        </motion.div>
      </div>
    </section>
  )
}

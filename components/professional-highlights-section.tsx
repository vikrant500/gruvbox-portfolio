"use client"

import { motion } from "framer-motion"
import { Award, TrendingUp, Users, Sparkles, Target } from "lucide-react"
import { TestimonialsColumn, type HighlightItem } from "@/components/ui/testimonials-columns-1"

const highlights: HighlightItem[] = [
  {
    name: "Accenture",
    role: "Campus Placement",
    image: "/professional/acc-logo.png",
    text: "Secured a campus placement at Accenture, one of the world's leading technology consulting firms.",
    icon: <Users className="w-3.5 h-3.5" />,
  },
  {
    name: "Dean's List",
    role: "Manipal University Jaipur",
    image: "/professional/dean's list.jpeg",
    text: "Earned a place on the Dean's List for Academic Excellence at Manipal University Jaipur.",
    icon: <Award className="w-3.5 h-3.5" />,
  },
  {
    name: "LeetCode 2025 Badge",
    role: "Competitive Programming",
    image: "/professional/leetcode 2025.png",
    text: "Received the prestigious LeetCode yearly 2025 badge, reflecting consistent problem-solving throughout the year.",
    icon: <Award className="w-3.5 h-3.5" />,
  },
  {
    name: "Infosys",
    role: "Campus Placement",
    image: "/professional/infosys-logo.png",
    text: "Secured a campus placement at Infosys, a global leader in next-generation digital services.",
    icon: <Target className="w-3.5 h-3.5" />,
  },
  {
    name: "University Living",
    role: "Full Stack Developer Intern",
    image: "/professional/UL-logo.png",
    text: "Completed an internship at University Living as a Full Stack Developer, building real-world product features.",
    icon: <TrendingUp className="w-3.5 h-3.5" />,
  },
  {
    name: "Inlighn Tech",
    role: "AIML Intern",
    image: "/professional/inlighn-logo.png",
    text: "Completed an internship at Inlighn Tech as an AI/ML intern, working on machine learning pipelines and models.",
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    name: "Navonmesh 2024",
    role: "Event Convenor",
    image: "/professional/navo pod nc new.png",
    text: "Convened Navonmesh 2024, successfully managing 100+ team members and 500+ participants across the event.",
    icon: <Users className="w-3.5 h-3.5" />,
  },
]

const col1 = highlights.slice(0, 3)
const col2 = highlights.slice(3, 6)
const col3 = [highlights[6], highlights[0], highlights[1]]

export function ProfessionalHighlightsSection() {
  return (
    <section className="py-12 md:py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-dracula-green to-dracula-cyan bg-clip-text text-transparent">
            Professional Highlights
          </h2>
          <p className="text-lg md:text-xl text-dracula-foreground/70">Recent achievements and milestones</p>
        </motion.div>

        <div className="flex justify-center gap-5 md:gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[720px] overflow-hidden">
          <TestimonialsColumn testimonials={col1} duration={18} />
          <TestimonialsColumn testimonials={col2} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={15} />
        </div>

      </div>
    </section>
  )
}

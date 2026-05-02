"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Github, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  href: string
  isWebsite: boolean
}

const projects: Project[] = [
  {
    id: "1",
    title: "Terra Nova Global",
    description: "Advisory firm specializing in UAE Golden Visa services for investors, professionals, and families",
    image: "/professional/pro_terra_nova.png",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    href: "https://www.terra-nova.global/",
    isWebsite: true,
  },
  {
    id: "2",
    title: "Sharanya Care Website and HMS",
    description: "Revamped healthcare website with enhanced UI/UX and integrated Hospital Management System",
    image: "/professional/sharanya care.png",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    href: "https://sharanyacare.com/",
    isWebsite: true,
  },
  {
    id: "3",
    title: "Infinity Gate: AI based Visual Novel",
    description: "AI-driven visual novel with unique playthroughs based on user-selected genres and themes",
    image: "/professional/infinity gate.png",
    tags: ["Gemini", "Django", "Python", "React", "Vite", "PostgreSQL"],
    href: "https://github.com/AyanBoii/infinity-gate_engine",
    isWebsite: false,
  },
  {
    id: "4",
    title: "Smart Notes App with Generative AI",
    description: "AI-powered notes app with LaTeX rendering and automated equation solving capabilities",
    image: "/professional/note_ai.png",
    tags: ["Gemini", "FastAPI", "Python", "React", "Vite", "MathJax"],
    href: "https://github.com/vikrant500/SmartNotes_api",
    isWebsite: false,
  },
  {
    id: "5",
    title: "Itadaki Masu: AI Smart Kitchen",
    description: "AI-powered recipe generator with food detection model and locally hosted LLAMA LLM",
    image: "/professional/itadaki masu.jpg",
    tags: ["LLAMA", "Gemini", "FastAPI", "Python", "React", "AWS"],
    href: "https://github.com/AyanBoii/itadaki-masu",
    isWebsite: false,
  },
  {
    id: "6",
    title: "ICARUS: Adaptive Learning Platform",
    description: "Web extension that enhances reading for neurodiverse students with AI-powered features",
    image: "/professional/icarus_image.png",
    tags: ["Gemini", "Python", "React", "Tailwind"],
    href: "https://github.com/vikrant500/Icarus_HackX24",
    isWebsite: false,
  },
]

/* ─────────────────────────────────────
   Photo card
───────────────────────────────────── */
function PhotoCard({
  project,
  className,
  hoveredId,
  onHover,
}: {
  project: Project
  className: string
  hoveredId: string | null
  onHover: (id: string | null) => void
}) {
  const isActive = hoveredId === project.id
  const isDimmed = hoveredId !== null && !isActive

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl cursor-pointer flex-shrink-0 transition-opacity duration-[400ms]",
        className,
        isDimmed ? "opacity-55" : "opacity-100",
      )}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-[filter,transform] duration-500"
        style={{
          filter: isActive ? "grayscale(0) brightness(1)" : "grayscale(1) brightness(0.65)",
          transform: isActive ? "scale(1.04)" : "scale(1)",
        }}
        draggable={false}
      />

      {/* Hover overlay: project number */}
      <div
        className={cn(
          "absolute inset-0 flex items-end p-3 transition-opacity duration-300",
          isActive ? "opacity-100" : "opacity-0",
        )}
        style={{ background: "linear-gradient(to top, rgba(13,26,17,0.75) 0%, transparent 55%)" }}
      >
        <span className="text-[11px] lg:text-[13px] font-bold tracking-widest text-dracula-green/90 uppercase">
          0{project.id}
        </span>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────
   Project row (right-side list)
───────────────────────────────────── */
function ProjectRow({
  project,
  hoveredId,
  onHover,
}: {
  project: Project
  hoveredId: string | null
  onHover: (id: string | null) => void
}) {
  const isActive = hoveredId === project.id
  const isDimmed = hoveredId !== null && !isActive

  return (
    <div
      className={cn(
        "cursor-pointer transition-opacity duration-300",
        isDimmed ? "opacity-45" : "opacity-100",
      )}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Title row */}
      <div className="flex items-center gap-3">
        {/* Animated indicator bar */}
        <span
          className={cn(
            "h-[13px] rounded-[5px] flex-shrink-0 bg-dracula-green transition-all duration-300",
            isActive ? "w-6 opacity-100" : "w-[18px] opacity-25",
          )}
        />

        <span
          className={cn(
            "text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-semibold leading-none tracking-tight transition-colors duration-300",
            isActive ? "text-dracula-foreground" : "text-dracula-foreground/75",
          )}
        >
          {project.title}
        </span>

        {/* Slide-in "Visit" badge */}
        <div
          className={cn(
            "flex items-center ml-1 transition-all duration-200",
            isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none",
          )}
        >
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase border border-dracula-green/30 bg-dracula-green/10 text-dracula-green hover:bg-dracula-green/20 hover:border-dracula-green/60 hover:shadow-[0_0_8px_rgba(167,192,128,0.3)] transition-all duration-150"
          >
            Visit
            {project.isWebsite ? <ExternalLink size={10} /> : <Github size={10} />}
          </a>
        </div>
      </div>

      {/* Tags (styled like the "role" line) */}
      <p className="mt-2 pl-[30px] text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] xl:text-[12px] font-medium uppercase tracking-[0.2em] text-dracula-comment leading-none">
        {project.tags.slice(0, 4).join(" · ")}
        {project.tags.length > 4 && (
          <span className="text-dracula-comment/50"> +{project.tags.length - 4}</span>
        )}
      </p>
    </div>
  )
}

/* ─────────────────────────────────────
   Section
───────────────────────────────────── */
export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [80, -80])

  // Distribute into 3 staggered columns (mirrors TeamShowcase column logic)
  const col1 = projects.filter((_, i) => i % 3 === 0) // 0, 3
  const col2 = projects.filter((_, i) => i % 3 === 1) // 1, 4
  const col3 = projects.filter((_, i) => i % 3 === 2) // 2, 5

  return (
    <section id="projects" ref={containerRef} className="py-12 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-dracula-green to-dracula-cyan bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-lg md:text-xl text-dracula-foreground/70">A showcase of my recent work</p>
        </motion.div>

        {/* Showcase layout — stacked until lg, then side-by-side */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-start gap-10 md:gap-14 lg:gap-16 xl:gap-20 select-none w-full"
        >

          {/* ── Left: staggered image grid ── */}
          <div className="flex gap-3 sm:gap-4 md:gap-5 flex-shrink-0 overflow-x-auto pb-2 lg:pb-0">

            {/* Column 1 — no offset */}
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
              {col1.map((project) => (
                <PhotoCard
                  key={project.id}
                  project={project}
                  className="w-[168px] h-[140px] sm:w-[215px] sm:h-[178px] md:w-[255px] md:h-[211px] lg:w-[210px] lg:h-[174px] xl:w-[252px] xl:h-[209px]"
                  hoveredId={hoveredId}
                  onHover={setHoveredId}
                />
              ))}
            </div>

            {/* Column 2 — offset down ~41% of col-1 height */}
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 mt-[57px] sm:mt-[73px] md:mt-[87px] lg:mt-[71px] xl:mt-[86px]">
              {col2.map((project) => (
                <PhotoCard
                  key={project.id}
                  project={project}
                  className="w-[188px] h-[156px] sm:w-[240px] sm:h-[199px] md:w-[285px] md:h-[236px] lg:w-[234px] lg:h-[194px] xl:w-[281px] xl:h-[233px]"
                  hoveredId={hoveredId}
                  onHover={setHoveredId}
                />
              ))}
            </div>

            {/* Column 3 — offset down ~19% of col-1 height */}
            <div className="flex flex-col gap-3 sm:gap-4 md:gap-5 mt-[27px] sm:mt-[34px] md:mt-[40px] lg:mt-[33px] xl:mt-[40px]">
              {col3.map((project) => (
                <PhotoCard
                  key={project.id}
                  project={project}
                  className="w-[177px] h-[147px] sm:w-[226px] sm:h-[188px] md:w-[269px] md:h-[223px] lg:w-[221px] lg:h-[183px] xl:w-[265px] xl:h-[220px]"
                  hoveredId={hoveredId}
                  onHover={setHoveredId}
                />
              ))}
            </div>

          </div>

          {/* ── Right: project list ── */}
          <div className="grid grid-cols-2 lg:flex lg:flex-col gap-5 md:gap-7 lg:gap-[30px] xl:gap-[36px] pt-0 lg:pt-4 flex-1 w-full">
            {projects.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                hoveredId={hoveredId}
                onHover={setHoveredId}
              />
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}

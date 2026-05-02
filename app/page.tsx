"use client"
import { AnimatePresence } from "framer-motion"
import { ParticleBackground } from "@/components/particle-background"
import { EtherealShadow } from "@/components/ui/etheral-shadow"
import { CinematicHero } from "@/components/ui/cinematic-hero"
import { AboutSection } from "@/components/about-section"
import { ProfessionalHighlightsSection } from "@/components/professional-highlights-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Portfolio() {
  return (
    <AnimatePresence>
      <div className="min-h-screen bg-dracula-bg text-dracula-foreground overflow-x-hidden">
        {/* Ethereal shadow — behind particles, above body bg */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <EtherealShadow
            color="rgba(167, 192, 128, 0.22)"
            animation={{ scale: 65, speed: 72 }}
            noise={{ opacity: 0.28, scale: 1.4 }}
            sizing="fill"
          />
        </div>

        <ParticleBackground />
        <ScrollProgress />

        <main className="relative z-10">
          <CinematicHero />
          <AboutSection />
          <ProfessionalHighlightsSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
      </div>
    </AnimatePresence>
  )
}

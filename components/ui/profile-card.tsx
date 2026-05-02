"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Clock, Copy, Download, Zap, CheckCircle, Github, Linkedin, Twitter, Code2 } from "lucide-react"

interface ProfileCardProps {
  name?: string
  role?: string
  email?: string
  avatarSrc?: string
  statusText?: string
  glowText?: string
  resumeLink?: string
  className?: string
}

const socials = [
  { href: "https://github.com/vikrant500",                    Icon: Github,   color: "dracula-green" },
  { href: "https://www.linkedin.com/in/vikrant-sharma3/",     Icon: Linkedin, color: "dracula-cyan"  },
  { href: "https://x.com/vik_5000",                           Icon: Twitter,  color: "dracula-cyan"  },
  { href: "https://leetcode.com/u/vikr4nt_/",                 Icon: Code2,    color: "dracula-yellow"},
]

export default function ProfileCard({
  name = "Vikrant Sharma",
  role = "Full Stack Developer & AI Engineer",
  email = "500vikrant@gmail.com",
  avatarSrc = "/professional/navo pfp.png",
  statusText = "Open to Opportunities",
  glowText = "Let's Build Something Together",
  resumeLink = "https://drive.google.com/drive/folders/1fZ9n6fuGvmd5OpIhHv2JGFDYwbKwnmb5?usp=sharing",
  className,
}: ProfileCardProps) {
  const [copied, setCopied] = useState(false)

  const timeText = useMemo(() => {
    const now = new Date()
    const h = now.getHours()
    const m = now.getMinutes().toString().padStart(2, "0")
    const hour12 = ((h + 11) % 12) + 1
    const ampm = h >= 12 ? "PM" : "AM"
    return `${hour12}:${m} ${ampm}`
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("relative w-full max-w-xl mx-auto", className)}
    >
      {/* Green glow behind card bottom */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-8 top-[72%] rounded-[28px] shadow-[0_36px_72px_-12px_rgba(167,192,128,0.65)] z-0" />

      {/* Glow label below card */}
      <div className="absolute inset-x-0 -bottom-9 mx-auto w-full z-0 flex items-center justify-center gap-2 py-3 text-sm font-medium text-dracula-green/75">
        <Zap className="h-4 w-4" />
        {glowText}
      </div>

      <Card
        className="relative z-10 mx-auto w-full overflow-visible rounded-[28px] border border-dracula-green/20 text-dracula-foreground shadow-2xl"
        style={{
          background: "radial-gradient(120% 120% at 30% 10%, #2D353B 0%, #1E2326 60%, #191f22 100%)",
        }}
      >
        <CardContent className="p-6 sm:p-8">
          {/* Status row */}
          <div className="mb-6 flex items-center justify-between text-sm text-dracula-foreground/65">
            <div className="group/status flex items-center gap-2 px-3 py-1.5 rounded-full border border-dracula-green/15 bg-dracula-green/5 hover:bg-dracula-green/12 hover:border-dracula-green/40 hover:shadow-[0_0_14px_rgba(167,192,128,0.25)] transition-all duration-300 cursor-default select-none">
              <span className="inline-block h-2 w-2 rounded-full bg-dracula-green animate-pulse group-hover/status:shadow-[0_0_6px_#A7C080]" />
              <span className="text-dracula-foreground/70 group-hover/status:text-dracula-green transition-colors duration-300">{statusText}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="tabular-nums">{timeText}</span>
            </div>
          </div>

          {/* Avatar + name */}
          <div className="flex flex-wrap items-center gap-5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-dracula-green/35">
              <Image
                src={avatarSrc}
                alt={`${name} avatar`}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-xl font-semibold tracking-tight sm:text-2xl text-dracula-foreground">
                {name}
              </h3>
              <p className="mt-0.5 text-sm text-dracula-comment">{role}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              variant="secondary"
              onClick={handleCopy}
              className="h-12 justify-start gap-3 rounded-2xl bg-dracula-selection/50 text-dracula-foreground hover:bg-dracula-selection border border-dracula-green/15 hover:border-dracula-green/35 transition-all duration-200"
            >
              {copied ? <CheckCircle className="h-4 w-4 text-dracula-green" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Email"}
            </Button>

            <Button
              variant="secondary"
              asChild
              className="h-12 justify-start gap-3 rounded-2xl bg-dracula-selection/50 text-dracula-foreground hover:bg-dracula-selection border border-dracula-green/15 hover:border-dracula-green/35 transition-all duration-200"
            >
              <a href={resumeLink} target="_blank" rel="noopener noreferrer">
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          {/* Social links */}
          <div className="mt-5 pt-5 border-t border-dracula-green/10 flex items-center gap-3">
            {socials.map(({ href, Icon, color }) => (
              <motion.a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full bg-dracula-selection/50 border border-${color}/20 hover:border-${color}/60 hover:bg-${color}/15 transition-all duration-200 group`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.92 }}
              >
                <Icon className={`w-4 h-4 text-dracula-foreground/70 group-hover:text-${color} transition-colors duration-200`} />
              </motion.a>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

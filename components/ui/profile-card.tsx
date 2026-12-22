"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ArrowUpRight, Clock, Copy, FileText, Mail, Zap, CheckCircle, Github, Linkedin, Twitter, Code2 } from "lucide-react"
import { toast } from "sonner"

interface ProfileCardProps {
  name?: string
  role?: string
  email?: string
  avatarSrc?: string
  statusText?: string
  glowText?: string
  linkedinLink?: string
  githubLink?: string
  resumeLink?: string
  className?: string
}

const secondaryLinks = [
  { href: "https://x.com/vik_5000", label: "X (Twitter)", Icon: Twitter },
  { href: "https://leetcode.com/u/vikr4nt_/", label: "LeetCode", Icon: Code2 },
]

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dracula-green focus-visible:ring-offset-2 focus-visible:ring-offset-dracula-darker"

const tile =
  "rounded-2xl border border-dracula-green/15 bg-dracula-selection/50 transition-colors duration-200 hover:border-dracula-green/40 hover:bg-dracula-selection"

export default function ProfileCard({
  name = "Vikrant Sharma",
  role = "Full Stack Developer & AI Engineer",
  email = "500vikrant@gmail.com",
  avatarSrc = "/professional/navo pfp.png",
  statusText = "Open to Opportunities",
  glowText = "Let's Build Something Together",
  linkedinLink = "https://www.linkedin.com/in/vikrant-sharma3/",
  githubLink = "https://github.com/vikrant500",
  resumeLink = "https://drive.google.com/drive/folders/1fZ9n6fuGvmd5OpIhHv2JGFDYwbKwnmb5?usp=sharing",
  className,
}: ProfileCardProps) {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current)
  }, [])

  const primaryLinks = [
    { href: linkedinLink, label: "LinkedIn", detail: "vikrant-sharma3", Icon: Linkedin },
    { href: githubLink, label: "GitHub", detail: "vikrant500", Icon: Github },
    { href: resumeLink, label: "Resume", detail: "Google Drive", Icon: FileText },
  ]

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
      if (resetTimer.current) clearTimeout(resetTimer.current)
      resetTimer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`Couldn't copy. My email is ${email}`)
    }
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

          {/* Email */}
          <div className={cn("mt-6 flex flex-col gap-3 p-3 sm:flex-row sm:items-center", tile)}>
            <a href={`mailto:${email}`} className={cn("group flex min-w-0 flex-1 items-center gap-3 rounded-xl p-1", focusRing)}>
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-dracula-green" />
              <span className="min-w-0">
                <span className="block text-sm text-dracula-foreground/70">Email</span>
                <span className="block break-all font-medium group-hover:text-dracula-green transition-colors duration-200">
                  {email}
                </span>
              </span>
            </a>
            <Button
              type="button"
              onClick={handleCopy}
              className={cn(
                "h-11 w-full gap-2 rounded-xl bg-dracula-green font-semibold text-dracula-darker hover:bg-dracula-cyan sm:w-32",
                focusRing,
              )}
            >
              {copied ? <CheckCircle aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy email"}
            </Button>
            <span role="status" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </div>

          {/* LinkedIn, GitHub, resume */}
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {primaryLinks.map(({ href, label, detail, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("group flex h-full items-center gap-3 p-4 sm:flex-col sm:items-start", tile, focusRing)}
                >
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-dracula-green" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1 font-medium group-hover:text-dracula-green transition-colors duration-200">
                      {label}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <span className="block text-sm text-dracula-foreground/70">{detail}</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Other profiles */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 border-t border-dracula-green/10 pt-3">
            {secondaryLinks.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-lg text-sm text-dracula-foreground/70 hover:text-dracula-green transition-colors duration-200",
                  focusRing,
                )}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

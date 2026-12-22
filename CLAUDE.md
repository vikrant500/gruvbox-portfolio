# Portfolio: agent rules

All code here is written by AI. The owner reviews previews and decides; he does not edit code.
Read docs/BRIEF.md before any task.

## Stack and commands
- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, shadcn/ui (Radix),
  Framer Motion and GSAP. Contact form uses EmailJS. No test suite.
- Package manager is pnpm 10 (pnpm-lock.yaml). Never use npm or yarn to install.
  If pnpm is not installed, use `npx pnpm@10 <command>`.
- Install: `pnpm install --frozen-lockfile`. Dev: `pnpm dev`. Build: `pnpm build`. Serve: `pnpm start`.
- Typecheck: `pnpm exec tsc --noEmit`, after a build. The build ignores type errors, so run it
  separately. Known error: components/particle-background.tsx line 19. Add no new ones.
- Lint: `pnpm lint` does not work yet; ESLint is not installed or configured. Say so in reports.
- The build needs NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID and
  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY. If they are missing, set placeholders in the shell for that
  command only; the contact form will not send with them.
- CI (.github/workflows/quality.yml) runs the build, plus a report-only typecheck, on every PR.

## Workflow
1. Plan first. Wait for approval on anything that changes design, structure or dependencies.
2. Never commit to main. One branch and one PR per phase.
3. Verify before saying "done": lint, typecheck, build, then open the site with Playwright,
   screenshot at 375, 768 and 1440 px in light and dark, look at the images, fix problems.
4. Report in plain English: what changed, what to check on the preview, what is unverified.

## Quality bar
- Lighthouse (mobile): 95+ in performance, accessibility, best practices, SEO.
- WCAG 2.2 AA, full keyboard use, respects prefers-reduced-motion.
- No layout shift, no console errors, no broken links.
- One type scale, one spacing scale, colours as tokens.

## Truth
- Never invent projects, metrics, employers, dates or testimonials.
  Missing content: ask, or leave it out.

## Safety
- Never read or commit .env files or secrets.
- Ask before adding a dependency, deleting a page or changing a public URL.

# Prompts, one phase per fresh session (/clear between)

0. Audit (no code): "Audit the repo and the running site: stack, content, design, performance,
   accessibility, SEO. Run Lighthouse. Write docs/AUDIT.md. Change nothing else."
1. Direction: "Using the brief and audit, build 3 clearly different homepage prototypes on
   separate routes. Screenshot each. Don't touch the existing pages."
2. System: "I pick direction N. Write docs/DESIGN.md (type, colour, spacing, motion) and a
   site map with a build plan. No page code yet."
3. Build: "Implement the next section in docs/DESIGN.md. Verify, run design-critic, fix, open a PR."
4. Harden: "Meet every item in the quality bar. Show before and after numbers."
5. Ship: "Check old URLs, metadata, social preview image, sitemap and 404. List anything unverified."

## How to give feedback
Attach a screenshot and say what feels wrong and why. "Hero feels crowded on my phone" beats "make it better".

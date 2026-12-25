# Kartik Kumar — Iron Man–Inspired Data Science Portfolio

A cinematic, recruiter-ready personal portfolio inspired by Iron Man, Tony Stark’s lab, and the JARVIS interface. Built with React, TypeScript, Vite, Tailwind CSS, SVG graphics, and Framer Motion.

## Sections

1. **Hero**: Full-screen command center with interactive 3D-tilt Arc Reactor, rotating titles, optional skippable intro sweep, Overdrive Mode, motion toggle, and automatic `Download Resume` button (displayed only when `/public/Kartik_Kumar_Resume.pdf` is present).
2. **About Me**: Exact résumé introduction plus interactive dashboard cards for education, internship, stack, featured projects, and hackathon highlight.
3. **Education**: Animated vertical timeline for B.Tech (RGPV, 2024–2028, CGPA 7.76), Class 12 (PCM + IT, 2023, 81.4%), and Class 10 (2021, 89%).
4. **Technical Skills**: Six exact categories with accurate icons and filter tabs (no invented skill percentages).
5. **Projects**:
   - **Featured Projects**: Interactive illustrative previews for *AI News Sentiment Impact Analyzer* and *Virex AI: AI-Powered Recruitment System* (Manthan 1.0 finalist among 431 teams). Always visible even if GitHub is unavailable.
   - **All GitHub Repositories**: Paginated loader fetching **all** public repositories for `kARTIK-K30` including forks and archived projects with clear labels, search, filters, sorting, retry, and GitHub profile link on failure.
6. **Internship Experience**: Timeline card for Data Analyst Intern at Skill Nexis (6 Weeks).
7. **Certifications & Achievements**: All 8 résumé entries with year and category filters, custom metallic SVG badges, exact recognition wording, and optional lightbox preview when real certificate files are configured via `src/data/certifications.ts`.
8. **Contact Terminal**: Email Me, Copy Email, GitHub, LinkedIn, optional public phone display toggle, and prefilled `mailto:` message form.

## Updating Before Redeploying

All content lives in clean editable data files under `src/data/`:
- `src/data/profile.ts` (including `showPhonePublicly` toggle)
- `src/data/education.ts`
- `src/data/skills.ts`
- `src/data/projects.ts` (add verified `repoUrl` / `liveUrl` links here)
- `src/data/experience.ts`
- `src/data/certifications.ts` (add actual `fileUrl` PDF/image paths here)

Place your actual resume PDF at `public/Kartik_Kumar_Resume.pdf` so the **Download Resume** button appears automatically.

## Installation & Startup

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Type Check

```bash
npm run build
npm run preview
npm run lint
```

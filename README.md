# Hari Harsha · Portfolio

> A crimson-and-cream portfolio for a Data Science student who builds practical products, explores AI and designs digital experiences.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![GSAP](https://img.shields.io/badge/animation-GSAP-88CE02?logo=greensock&logoColor=111111)](https://gsap.com/) [![License](https://img.shields.io/badge/license-personal-lightgrey)](#license)

[![Hari Harsha’s portfolio home page](public/portfolio-preview.jpg)](https://hariharsha26.github.io/portfolio/)

## The idea

This portfolio turns a personal story into a scroll-led visual experience. A crimson ribbon travels through the page, oversized typography anchors each chapter, and responsive cards bring education, projects and credentials into view.

## What is included

- Hero with portrait, signature, role rotation and smooth-scroll motion
- About section with the verified Internshala AI in Data Science result of **94%**
- Interactive project previews for PromptShield, SnapToSolve and VoteGuard
- 2027 project calendar with coming-soon placeholders
- Journey cards for education, teaching, SkillForge and hackathon experience
- Achievements and Certifications gallery with certificate viewer
- Public Credly badge index grouped by issuer
- 34 tools across six categories. Drag and throw a tool, tap to toss it, or switch to a grouped filter and list view. Reduced motion opens the list by default.
- Coding profiles, phone, WhatsApp and email links, plus an optional Web3Forms contact form
- Responsive mobile menu with keyboard and Escape support
- Reduced-motion layouts for the main interactions
- Compressed PromptShield project video with audio preserved

## Stack

Next.js · React · TypeScript · GSAP · Lenis · Matter.js · Tailwind CSS · Lucide React

## Run it locally

```bash
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3010
```

Open [http://127.0.0.1:3010](http://127.0.0.1:3010).

The intro can be skipped with a click, scroll or key press. Use a fresh tab to see it again.

## Useful commands

```bash
npm run typecheck
npm run build
npm run check:export
```

The build exports a static site under `out/` for GitHub Pages at `/portfolio/`. The deployment checks asset paths, internal anchors, the sitemap and the social preview before uploading the site.

## Contact form

Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the **public form key** from [Web3Forms](https://app.web3forms.com/) in `.env.local` for development and in the GitHub Actions repository variables for Pages. Rebuild after changing it. Without a key, visitors can open a draft in Gmail and send it themselves. Direct contact links are always available. A failed submission keeps the visitor’s draft intact.

## Content and media

- `lib/site.ts` contains the published URL and public profile links.
- `public/portfolio-preview.jpg` is a 1200 × 630 screenshot used for shared links.
- `components/Journey.tsx` contains the editable journey timeline.
- `components/credentials.ts` contains certificates, events and gallery entries.
- `components/credly.ts` contains public Credly badge links.
- `public/media/projects/` contains project screenshots and the PromptShield video.
- `public/media/journey/` contains approved public certificate and event images.
- `public/hari-harsha-resume.pdf` is the résumé download.

Private source folders, planning notes, test recordings and local screenshots are excluded from the repository.

## Links

- [Live portfolio](https://hariharsha26.github.io/portfolio/)
- [Portfolio repository](https://github.com/hariharsha26/portfolio)
- [Older macOS-style portfolio](https://github.com/hariharsha26/macOS-style-portfolio)
- [GitHub](https://github.com/hariharsha26)
- [LinkedIn](https://www.linkedin.com/in/hari-harsha-ummidi-9329a7382/)
- [Credly badges](https://www.credly.com/users/hari-harsha-ummidi.80197d3a/badges/credly)

## License

Personal portfolio source. Please ask before reusing the personal content, portrait, résumé or certificate media.

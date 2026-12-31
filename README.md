# Hari Harsha · macOS-style-portfolio

Run `npm ci` and then `npm run dev -- --hostname 127.0.0.1 --port 3010`. Open [the local preview](http://127.0.0.1:3010). The intro plays once per tab. Click, scroll or press a key to skip it. Open a fresh tab at the root URL to replay the intro.

The preview includes the hero, About, three project galleries, the 2027 calendar, [Journey](http://127.0.0.1:3010/#journey) and [Achievements & Certifications](http://127.0.0.1:3010/#achievements). The Skills and Contact sections still use compact layouts. Email form delivery is pending. Nothing is deployed by these commands.

## Assets

- `public/hari.png` is the current monochrome portrait cutout. Replace with a transparent waist-up portrait at the same path. The current dimensions are 1151 × 1366. Adjust the image position in `app/globals.css` if the pose changes.
- `public/hari-harsha-resume.pdf` is the résumé download. It contains the public contact details approved for the portfolio.
- `components/Signature.tsx` holds the vector signature and stroke masks. The ribbon uses layered SVG paths in `components/Ribbon.tsx`.
- Project screenshots and the supplied PromptShield video live in `public/media/projects/`.
- Update milestones in `components/Journey.tsx`. To replace an icon, use a public image path in the milestone's `image` field and remove its `icon` field. The ELEXCENTRA entry shows this pattern.
- Edit `components/credentials.ts` to change the course score, filters, gallery entries and verification links. The viewer supports multiple images per entry, left and right arrow keys, Escape and full-size image links. Put public copies of certificates and photos in `public/media/journey/`. Keep private letters and source PDFs outside `public`.
- The Badges filter lists the public badge links by issuer. Update the list in `components/credly.ts` when you earn another badge.

Run `npm run typecheck` and `npm run build` to check the production build. The local review video and research notes are excluded from Git.

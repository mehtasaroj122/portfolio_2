# Saroj Mehta Portfolio

Premium developer portfolio for Saroj Kumar Mehta, an Android and web developer and Diploma in Information Technology student from Nepal.

Built from scratch with:

- Next.js 16.2.10
- React 19
- TypeScript
- App Router
- Tailwind CSS 4
- ESLint
- Prettier
- GSAP
- Framer Motion
- Lucide React

## Routes

- `/` - Homepage with loader, hero, featured project, about, skills, journey, education, capabilities, current learning, contact CTA, and footer.
- `/projects` - Project index with honest project status labels.
- `/projects/[slug]` - Dynamic project detail route.
- `/projects/library-management-system` - Main Library Management System case study, statically generated.
- `/contact` - Contact page with privacy-safe demo form behavior.
- `/api/contact` - Server-side contact validation endpoint with honeypot and basic rate limiting.
- `/thank-you` - Privacy-safe success state.
- `/_not-found` - Custom not-found UI via `src/app/not-found.tsx`.
- `/sitemap.xml` - Metadata route.
- `/robots.txt` - Metadata route.
- `/manifest.webmanifest` - Web app manifest.
- `/icon.svg` - SVG favicon using the initials SM.

## Asset Locations

Expected files are wired from:

- `public/images/image.png`
- `public/images/lms.png`
- `public/images/saroj_cv.pdf`
- `public/projects/library-management-system.png`
- `public/documents/saroj_cv.pdf`
- `public/icons/sm.svg`

If an image fails to load, the app shows a polished fallback visual. If a URL is not available, buttons render as disabled fallback UI instead of broken links.

## Content Editing

Most portfolio content is centralized:

- `src/data/profile.ts` - name, role, location, email placeholder, CV path, profile image path.
- `src/data/projects.ts` - project details, case-study content, technologies, links, future improvements.
- `src/data/skills.ts` - skill groups and current learning.
- `src/data/education.ts` - education and journey timeline.
- `src/data/navigation.ts` - navigation links.
- `src/data/socials.ts` - social links and placeholders.
- `src/data/contact.ts` - contact endpoint, email placeholder, and setup note.
- `src/data/services.ts` - honest capabilities and services.
- `src/data/portfolio.ts` - combined editable portfolio data export.
- `src/data/seo.ts` - metadata, canonical URL, Open Graph defaults, Person schema.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run format:check
npm run format
npm run build
npm run start
```

## Validation Completed

The following checks passed:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

Production route probe:

```text
/ -> 200
/projects -> 200
/projects/library-management-system -> 200
/contact -> 200
/thank-you -> 200
/sitemap.xml -> 200
/robots.txt -> 200
/manifest.webmanifest -> 200
/icon.svg -> 200
/images/image.png -> 200
/projects/library-management-system.png -> 200
/documents/saroj_cv.pdf -> 200
/missing-route-check -> 404
/api/contact POST -> 501
```

The `/api/contact` `501` response is intentional until an email provider is configured. The endpoint still validates fields, blocks honeypot submissions, and rate-limits repeated attempts.

## Contact Form Setup

The contact form is server-validated in `src/app/api/contact/route.ts`.

Current behavior:

- Validates name, email, opportunity type, and message length.
- Includes a hidden honeypot field.
- Applies a simple in-memory rate limit.
- Returns setup instructions when delivery is not configured.

To enable production delivery:

1. Set `CONTACT_RECEIVER_EMAIL`.
2. Set `CONTACT_PROVIDER`.
3. Add a server-side email provider integration inside `src/app/api/contact/route.ts`.
4. Keep provider credentials in environment variables only.

## Audit Note

`npm audit` currently reports a moderate advisory from Next.js' nested PostCSS dependency. The only npm-suggested fix is `npm audit fix --force`, which would downgrade Next.js to `9.3.3` and break the requested modern App Router setup. Do not apply that forced downgrade. Re-run `npm update next` when a stable patched Next.js release is available.

## Details Still Needed

- Real email address.
- GitHub URL.
- LinkedIn URL.
- Phone number, if it should be shown.
- Final canonical domain to replace `https://sarojmehta.dev`.
- Confirmed institution name and education dates.
- Live demo URL for the Library Management System, if available.
- Source-code repository URL, if public.
- Any additional real projects with screenshots and scope details.

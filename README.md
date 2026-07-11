# Saroj Mehta Portfolio

Production-ready developer portfolio for **Saroj Kumar Mehta** — **Saroj Mehta**, an **Android & Web Developer** from **Nepal** currently studying **Diploma in Information Technology** at **Manmohan Memorial Polytechnic**.

The portfolio is designed for recruiters, internship providers, clients, and developers. It presents Saroj honestly as a serious emerging developer, with the **Library Management System** as the main case study.

## Main Features

- Premium dark/light/system theme portfolio
- Sticky responsive navigation with mobile menu, focus trap, Escape close, and active-section tracking
- Asymmetric hero with profile image, role, location, CV action, work action, and contact action
- Featured Library Management System case study
- Dynamic project pages via `/projects/[slug]`
- Data-driven skills, education, services, learning, social links, projects, and SEO metadata
- Server-side contact API with validation, honeypot spam protection, and basic rate limiting
- Clear unavailable states for missing email, GitHub, LinkedIn, demo, and source links
- Accessible reduced-motion behavior
- SVG favicon, generated Open Graph image, sitemap, robots file, and web manifest
- Security headers configured in `next.config.ts`
- Playwright and axe smoke tests for routes, navigation, forms, responsiveness, and accessibility

## Technology Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Framer Motion
- Lucide React
- Next.js Image and font optimization
- ESLint
- Prettier
- Playwright
- axe-core Playwright

## Folder Structure

```text
src/
  app/
    api/contact/
    contact/
    projects/[slug]/
    globals.css
    layout.tsx
    manifest.ts
    opengraph-image.tsx
    robots.ts
    sitemap.ts
  components/
    animations/
    forms/
    layout/
    motion/
    projects/
    sections/
    ui/
  data/
  hooks/
  lib/
  types/
  utils/
tests/
  e2e/
public/
  documents/
  icons/
  images/
  projects/
```

## Installation

```bash
npm install
```

Install Playwright browser runtime if needed:

```bash
npx playwright install chromium
```

## Development Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run format:check
npm run format
npm run build
npm run start
npm run test:e2e
```

## Environment Variables

Copy `.env.example` to `.env.local` for local development.

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
CONTACT_RECEIVER_EMAIL=
CONTACT_PROVIDER=
NEXT_PUBLIC_ANALYTICS_ENABLED=false
```

Current contact delivery is intentionally disabled until a real provider is wired on the server.

## Contact Form Configuration

The contact endpoint is located at `src/app/api/contact/route.ts`.

Current behavior:

- Validates name, email, opportunity type, and message length
- Rejects honeypot submissions
- Applies basic in-memory rate limiting
- Returns setup instructions when no provider is configured
- Never displays a false success state when delivery is not configured

To enable production delivery:

1. Add `CONTACT_RECEIVER_EMAIL`
2. Add `CONTACT_PROVIDER`
3. Integrate a provider such as Resend, SendGrid, Postmark, or another server-side email service inside `src/app/api/contact/route.ts`
4. Keep API keys in environment variables only

## Asset Replacement

Primary assets:

- Profile image: `public/images/image.png`
- Library Management System image: `public/projects/library-management-system.png`
- CV: `public/documents/saroj_cv.pdf`
- Favicon/manifest icon: `public/icons/sm.svg`

Legacy copied assets from the initial brief are still available under `public/images/` where applicable.

## Content Editing

Most visible content is centralized:

- `src/data/profile.ts`
- `src/data/projects.ts`
- `src/data/skills.ts`
- `src/data/education.ts`
- `src/data/services.ts`
- `src/data/socials.ts`
- `src/data/contact.ts`
- `src/data/navigation.ts`
- `src/data/seo.ts`

Missing private contact/social values should remain `null` until real values are supplied. The UI will show unavailable states instead of broken links.

## SEO And Metadata

Implemented:

- Unique page titles and descriptions
- Canonical URL support
- Open Graph and Twitter metadata
- Generated `opengraph-image`
- Person schema
- Website schema
- Project schema on project pages
- Sitemap
- Robots file
- SVG favicon
- Web manifest

Update `siteUrl` in `src/data/seo.ts` before deployment.

## Accessibility Features

- Semantic landmarks
- Skip-to-content link
- Keyboard-accessible navigation
- Mobile menu focus trap
- Escape-key menu close
- Visible focus states
- Form labels and live feedback
- Reduced-motion support
- Accessible disabled/unavailable states
- Meaningful alt text
- Automated axe smoke tests

## Performance Considerations

- App Router static generation for public pages
- Next.js font optimization
- Next.js Image optimization
- Reserved image containers to reduce layout shift
- Motion reduced or disabled for reduced-motion users
- Minimal third-party scripts
- Analytics placeholder disabled by default
- Local production smoke result: LCP `244ms`, CLS `0`

Run Lighthouse or WebPageTest after deployment for hosted, throttled metrics.

## Deployment

For Vercel:

1. Push the repository to GitHub or another Git provider
2. Import the project into Vercel
3. Set the production domain
4. Update `siteUrl` in `src/data/seo.ts`
5. Configure contact provider environment variables when ready
6. Run the production build
7. Verify `/`, `/projects`, `/projects/library-management-system`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and `/opengraph-image`

For other Next.js-compatible hosts, use:

```bash
npm install
npm run build
npm run start
```

## Validation

Latest completed checks:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run test:e2e
```

Browser QA currently covers 33 tests across routes, assets, contact validation, navigation, theme persistence, responsive overflow, reduced motion, and axe accessibility smoke checks.

## Known Limitations

- Real email address, GitHub URL, LinkedIn URL, and optional phone number are not supplied yet.
- Contact form delivery is not connected to a provider yet.
- Live demo and public source-code links for the Library Management System are not supplied yet.
- `npm audit` reports a moderate advisory from Next.js’ nested PostCSS dependency. The npm-suggested forced fix would downgrade Next.js to `9.3.3`, so do not apply it. Update Next.js when a stable patched release is available.

## License

No open-source license has been selected yet. Treat this portfolio as all rights reserved until Saroj chooses a license.

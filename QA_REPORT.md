# QA Report

## Summary

Senior QA pass completed for the Saroj Mehta portfolio. The pass covered setup, routes, navigation, responsive layouts, themes, animations, contact validation, accessibility, SEO assets, performance smoke checks, content integrity, and production build behavior.

## Problems Found And Fixed

| Severity | Problem                                                                                                                               | Files affected                                                                                                     | Fix applied                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| High     | Hydration error from the loading screen rendering different initial markup on server and client.                                      | `src/components/layout/loading-screen.tsx`                                                                         | Made the first client render match the server, then show the loader asynchronously after hydration.                 |
| High     | Featured project image layer could intercept clicks on the “View case study” action after anchor scrolling.                           | `src/components/projects/project-card.tsx`, `src/components/ui/asset-image.tsx`                                    | Made non-interactive media pointer-transparent and raised the content column layer.                                 |
| Medium   | Placeholder email and phone values could appear as real contact information.                                                          | `src/data/profile.ts`, `src/data/socials.ts`, `src/components/forms/contact-form.tsx`, `src/app/contact/page.tsx`  | Changed missing private details to `null`, disabled unavailable email actions, and displayed “Not supplied yet.”    |
| Medium   | Saved theme handling could be removed after hydration.                                                                                | `src/components/layout/theme-toggle.tsx`, `src/app/layout.tsx`                                                     | Removed risky pre-hydration root mutation and synced saved theme after mount. System theme still works through CSS. |
| Medium   | Unused starter public SVG assets remained from the scaffold.                                                                          | `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`                 | Removed unused scaffold assets.                                                                                     |
| Medium   | No automated browser coverage existed for routes, navigation, contact validation, responsive overflow, or accessibility smoke checks. | `playwright.config.ts`, `tests/e2e/portfolio.spec.ts`, `package.json`                                              | Added Playwright and axe-based e2e QA coverage.                                                                     |
| Low      | Playwright generated reports polluted formatting checks.                                                                              | `.gitignore`, `.prettierignore`                                                                                    | Ignored `test-results` and `playwright-report`.                                                                     |
| Low      | Screenshot gallery labels used “placeholder” language.                                                                                | `src/data/projects.ts`                                                                                             | Renamed to clearer pending-asset language.                                                                          |
| Low      | Deployment preparation was missing security headers, environment template, generated OG image, and analytics placeholder.             | `next.config.ts`, `.env.example`, `src/app/opengraph-image.tsx`, `src/components/layout/analytics-placeholder.tsx` | Added deployment-ready defaults while keeping analytics disabled.                                                   |

## Tests Performed

- Dependency validation: `npm install`, `npm ls --depth=0`
- TypeScript: `npm run typecheck`
- ESLint: `npm run lint`
- Formatting: `npm run format:check`
- Production build: `npm run build`
- Browser e2e: `npm run test:e2e`
- Accessibility smoke checks with axe on `/`, `/projects`, `/projects/library-management-system`, and `/contact`
- Responsive overflow checks at:
  - `320x568`
  - `375x667`
  - `390x844`
  - `430x932`
  - `768x1024`
  - `1024x768`
  - `1280x720`
  - `1440x900`
  - `1920x1080`
- Contact form checks:
  - empty submission
  - invalid email
  - short message
  - valid form with unconfigured delivery
  - honeypot spam rejection
- Navigation checks:
  - desktop anchor navigation
  - mobile menu open/escape close
  - project case-study link
  - back-to-top
  - CV link
  - theme persistence after refresh
- Console/page-error check across key routes
- Asset checks:
  - `/images/image.png`
  - `/projects/library-management-system.png`
  - `/documents/saroj_cv.pdf`
  - `/icon.svg`
  - `/manifest.webmanifest`
  - `/opengraph-image`
- Security header checks:
  - `X-Content-Type-Options`
  - `X-Frame-Options`
- Content search for stale names, lorem ipsum, fake testimonial claims, and placeholder contact details.

## Performance Smoke Result

Local production smoke test on a `390x844` viewport:

- LCP: `244ms`
- CLS: `0`
- Resource count: `24`
- Next static JS resources: `11`

This is a local smoke measurement, not a lab Lighthouse score from a throttled device.

## Final Results

- `npm run typecheck`: passed
- `npm run lint`: passed
- `npm run format:check`: passed
- `npm run build`: passed
- `npm run test:e2e`: `35 passed`

## Remaining Limitations

- Contact delivery is intentionally not enabled until `CONTACT_RECEIVER_EMAIL`, `CONTACT_PROVIDER`, and a server-side email provider integration are configured.
- Public email, phone, GitHub, and LinkedIn values are still not supplied, so those actions remain unavailable instead of pretending to work.
- `npm audit` reports a moderate advisory from Next.js’ nested PostCSS dependency. The npm-suggested forced fix would downgrade Next.js to `9.3.3`, which would break the requested App Router stack. Wait for a stable patched Next.js release instead of applying the forced downgrade.
- The performance smoke result is local. Run Lighthouse/WebPageTest after deployment for network-throttled, production-hosted metrics.

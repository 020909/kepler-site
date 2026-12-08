# QA report: kyroslabs.tech rebuild

7–8 December 2026, branch `site-rebuild`. Everything below was run, not assumed.

## Automated

| Check | Command | Result |
|---|---|---|
| Unit tests (brand, sync, releases, docs links, forms, form emails, claims) | `npm test` | 17 passed |
| End-to-end, every route at 1440×900 and 390×844 (status 200, no console errors, no horizontal overflow, every image has alt), 404, seven 301 redirects, download links, reduced motion, no WebGL | `npx playwright test` against `next start` | 68 passed |
| Lint | `npm run lint` | clean |
| Production build | `next build` (local) and Vercel preview build | both clean, 54 static pages |
| Design detector | `impeccable detect app components` | no findings |

## Lighthouse (mobile, local `next start`, 2020 Intel MacBook Pro)

| Page | Performance | Accessibility | Best practices | SEO | Observed LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 84 | 100 | 100 | 100 | 200 ms | 0 | 240 ms |
| `/download` | 89 | 100 | 100 | 100 | 120 ms | 0 | 80 ms |
| `/docs` | 90 | 100 | 100 | 100 | 135 ms | 0 | 80 ms |

The plan's target of 95 performance is not met in this lab run. Observed LCP is 120–200 ms; Lighthouse's simulated LCP (3.6–3.8 s) counts the React runtime on its critical path. The remaining blocking time is React hydration and, on `/`, three.js (loaded only after the page's load event). Not re-measured on the Vercel preview, which sits behind Vercel Authentication.

## Downloads

- Both dmgs are public at `github.com/020909/kepler-releases/releases/tag/v0.9.0-beta.1`.
- Downloaded both with curl and ran `shasum -a 256`: they match the app build and the site.
  - arm64 `110b0915…bf3345`, 189,290,673 bytes
  - x64 `7f5fe9cf…2b5f2b`, 197,665,563 bytes
- The e2e suite sends a HEAD request to each asset and checks `content-length` against the bytes on the page.

## Forms and Supabase

- RLS is on for every form table. An anonymous REST read of `Waitlist`, `Contact`, `form_submissions` and `update_subscribers` returns `[]`, and an anonymous delete returns `[]`. The 4 + 1 existing rows are intact.
- `/api/forms` results:

| Request | Status |
|---|---|
| Valid submission | 200 |
| Honeypot filled | 200, nothing stored |
| Invalid fields | 422 with per-field messages |
| 11th request from one IP within a minute | 429 |

- Confirm and unsubscribe links work with a real token. An unknown token returns `?updates=invalid`.
- Re-entering an unsubscribed address now requires a new confirmation (SQL scenario before and after).
- Test rows were deleted afterwards.
- **Not tested:** email delivery. It needs `RESEND_API_KEY` and `NOTIFY_EMAIL` in Vercel.

## Screens

`docs/qa/shots/`: the first screen of `/`, `/product`, `/download`, `/docs`, `/research`, `/pricing`, `/company` and `/contact`, at desktop and mobile sizes.

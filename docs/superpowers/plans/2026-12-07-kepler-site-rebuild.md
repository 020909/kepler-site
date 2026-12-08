# Kepler marketing site rebuild — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (native, this session), with design skills loaded per phase. Steps use `- [ ]`. First execution step copies this file to `docs/superpowers/plans/2026-12-07-kepler-site-rebuild.md` and commits it.

**Goal:** Replace the pre-pivot orange "IDE for physical AI" site with the "Instrument black" Kepler site (16 routes, real downloads, docs, changelog, forms, legal), deployed as a Vercel **preview only**.

**Architecture:** Next 16.4.6 App Router (cacheComponents on), Tailwind 4 `@theme` tokens copied from the app, shadcn + Magic UI components, Geist/Geist Mono. All product facts, docs, stills and release data are pulled from `~/Desktop/kepler-app` by one sync script into `content/` + `public/media/` and committed, because the app repo is private and Vercel can't read it at build. Forms go through one route handler → Supabase security-definer RPC (rate limit + insert) → Resend (when its key exists).

**Tech stack:** next 16.4.6, react 19.3, tailwind 4.3, shadcn (button, input, textarea, select, label, sheet, command, dialog, accordion, separator, sonner), Magic UI (hyper-text, number-ticker, terminal, grid-pattern), motion, three (points only, no r3f), geist, zod, unified/remark-gfm/rehype-slug for docs, vitest, @playwright/test (system Chrome channel), lighthouse via npx.

**Spec:** `docs/research/MARKETING-SITE-RESEARCH.md` (sections 8–11) + user's answers below.

## Context

The live site still sells the old story with Cursor's orange, shows no product, has no download, and its `/privacy` and `/terms` redirect home while it collects emails. The app (0.9.0-beta.1) is monochrome and downloadable. This rebuild makes the site match the product and ships every page complete.

## Decisions already made (user + findings)

| # | Decision |
|---|---|
| 1 | Releases repo: **`020909/kepler-releases`** (public). `kyroslabs` org exists but 020909 isn't a member. Tag `v0.9.0-beta.1`; site links pinned to that tag (not `latest`) so the hash on the page always matches. |
| 2 | Deploy: `vercel deploy` (preview) only. Never `--prod`, never `vercel promote`. Work on branch `site-rebuild`; `main` untouched. Vercel project is CLI-deployed (no git link), so commits never deploy. |
| 3 | Pricing: "Free during beta", no future price. |
| 4 | /company: no photos, no names; reads complete from product facts. |
| 5 | Headline: "Test robot models fairly. Catch the bad episodes. Prove what changed." (first sentence ink, rest mute). |
| 6 | Supabase: approved. Turn on RLS for `Waitlist`/`Contact` with **insert-only** anon policies (keeps the live production forms working until launch, blocks reads). New site uses new RLS-locked tables reached only through security-definer RPCs. No rows deleted. |
| 7 | Resend: user adds `RESEND_API_KEY` + `NOTIFY_EMAIL` to Vercel Preview **last**. Email code ships now, runs only when the key exists; final task is the live email test after the user adds keys. Nothing else blocks on it. |
| 8 | Screens: use the **shipped-build** frames (build `db5aa1c02`, the DMG people download) from `kepler-app/site/stills/` and `docs/design/sota-frames/kepler/{launch,beta-after}/`. The 7 Dec overhaul UI is not in the DMG, so it is not shown. No video loops: the app has no recorder and loops of unshipped UI would mislead; motion comes from the pinned walk-through of real stills and the live robot. |
| 9 | DROID-100 is gone from disk → Fig 02 captions describe exactly what the shipped stills show (read each still before captioning). Oscilloscope trace = real PushT episode from `examples/model-tests/diffusion-vs-vqbet-pusht/audit/a/pusht-10xx.jsonl`. |
| 10 | Robots: Panda (Apache-2.0), Crazyflie 2 (MIT), Unitree G1 (BSD-3, notice kept, no endorsement wording) baked with python `mujoco` 3.4.0 (installed). |
| 11 | No socials, no contact email, no location claims beyond what the app repo states (repo has none): contact = the form. No "Sign in" in the header (the page only works when opened by the app); `/signin` kept and restyled. No analytics (would need a dashboard toggle + privacy text). |
| 12 | App repo is read-only for this work (other agents hold kepler-app on BOARD.md). The release manifest/publish scripts live in the site repo. |

## Global constraints

- Colours exactly per research 8.1 / app tokens: void `#000000`, canvas `#070709`, surface `#111114`, elevated `#15151A`, hairline `rgba(255,255,255,0.06)` / strong `0.12`, ink `#F5F5F7`, body `#BCBDC6`, mute `#87888F`, ash `#636470` (≥18px or non-essential only), focus `#3B82F6`, pass/fail/warn `#59D499`/`#FF6161`/`#FFC533` only inside product data, light sheet `#F2F2F0`. **Zero orange**: `f54e00`, `d04200`, `Archivo` must not appear anywhere outside `docs/research/`.
- Type: Geist display 56/60 w500 −0.035em hero, 32–40 w500 −0.02em sections; body 16/26 (docs 15/24, posts 18/30 max 680px); Geist Mono labels 11–12 w500 uppercase +0.08em; tabular numbers. No serif, no third family.
- Layout: 12-col, 1200 content / 1440 bleed, section padding 96 desktop / 64 mobile, panels 6px radius, pill buttons 40px (primary ink fill / canvas text; secondary 1px hairline-strong + arrow), **no shadows**.
- Motion (research 8.5): nav fade 400ms `cubic-bezier(0.19,1,0.22,1)` 40ms stagger; hero decode 900ms once; robot converge 2.2s, 0.03 rad/s, 3% mouse drift, paused off-screen, 60fps cap; section mask reveal 700ms once at 20%; numbers 800ms; interactions 140ms `cubic-bezier(0.25,1,0.5,1)`; native scroll, no Lenis, no parallax. Everything off under `prefers-reduced-motion`.
- Copy: every product fact traceable to a kepler-app file (cite path in a code comment beside the constant in `content/facts.ts`). No "coming soon", no waitlist, no placeholders, no "private beta". Each product still carries a "Simulation only" badge.
- Budgets: LCP < 2.0s (hero text is LCP), CLS < 0.02, first-load JS < 180KB, Lighthouse perf & a11y ≥ 95 on Home/Download/Docs (mobile). Point cloud lazy after idle.
- Never: push `main`, `vercel --prod`, spend money, print secrets, write the user's email into code (notification address is env only).
- Read the relevant `node_modules/next/dist/docs/01-app/...` guide before each new API (fonts, metadata/OG, route handlers, redirects, mdx not used, caching with cacheComponents, `useSearchParams` needs Suspense).

## Review focus (failure modes no happy-path test covers)

1. **Wrong download facts** — page bytes/hash/URL drift from the actual DMG → `tests/releases.test.ts` compares `content/releases.json` to `kepler-app/dist/*.sha256` and file sizes; e2e HEADs each GitHub asset and checks `content-length` = bytes.
2. **Abuse of forms** — spam/bursts/oversized payloads → schema caps lengths, honeypot rejects silently (200, no insert), RPC refuses >10 per IP-hash per minute (429); test the 11th request.
3. **Dead links after the move** — old `/blog/*`, `/apply`, `/updates`, intra-docs `.md` links → redirects test + docs link-resolution test.
4. **Reduced motion / no WebGL / slow device** — hero must render text + static robot or nothing broken; e2e with `reducedMotion: 'reduce'` and with WebGL disabled asserts no console errors and the hero CTA visible.
5. **Mobile 390px** — nav sheet, product sub-nav, tables and terminal must not overflow horizontally → e2e asserts `scrollWidth <= innerWidth` on every route at 390.

---

## File structure (new / changed)

```
scripts/sync-app.mjs          # copies facts/docs/stills/changelog from kepler-app → content/, public/media/
scripts/bake-robots.py        # MJCF → points (Int16 xyz) public/media/robots/{panda,cf2,g1}.bin
scripts/publish-release.mjs   # gh release create on 020909/kepler-releases + writes content/releases.json
content/releases.json         # version, date, commit, min macOS, assets[{arch,file,bytes,sha256,url}], notes[]
content/facts.ts              # typed constants (formats, runtimes, limits) each with source path comment
content/docs/*.md             # 7 app docs, copied verbatim
content/trace-pusht.json      # one real episode trace
content/posts.ts              # research post registry (slug,title,date,category,readMinutes,description)
app/globals.css               # new @theme tokens
app/layout.tsx                # Geist, header, footer, metadata base
components/site/{Header,Footer,Wordmark,MobileNav,Button,Eyebrow,SpecTable,Figure,SimBadge,Section,Reveal}.tsx
components/hero/{HeroRobot.tsx (client, lazy), robot-shader.ts, DecodeHeadline.tsx}
components/home/*.tsx         # one file per home section
components/ui/*               # shadcn + magicui generated
lib/{releases.ts,docs.ts,forms.ts,rate.ts,email.ts,arch.ts}
app/(routes): page, product, download, changelog(+rss.xml), docs/[[...slug]], research(+[slug], rss.xml),
              pricing, company, careers, contact, privacy, terms, security, signin, not-found
app/api/forms/route.ts, app/updates/confirm/route.ts, app/updates/unsubscribe/route.ts
supabase/migrations/2026120701_forms.sql
tests/*.test.ts (vitest), e2e/*.spec.ts (playwright), DESIGN.md, public/media/CREDITS.md
```
Delete: `DESIGN-cursor.md`, `components/ui/sonar-grid.tsx`, `components/BackLink.tsx`, `app/_fonts/Archivo-Regular.ttf`, `app/apply`, `app/updates/page.tsx`, `app/blog` (moved), `app/api/{waitlist,contact}`, `data/`, unused `public/*.svg`.

---

## Phase 0 — Foundations

### Task 0.1: Branch, board, plan copy, tooling
- [ ] `git switch -c site-rebuild`; copy plan to `docs/superpowers/plans/`; commit with `docs/research/` and `app/signin/` (currently untracked).
- [ ] Brain vault: claim "Kepler site rebuild" in BOARD.md Doing (floor: kepler-site), STANDUP start line.
- [ ] Add devDeps vitest, @playwright/test, (check `npx playwright --version`; use `channel: 'chrome'`). Scripts: `test`, `e2e`, `sync`, `check` (= lint + tsc + test).
- [ ] Commit.

### Task 0.2: Tokens, fonts, no-orange guard
- **Files:** `app/globals.css`, `app/layout.tsx`, `tests/no-orange.test.ts`, `DESIGN.md`
- [ ] Test `no-orange`: walks `app/ components/ lib/ content/ public/` (text files) and asserts no match for `/f54e00|d04200|archivo/i`. Run → FAIL.
- [ ] Load impeccable (direction + craft floor) and design-taste-frontend; then replace `@theme` with the Global-constraints tokens (`--color-void`, `canvas`, `surface`, `elevated`, `hairline`, `hairline-strong`, `ink`, `body`, `mute`, `ash`, `focus`, `pass`, `fail`, `warn`, `sheet`), type scale, `::selection` ink-on-canvas inverse, `:focus-visible` 2px `#3B82F6`. Geist via `geist` package per Next font doc. Remove SonarGrid, Archivo.
- [ ] Write `DESIGN.md` (tokens, type, motion values, component rules); delete `DESIGN-cursor.md`.
- [ ] Test PASS; `npm run build` passes. Commit.

### Task 0.3: shadcn + Magic UI, header, footer, wordmark
- [ ] `npx shadcn@latest init` (Tailwind 4, neutral, CSS vars mapped to our tokens), add the shadcn list above; Magic UI via MCP registry: hyper-text, number-ticker, terminal, grid-pattern (restyle to tokens, strip shadows/colours).
- [ ] `Header`: 64px, logo+"Kepler" left; Product, Docs, Changelog, Research, Company centre; Download pill right. Transparent at top; after 8px scroll `elevated/80` + `backdrop-blur(20px)` + hairline bottom. Mobile: shadcn Sheet full-screen, 20px items. Nav items fade with 40ms stagger.
- [ ] `Footer`: 5 columns Product/Docs/Research/Company/Legal (real routes only), Updates email field (→ `/api/forms` kind `updates`), system line `Kepler {version} · macOS {min}+ · Apple Silicon and Intel` from releases.json, `© 2026 Kyros Labs`, full-width KEPLER wordmark ink 6% (SVG, scales to width).
- [ ] Every existing page renders in the new system. Commit.

## Phase 1 — Assets and content pipeline

### Task 1.1: `scripts/sync-app.mjs`
- **Produces:** `content/docs/*.md`, `content/changelog.json` ({version,date,commit,lines[]} from `CHANGELOG.md` 0.9.0-beta.1 + commit `db5aa1c02` built 6 Dec 2026 from `site/index.html`), `content/trace-pusht.json` (`{episode, fps, series:{agent_x:number[], agent_y:number[]}}`), stills → `public/media/stills/*.png` (+ `.webp` via `sips`/sharp), `content/app-facts.json` (version, minMacOS 13.0 from Info.plist, python range 3.10–3.13, dmg bytes/sha from `dist/`).
- [ ] Test `tests/sync.test.ts`: skips if `KEPLER_APP` dir missing; else asserts copied docs equal source bytes and `app-facts.json` bytes/hashes equal `dist/*.dmg` size and `.sha256`. FAIL → implement → PASS. Run `npm run sync`. Commit outputs.
- [ ] `content/facts.ts`: formats (LeRobot v2.1/v3, ROS 2 MCAP, HDF5, RLDS, Zarr — `docs/kepler-for-robotics-teams.md:9-13`), model servers (openpi WebSocket, GR00T ZeroMQ — `:19`), sims (MuJoCo, ManiSkill, gym-aloha `:19`; Isaac Lab-Arena import `:23`), runtimes (`:25`), MCP `:42`, kepler-gate `:43`, kepler-verify `:37`, limits (release page `#limits` + `:51-52`, `limitations.md:11-12`). Exact strings only.

### Task 1.2: Robot point clouds
- [ ] `scripts/bake-robots.py`: load each MJCF with `mujoco.MjModel.from_xml_path`, `mj_forward` at keyframe/home, for every mesh geom transform vertices by `geom_xpos/xmat`, area-weighted sample → 60k pts (G1), 45k (Panda), 25k (CF2); centre + normalise to unit box; write little-endian Int16 xyz (`.bin`, ≤ 400KB each) + `{count, scale}` JSON header line. Also render a 1200px PNG still per robot (matplotlib scatter, white on black) for reduced-motion/OG/404 posters.
- [ ] Verify: sizes under budget; open each PNG and confirm the silhouette reads as that robot.
- [ ] `public/media/CREDITS.md`: Menagerie paths, Apache-2.0 / MIT / Unitree BSD-3 full notice. Commit.

### Task 1.3: Stills selection and captions
- [ ] View every candidate still; pick: comparison card, wall, flagged dataset, visualise (flag open), watch chart, home (datasets), beta-after evaluate-result / data-* / train-project / agent. Record what each actually shows in `content/stills.ts` (`{src,w,h,alt,caption,station}`) — alt text describes the screen. Fix the 1200×675 comparison-card size. Commit.

## Phase 2 — Home (load emil-design-eng + animate first; design-consultation for the hero)

- [ ] **Hero** (100vh void): mono eyebrow `KEPLER {version} BETA · MAC`; `DecodeHeadline` (Magic UI hyper-text, 900ms, once, server-rendered text first so LCP = text); buttons `Download for Mac` (client `arch.ts` detects Apple Silicon via `navigator.userAgentData.getHighEntropyValues(['architecture'])`, WebGL renderer string fallback; default Apple Silicon; other arch link beside) and `Read the docs →`; mono line `Free during beta · 189 MB · Simulation only` (size from releases.json). `HeroRobot`: `dynamic(..., {ssr:false})` loaded on `requestIdleCallback`; three `Points` + ShaderMaterial (attribute noise→target mix over 2.2s), robot = `[panda,cf2,g1][random]`; IntersectionObserver pause; reduced motion → poster PNG. Joint trace: SVG polyline from `trace-pusht.json` agent_x, drawn under the robot, caption with episode id. 2% grain overlay on hero only (CSS SVG noise).
- [ ] **Formats strip** (facts.ts, mono, hairline separators).
- [ ] **Fig. 01** comparison card + three mono facts. Copy: "60% against 52% on the same 50 starts…" **only if** the comparison still shows those numbers; otherwise quote the numbers the still shows.
- [ ] **Fig. 02** pinned walk-through (sticky frame, IntersectionObserver steps, 3 real stills, step labels).
- [ ] **Fig. 03** Magic UI Terminal: `kepler-verify <bundle>` → `exit 0`; one changed byte → non-zero naming the file (wording from `bin/kepler-verify.mjs` output strings) + SpecTable (claim, pins 7, digest, verifier).
- [ ] **Mosaic** Data/Evaluate/Train/Replay/Code/Agent tiles → `/product#station`.
- [ ] **Runs where you work** grid with exact stand-in caveats.
- [ ] **What it does not do (yet)** on `#F2F2F0` sheet (limits list).
- [ ] **Changelog strip** (from changelog.json), **Research strip** (latest 3 from posts.ts), **Close** "Built for the robot in the room." + buttons + small still robot.
- [ ] Section `Reveal` (mask bottom-up + 12px rise, 700ms, once at 20%, motion's `useInView`). NumberTicker for any stat.
- [ ] Verify: screenshots 1440/390 beside `shots/spacex-home.jpg`, `xai-home.jpg`, `figure-home.jpg`; Lighthouse mobile LCP < 2s. Commit per section group.

## Phase 3 — Download + releases (user approved public repo)

- [ ] `scripts/publish-release.mjs`: reads app-facts; `gh repo create 020909/kepler-releases --public` (README: what it holds, licence note, link to site) if missing; `gh release create v0.9.0-beta.1 dist/Kepler-arm64.dmg dist/Kepler-x64.dmg *.sha256 --notes-file` (notes = changelog lines); writes `content/releases.json` with pinned `https://github.com/020909/kepler-releases/releases/download/v0.9.0-beta.1/<file>` URLs. Idempotent (skips existing assets after verifying size).
- [ ] `tests/releases.test.ts`: releases.json assets bytes/sha equal app-facts; `formatMB(189290673) === "189.3 MB"` (decimal); URLs pinned to the version tag.
- [ ] `/download`: two large cards (Apple Silicon / Intel): version, `189,290,673 bytes`, SHA-256 with copy button, macOS 13+, Python 3.10–3.13 for physics; "Unsigned build: how to open it" 3 steps (Finder right-click → Open → Open) as text+numbered steps (no fake screenshots); requirements; uninstall from `docs/uninstall.md`; previous versions (just this one, stated plainly).
- [ ] `/changelog` + `/changelog/rss.xml` (route handler). Commit.
- [ ] Verify: e2e HEAD both asset URLs → final 200 and `content-length` equals bytes; download one DMG with curl, `shasum -a 256` matches.

## Phase 4 — Product + docs

- [ ] `/product`: sticky sub-nav Data · Evaluate · Train · Replay · Code · Agents · Teams with Download pill; one section per station: real still, 3 bullets, SpecTable from facts.ts (Teams only if a source states team features — `docs/org-policy.md`; else drop the tab).
- [ ] `lib/docs.ts`: `getDoc(slug)` → unified(remark-parse, remark-gfm, remark-rehype, rehype-slug, rehype-stringify) HTML + headings; rewrite `x.md` links to `/docs/x`; links to non-published app files become plain text. `generateStaticParams` over `DOCS = [{slug:'', file:'kepler-for-robotics-teams.md', title:'Overview'}, your-eval, ci-gate, datasets, claims, adapters, deployment-limits]`.
- [ ] Layout: left nav, right "On this page" rail, ⌘K search with shadcn Command over a build-time JSON index (title, headings, text).
- [ ] `tests/docs-links.test.ts`: every rendered internal href resolves to a known route. Commit.

## Phase 5 — Research, company, careers, pricing

- [ ] Move `app/blog/*` → `app/research/*`; `content/posts.ts` registry (dates stay "November 2026"; category per post; read minutes = words/230); shared `PostLayout` (Geist 18/30, 680px, light `#F2F2F0` sheet index with date · category · read time); replace waitlist closing blocks with one shared "Download Kepler" block; per-post `opengraph-image`; `/research/rss.xml`.
- [ ] `next.config.ts` redirects (permanent 308): `/blog`→`/research`, `/blog/:slug`→`/research/:slug`, `/apply`→`/careers`, `/join`→`/careers`, `/updates`→`/changelog`, `/about`→`/company`, `/use-cases`→`/product`; keep the five retired-URL redirects; **remove** `/privacy` `/terms` redirects. `e2e/redirects.spec.ts`.
- [ ] `/company`: what Kyros Labs builds and why (the "five tools" argument from the old homepage, reframed to today's narrower product), how it's built (local-first, honest limits, signed results), credits (Menagerie), contact form link. No people section.
- [ ] `/careers`: the two existing roles (founding-engineer, robotics-ml-engineer), "how we work", "We are early. Here is what that means for you", apply form (kind `careers`).
- [ ] `/pricing`: one card "Free during beta" + local-first sentence (verify against `docs/faq.md`/limitations before writing) + shadcn Accordion FAQ (what's free; "we'll tell you before anything changes"; where jobs run and who pays: your Kaggle quota 30 GPU-h/week, 12h session; your GPUs). Commit.

## Phase 6 — Forms + legal

- [ ] Migration `supabase/migrations/2026120701_forms.sql` (show SQL in the log, apply via Supabase MCP `apply_migration`):
  - `alter table "Waitlist"/"Contact" enable row level security;` + `create policy ... for insert to anon with check (true)` (keeps prod live, no reads).
  - `form_submissions(id bigserial, created_at timestamptz default now(), kind text check (kind in ('contact','careers')), name text, email text not null, topic text, message text, ip_hash text not null)` RLS on, no policies.
  - `update_subscribers(id, created_at, email text unique, token uuid default gen_random_uuid(), confirmed_at, unsubscribed_at, ip_hash)` RLS on, no policies.
  - `submit_form(p_kind, p_name, p_email, p_topic, p_message, p_ip_hash) returns text` security definer, `set search_path = public`: if count of rows (both tables) with ip_hash in last 60s ≥ 10 → `raise exception 'rate_limited'`; insert (updates: upsert, return token). `confirm_update(token)`, `unsubscribe_update(token)`. `revoke all ... from public; grant execute ... to anon`.
  - Verify with MCP `execute_sql` as anon role: select on both old tables returns 0 rows/permission denied; then `get_advisors` security shows no RLS-disabled finding.
- [ ] `lib/forms.ts` zod schemas: name ≤ 120, email RFC-ish ≤ 254, message 1–5000, topic ∈ Beta/Research/Careers/Press/Privacy/Other, honeypot `company_website` must be empty. `tests/forms.test.ts` (valid, each invalid, honeypot).
- [ ] `app/api/forms/route.ts`: parse → honeypot hit returns `{ok:true}` without insert → ip from `x-forwarded-for` → sha256 → `rpc('submit_form')` → `rate_limited` → 429 → if `RESEND_API_KEY` set: notify `NOTIFY_EMAIL` + auto-reply from `Kepler <noreply@kyroslabs.tech>` (updates: confirm link `/updates/confirm?token=`); else `console.warn` once. `/updates/confirm` & `/updates/unsubscribe` route handlers → RPC → redirect to a confirmation state on `/changelog?updates=confirmed`.
- [ ] `/contact` form (shadcn inputs + sonner toast, success state), careers form, footer updates field — all real.
- [ ] `/privacy` (site collects: contact/careers fields, updates email, IP hash for rate limits, Supabase sign-in on `/signin`; app: nothing leaves the Mac unless sent, optional account — verify wording in app docs; processors Supabase, Resend, Vercel; retention; deletion requests via contact form topic Privacy), `/terms` (beta licence, no warranty, acceptable use, unsigned build), `/security` (report via contact form topic Security; app hardening facts from commit `1cc66837f`: sandboxed renderer, all permission requests refused except clipboard write, `<webview>` blocked). Dated 7 December 2026. Not legal advice — flag for review in final report.
- [ ] Verify: local POST loop → 11th returns 429; rows visible via MCP; test rows created by me removed afterwards via MCP (only rows with my test marker email domain `example.com`). Commit.

## Phase 7 — SEO + polish

- [ ] Per-route `metadata` + `opengraph-image.tsx` (monochrome, Geist from the `geist` package files, robot poster PNG); canonical URLs; `sitemap.ts` from route list + posts + docs; `robots.ts`; restyle `/signin` (keep logic untouched) and 404 (point-cloud Panda that disperses and fails to converge on a 2s loop, "This page isn't in the dataset", home link; static under reduced motion).
- [ ] Skills pass: impeccable audit/polish, web-design-guidelines, vercel-react-best-practices, gstack design-review → one fix batch.
- [ ] `e2e/routes.spec.ts`: all 16 routes 200, zero console errors, no horizontal overflow at 390, screenshots 1440+390 → `docs/qa/shots/`; reduced-motion and WebGL-disabled variants of `/`.
- [ ] Lighthouse mobile on `/`, `/download`, `/docs` against `next start`; record scores in `docs/qa/REPORT.md`. Fix until targets or document the exact gap.
- [ ] superpowers:verification-before-completion: `npm run check && npm run build && npm run e2e` all green.

## Phase 8 — Preview deploy

- [ ] deploy-to-vercel skill: `vercel deploy` (no `--prod`) from `site-rebuild`; confirm the URL is a preview (`vercel inspect` → target preview). Run e2e smoke against the preview URL (routes, redirects, download HEADs, one form POST with `example.com` email). Commit QA report.
- [ ] Brain vault: BOARD.md Done, logs/claude.md, STANDUP end line.
- [ ] **Last (user action while/after waking):** user runs `vercel env add RESEND_API_KEY preview` and `vercel env add NOTIFY_EMAIL preview`; I redeploy preview and run the live email test (notification + auto-reply + updates confirm link).

## Verification summary (what "done" means)

`npm run check` (lint, tsc, vitest) green · `npm run build` green · Playwright routes/redirects/overflow/console suite green at 1440 and 390 · Lighthouse ≥ 95 perf/a11y on Home/Download/Docs or gap documented · both DMG links download files whose SHA-256 matches the page · `grep -ri "f54e00\|archivo" app components lib content public` empty · Supabase advisors show no RLS-disabled tables · preview URL delivered with screenshot set.

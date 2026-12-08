# Product

> Written 7 Dec 2026 from the owner's brief (docs/research/MARKETING-SITE-RESEARCH.md + chat answers). The owner was asked live and chose to proceed while asleep; lines marked *(inferred)* were not confirmed in an interview.

## Platform
web

## Stack
Next.js 16.4.6 (App Router, cacheComponents), React 19.3, Tailwind CSS 4.3, shadcn/ui + Magic UI, three.js for the hero point cloud, Supabase (forms, sign-in handoff), Resend (email), Vercel (hosting; preview deploys via CLI).

## Users
Robot-learning engineers and researchers who train or evaluate manipulation policies (LeRobot, openpi, GR00T, Diffusion Policy) and keep datasets in LeRobot, ROS 2 MCAP, HDF5, RLDS or Zarr. They work on a Mac, often with a GPU box, Slurm or Kaggle for compute. *(inferred: small teams and individual researchers, not procurement buyers)*

## Product Purpose
Kepler is a macOS app by Kyros Labs that tests robot models fairly, catches the bad episodes in a dataset, and proves what changed with a signed result anyone can verify offline.

## Positioning
Against Foxglove and Rerun (data/visualisation platforms), Kepler is a measurement instrument: same starts for both models or the run is refused by name, paired intervals that say "no clear difference yet" when that is the truth, and a signed bundle. The site's edge is honesty: it prints its own limits.

## Operating Context
Visitors arrive from research posts, X, or a colleague's link, on a desktop browser at work or a laptop at night; many will download immediately. *(inferred)*

## Capabilities and Constraints
- 0.9.0-beta.1, free during beta, macOS 13+, Apple Silicon and Intel DMGs, unsigned build.
- Simulation only: no real-robot driving; one physics engine; no cloud models; training needs the user's Kaggle quota.
- Every fact on the site must come from the kepler-app repo. No placeholders, no "coming soon".

## Brand Commitments
- Monochrome: the app's black `#070709` and white `#F5F5F7`; no brand hue; no orange anywhere.
- Deep-tech, cinematic, minimal (1X, SpaceX, Figure, xAI, OpenAI, Cursor, Anduril). Not warm serif.
- Kyros Labs logo (public/kyros-logo.png). Geist and Geist Mono.

## Evidence on Hand
Real app screenshots from the shipped build (kepler-app site/stills, docs/design/sota-frames), MuJoCo Menagerie robot models (Panda, Crazyflie 2, Unitree G1), a real PushT episode trace, seven app docs, the 0.9.0-beta.1 changelog, six research posts.

## Product Principles
1. Say exactly what is true; show the limit next to the claim.
2. Show the real product, never a mockup.
3. One idea per screen.
4. The download is always one click away.

## Accessibility & Inclusion
WCAG AA contrast, visible focus (`#3B82F6`), full keyboard use, captions/alt for every product image, all motion off under prefers-reduced-motion.

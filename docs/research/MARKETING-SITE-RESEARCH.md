# Kepler marketing site: research, direction and build plan

7 December 2026. Written for the kyroslabs.tech rebuild.

Every claim below comes from a page I loaded and screenshotted, or from values I read out of the live page (computed fonts, sizes, colours, transitions, videos, canvases). The screenshots are in `shots/`. The raw extracted values for every site are in `site-values.txt`.

---

## 1. The short version

- **Today's site does not match today's product.**
  - The site is still the pre-pivot one: orange `#f54e00` buttons, the Archivo font, warm black, and a single screen of four paragraphs ending in a waitlist.
  - The app is monochrome: near-black `#070709`, white as its only accent, SF Pro. It can be downloaded today (0.9.0-beta.1).
  - The site never shows the product, never offers the download, and still says "IDE for physical AI". The app's own release page says what Kepler actually does: *"Test a robot model fairly, catch the bad episodes, and prove what changed."*
- **The sites you picked are one family.** 1X, SpaceX, Figure, xAI, OpenAI, Cursor and Anduril share six traits:
  - a black canvas, with white as the only colour in the interface;
  - one cinematic visual per screen;
  - small, quiet type, often uppercase with wide letter spacing;
  - sharp or pill-shaped controls with no shadows;
  - hairline rules instead of boxes;
  - very little motion, but each piece of motion is deliberate.
- **The direction for Kepler is "instrument black".**
  - It is the app's own palette, applied to a cinematic page.
  - The hero visual is a real robot (from MuJoCo Menagerie) rendered live as a monochrome point cloud, with Kepler's joint traces running through it.
  - Below the hero, the real product is shown at full size and told one fact per screen, the way SpaceX's Starship page uses spec tables.
  - Two things set Kepler apart from Foxglove and Rerun, which look similar: it gives honest numbers, and every result says when it is "Simulation only".
- **The plan builds 16 working pages with real downloads, real forms that email you, legal pages, a changelog generated from the app repo, and a docs section published from the app's existing documents.** Nothing on the site will be a placeholder. Section 9 lists every page and section 11 gives the build order.

---

## 2. What I looked at

I used headless Chrome at 1440×900, plus a mobile frame at 390×844. For each site I captured:

- the page in viewport frames, top to bottom;
- two hero frames 1.5 s apart, to see what moves;
- for your favourites, hero frames at 0.7, 1.4, 2.2, 3.2, 4.5, 6.5 and 9 s after load, plus a before/after scroll reveal;
- each page's computed type, colours, buttons, nav, footer, libraries, video and canvas counts, and CSS transitions.

| Group | Sites (pages captured) |
|---|---|
| **Your favourites** | 1X (home, NEO, about, careers), SpaceX (home, Starship), Figure (home, Helix, news, careers, company), xAI / spacexsi.com (home, enterprise, company), OpenAI (home, research, about), Cursor (home, product, enterprise, pricing), Anduril (home, Lattice, company) |
| **Dev tools** | Linear (home, pricing, customers, docs), Vercel, Stripe, Raycast, Warp, Zed, Supabase, Resend, Framer, Windsurf/Devin, Google Antigravity |
| **AI labs** | Anthropic, Claude (in the built-in browser, because it hangs headless Chrome), Mistral, Perplexity, Runway (home, product, Robotics) |
| **Physical AI and robotics** | Foxglove (home, product, visualization, agents), Rerun (home, docs), Skild, Physical Intelligence, Tesla SI & Robotics (built-in browser; it blocks headless Chrome), NVIDIA Robotics |
| **Kepler** | kyroslabs.tech running locally (home, plus a read of every route's code), the Kepler app (Home screen), and the app's own release page `kepler-app/site/index.html` |

That is 35 sites and about 90 pages.

Limits:
- I captured every top-level page linked from each site's header, not literally every page on every site. Docs subtrees were sampled, not crawled.
- Headless Chrome cannot play some H.264 videos, so a few video panels show as flat grey in the shots. Those are recorded as video, not as empty boxes.
- x.ai's Cloudflare blocked my second visit, so its values come from the first capture and from the built-in browser.

**X research (agent-reach, X channel).** I ran 12 searches covering landing page design, hero sections, footers, best SaaS pages, Linear, Cursor, dev-tool pages, motion, robotics startup sites, typography, conversion and Awwwards. That returned about 300 posts. I ranked them by likes, opened the best design posts' images and read the four threads with real content. Section 7 covers what was worth keeping.

---

## 3. Where Kepler is today

![The site now](shots/kepler-site-now.jpg)

![The app now](shots/kepler-app-home.png)

| | Site (kyroslabs.tech) | App (Kepler 0.9.0-beta.1) |
|---|---|---|
| **Canvas** | `#0c0b09`, warm black | `#070709`, neutral black |
| **Accent** | `#f54e00` orange, copied from Cursor's old palette (`DESIGN-cursor.md` is still in the repo) | `#F5F5F7`, white; no hue |
| **Type** | Archivo 52 px, -2 px tracking | SF Pro; 11 to 14 px UI type |
| **What it says** | "The IDE for physical AI." Four paragraphs. Waitlist. | "What should the robot learn?" Test a model, open a ROS 2 recording, grasp, pick and place |
| **Product shown** | None | It is the product |
| **Download** | None; the site says "join the waitlist" | DMGs exist for Apple Silicon (189.3 MB) and Intel (197.7 MB) |

### Problems on the current site

1. **Wrong product story.** The copy describes a five-tool IDE. The app and its release page describe a narrower and more defensible tool: fair model tests, bad-episode finding, and signed results.
2. **Wrong brand.** The orange and the warm cream-black come from before the pivot. Nothing in the app uses them.
3. **No visuals.** The page is 1,180 px tall with one H1 and 0 images, 0 video and 0 sections. The only moving thing is the faint dot grid, and it is not tied to the product.
4. **No route to the product.** The page has no download, docs or changelog, and no screenshots.
5. **Placeholders and dead ends:**
   - `/updates` says "Nothing here yet. Check back soon."
   - `/privacy` and `/terms` redirect to the homepage, even though the site collects emails and now signs people in (`/signin`). That is a real gap, not just a style issue.
   - `/apply` says "No funding and no team yet". It is honest, but it is the first thing a candidate reads.
6. **Header and footer.**
   - The header is the logo only, with no nav.
   - The footer has four links and "© 2026".
   - Every reference site has a full nav and a 4 to 6 column footer.
7. **Forms save but nobody hears about them.** `/api/waitlist` and `/api/contact` insert rows into Supabase with the anon key and email no one. They have no rate limit and no spam check.
8. **Downloads have nowhere public to live.** The app repo is private, so the DMGs cannot be linked from GitHub Releases there.
9. **What already works and stays:**
   - the Kyros logo;
   - the six blog posts;
   - the Supabase setup;
   - the new `/signin` handoff page;
   - the Open Graph image route, sitemap, robots file and redirects;
   - Next 16 with Tailwind 4 on Vercel.

---

## 4. What every top site has in common

These traits are measured on every site in section 2. Exceptions are named.

![Your favourites' heroes](shots/fav-heroes.jpg)

### Hero

- The headline is 4 to 9 words. Linear: "The product development system for teams and agents". xAI: "Frontier AI models for everything you build". SpaceX: "Making life multiplanetary". 1X: "NEO Home Robot".
- **Headline size splits into two groups:**
  - Dev tools go big: Linear 64 px at weight 510, Vercel 64 px at weight 400 with -3.84 px tracking, Raycast 64/600, Resend 96 px serif.
  - **Your favourites go small and confident:** xAI 32 px at weight 500, Figure 28 px uppercase, 1X 44 px at weight 500, Cursor 36 px at weight 400. The visual is the loud part, not the type.
- There is one supporting line of 14 to 20 px text in a muted grey (60% white on xAI, `#a1a1a1` on Vercel).
- There are one or two actions:
  - The primary is inverted: white on black. Linear, Vercel, Cursor, OpenAI, Rerun, xAI and Raycast all do this.
  - The secondary is a ghost or outline button. SpaceX uses an outline with an arrow ("EXPLORE →"); Figure uses an outline with a ↗ arrow.
- One visual fills the screen or sits at the hero's centre:
  - Hardware companies use a cinematic photo or video: SpaceX's Mars, Figure's macro fabric, 1X's three robots, Anduril's silhouette.
  - Software companies use either the real product UI rendered in HTML (Linear, Cursor, Foxglove, Zed, Supabase) or one iconic object (Vercel's triangle, Resend's glass cube, Rerun's robot with a light ribbon, xAI's particle wave).

### Right below the hero

- A logo wall: Linear, Cursor, xAI, Vercel, Stripe, Supabase, Foxglove and Rerun all have one.
- **What Kepler can say instead:** Kepler has no customers to show. The honest version of this strip is the formats and tools it reads: LeRobot, ROS 2 MCAP, HDF5, RLDS, Zarr, openpi, GR00T, MuJoCo, ManiSkill, Isaac Lab-Arena. Foxglove does exactly this with "MCAP, ROS, Protobuf…".

### Page body

- **One idea per screen:**
  - a 32 to 48 px statement, a sentence, and a visual;
  - Linear numbers its figures ("FIG 0.1, 0.2, 0.3") and Warp does the same ("Fig. 1 — the factory");
  - 1X labels sections with a tiny coloured eyebrow (UTILITY, DESIGN, COMPANION).
- **Proof:**
  - quotes from named people (Linear, Cursor, Rerun, Foxglove);
  - big numbers (Stripe "135+ / $1.9T / 99.999%", xAI "400M+ / 200K / 122", Supabase's GitHub star counter);
  - or a changelog on the homepage (Linear, Cursor and Zed all show their last 3 to 4 releases with dates, which proves they ship).
- **A spec table** (SpaceX Starship: height 124 m, diameter 9 m, payload 100+ t, in hairline rows) works for hardware and for any tool with hard facts.
- **The close repeats the hero action:**
  - Linear: "Built for the future. Available today." + Get started.
  - Cursor: "Try Cursor now." + Download for macOS.
  - Foxglove: "Start building with Foxglove."
  - Rerun: "Start building".
  - Antigravity: "Download Google Antigravity" with Apple Silicon and Intel buttons. That last one is exactly Kepler's situation.

### Navigation

- 5 to 8 items, with Log in and one primary pill on the right.
- Sticky or fixed:
  - Linear: 73 px, transparent with `blur(20px)` and a 1 px white 8% bottom border.
  - Cursor: 52 px, sticky, solid `#0a0a0a`.
- Uppercase, letter-spaced nav on the hardware sites: SpaceX uses D-DIN 13 px bold with 1.17 px tracking, 1X uses 11 px with 0.88 px tracking, Figure uses 14 px with 0.28 px tracking.

### Footer

- 4 to 6 columns and 30 to 80 links (Linear 5 columns, Cursor 5, OpenAI 6, Stripe more than 80 links).
- Legal links; social icons; often a newsletter field (Figure, Rerun, Raycast, Supabase, Antigravity).
- A status dot: Resend shows "All systems operational".
- **A giant wordmark** at the bottom: Resend, Figure and Antigravity all do this. It is the most repeated footer idea on X this month as well (section 7).

### Fonts

- **Custom grotesks everywhere:**
  - Inter Variable (Linear, Raycast, Mistral)
  - Geist (Vercel, Rerun, Skild)
  - Söhne (Foxglove, Stripe)
  - CursorGothic
  - ABC Diatype (1X)
  - Neue Haas Grotesk (Figure)
  - Helvetica Now (Anduril)
  - D-DIN (SpaceX)
  - Greek Tau (xAI)
- A second "machine" face for labels: PP Neue Machina (Figure), Söhne Mono and IBM Plex Mono (Foxglove), Azeret Mono (Warp), monospace throughout (Physical Intelligence).
- Serif display appears only on the "warm" sites (Anthropic, Claude, Resend, Zed). **You don't want those, so Kepler uses no serif.**

### Colour

- On the dark favourites, the interface itself has no colour. Colour comes only from photography or video (SpaceX's Mars orange, Figure's fabric grey, Anduril's amber).
- Single-hue brands keep their hue to the CTA: Foxglove `#664fff`, Stripe `#533afd`, Supabase green.
- Everyone else keeps buttons black and white.

### Motion (measured)

| Site | What moves | Values |
|---|---|---|
| **SpaceX** | Text is on screen at 0.7 s. The Mars video fades in from the right. Each section is a full-height autoplay, muted, looping video. | Transitions `0.5s cubic-bezier(0.19, 1, 0.22, 1)` (ease-out-expo); 2 videos at 1440×941 |
| **Figure** | Slow macro video with the camera barely moving. Text never animates. Sections are stacked 100vh videos. | 5 videos; `0.3s ease-in-out`; a 0.5 s linear loader |
| **Anduril** | Black screen with a thin loading bar for about 3 s, then the video cuts in. Nav items fade in one by one, the headline **decodes from scrambled letters**, and images fade in after their text on scroll. Smooth scrolling uses Lenis. | 69 elements on `0.3s ease-out`; `1s cubic-bezier(0.19, 1, 0.22, 1)` for large reveals; 22 running animations at load |
| **xAI** | A particle wave rendered on a 2D canvas behind the hero, plus a canvas in each section (6 in total). Text is static. | Buttons are square (0 px radius); 68 hairline-bordered elements |
| **1X** | Almost nothing moves: a still hero, then autoplaying video cards on scroll. | `0.3s cubic-bezier(0.4, 0, 0.2, 1)` |
| **Cursor** | A product UI demo that types inside a painted landscape. Interaction transitions are fast. | `0.14s cubic-bezier(0.25, 1, 0.5, 1)` |
| **Linear** | 86 web animations, but only 6% of hero pixels change: product UI micro-states and a dot grid stepping every 2.8 s. | `0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94)` on 225 elements |
| **Rerun / Stripe / Raycast** | Heavier: Rerun 335 animations and 13 videos, Stripe 12 canvases, Raycast 38 animations and 39 blurred elements. | Dev-tool showpieces; not your taste |

**The pattern across your favourites:**
- Motion lives in the *media* (video or canvas), never in the text.
- Text is either still or appears once (Anduril's decode).
- UI transitions run from 0.14 to 0.5 s with an exponential ease-out.
- No parallax, no bouncing, no cursor gimmicks.

---

## 5. Where they differ: three families

| Family | Sites | How they sell | What Kepler takes |
|---|---|---|---|
| **Cinematic hardware** | SpaceX, Figure, 1X, Anduril, Skild, Tesla | Full-bleed video of the machine, little text, uppercase labels, careers-heavy | The mood: black, cinematic, quiet type, one image per screen |
| **Product-led dev tools** | Linear, Cursor, Vercel, Foxglove, Rerun, Zed, Supabase, Raycast, Resend, Warp | The real UI rendered in HTML, numbered features, changelog, docs, pricing | The structure: show the real product, download now, changelog, docs |
| **Research labs** | OpenAI, Physical Intelligence, Mistral, Anthropic, Runway Research | Posts and papers as the homepage; dates and categories | The research log: Kepler's six posts plus measured results |

Kepler is a tool company that sells to robot engineers. So it takes its structure from the second family and its look from the first. That combination is exactly what your seven picks add up to: Cursor and OpenAI are software sites that dress like hardware companies.

### The two direct competitors

Both look like generic dev tools. Kepler can look like SpaceX instead.

**Foxglove** (`shots/foxglove-home.jpg`)
- "The data platform for Physical AI." / "One platform for the robot data loop."
- Söhne at 56 px, violet `#664fff` CTAs, the real UI in HTML, an FAQ, and a giant gradient close.
- Its positioning is close to Kepler's old "IDE" story, which is one more reason to drop that story.

**Rerun** (`shots/rerun-home.jpg`)
- "Build on robotics native foundations."
- Geist at 48 px, black, a colourful light-ribbon hero, exploded layers of UI, and a grid of open-source users.

**Runway Robotics** (`shots/runway-robotics.jpg`) is the best example of honest robotics marketing:
- "Download the weights" and "View the code" as the two cards;
- three plain steps (Open weights / Adapt it to your hardware / Runs where you build);
- then "Planning a deployment?".

---

## 6. Your seven favourites, decoded

### SpaceX (`shots/spacex-home.jpg`, `shots/spacex-starship.jpg`)

- **What it does:**
  - Every section is one 100vh video, with a 2 to 3 line uppercase headline in D-DIN bold at the lower left, a short paragraph, and one outline "EXPLORE →" button (4 px radius, 50 px tall, 50% black fill).
  - The Starship page adds a spec table in hairline rows and a full-height vertical rule leading to the footer.
- **Steal:**
  - uppercase D-DIN-style labels (D-DIN is free under the OFL);
  - the spec table;
  - outline buttons with an arrow;
  - one statement per screen.

### Figure (`shots/figure-home.jpg`, `shots/m-figure.jpg`)

- **What it does:**
  - A macro video of fabric and the logo, so slow it reads as a still.
  - The title is uppercase PP Neue Machina at 28 px, with body text in Neue Haas at 17 px.
  - The footer is a giant FIGURE wordmark plus a numbered nav (01 FIGURE 03, 02 HELIX…).
- **Steal:**
  - the numbered footer nav and giant wordmark;
  - a "machine" display face for labels;
  - small text over big media.

### 1X (`shots/1x-home.jpg`, `shots/1x-neo.jpg`)

- **What it does:**
  - A still image of three robots and "NEO Home Robot" at 44 px weight 500, with the second word in grey.
  - "$200 Deposit" beside a dark pill "Order" button.
  - The product page has a sticky sub-nav (Utility / Design / Companion / Intelligence) with "Order" always visible.
  - It uses large rounded media cards and tiny coloured eyebrows.
- **Steal:**
  - the two-tone headline (product name in white, descriptor in grey);
  - the price or fact next to the button;
  - the sticky product sub-nav with the download always one click away.

### xAI / SpaceX Super Intelligence (`shots/xai-home.jpg`)

- **What it does:**
  - Greek Tau at 32 px weight 500.
  - A particle wave on canvas, square buttons, and hairline dividers everywhere.
  - Small 14 px labels at 60% white.
  - A stat row ("400M+ queries per day / 200K GPUs / 122 days to build it").
- **Steal:**
  - a particle or point field as the brand visual;
  - square controls with hairline grids;
  - a stat row that uses only true numbers.

### OpenAI (`shots/openai-home.jpg`)

- **What it does:**
  - The homepage is a prompt ("What can I help you with?") followed by a magazine of launches: giant title cards, then dates and categories ("Product · Nov 17, 2026 · 22 min read").
  - Pill buttons (40 px radius) and a 6-column footer.
- **Steal:**
  - research and changelog entries as first-class cards with date and category;
  - the prompt-as-hero idea. Kepler's Home screen *is* a prompt ("What should the robot learn?"), so the site can open on it.

### Cursor (`shots/cursor-home.jpg`)

- **What it does:**
  - The real agent UI typing inside a painted landscape.
  - Logo tiles in boxes and a quote grid.
  - Changelog cards, "Try Cursor now." and "Download for macOS".
  - Warm black `#14120b` with CursorGothic.
- **Steal:**
  - the product UI as a living demo that types and runs;
  - the changelog strip;
  - the Download CTA wording.

### Anduril (`shots/anduril-home.jpg`, `shots/anduril-lattice.jpg`, `shots/m-anduril.jpg`)

- **What it does:**
  - A loading bar, then the video cut, the nav staggering in, and the **text decode**.
  - Product names in Helvetica Now on a mosaic of product tiles.
  - A news section on an off-white sheet that breaks the dark page.
  - Lenis smooth scrolling.
- **Steal:**
  - the decode effect, used once, on the hero line;
  - the product-tile mosaic (Kepler's stations: Data, Evaluate, Train, Replay, Code);
  - one light section as a deliberate break.

---

## 7. What X added

The 12 searches returned about 300 posts. Most of the high-like posts are lists of AI prompt libraries (MotionSites, Scrolltide and the like) and giveaway bait; I left those out. What was worth keeping:

![Top image posts](shots/x-posts.jpg)

1. **Robotics sites:** a post with 2,356 likes (@i2cjak) contrasts a big-funded robotics startup's site, a hand photo with the product "impossible to buy", against a tiny startup that shows the whole thing, source included, with a BUY NOW button. Kepler is the second kind and should say so: a real download, real screens and real limits.
2. **The most shared hero on X** (@loseva_pro, 6,533 likes) and the recent "hero section" posts follow one formula:
   - one photographic or illustrated image filling the frame;
   - a short headline at 2 to 3 lines;
   - one primary and one ghost button;
   - a logo strip.
   - Neon's hero (@ydmdv, "Craft. Not AI.") is a dark animated signal or waveform field behind "Ship faster with Postgres". It is the closest published match to a data-signal hero for Kepler.
3. **Footers** (@amnadesignn, 138 likes, and the sheet above): the current trend is either a full-width landscape photo under the link columns or a giant wordmark. Kepler takes the wordmark (Figure / Resend / Antigravity style).
4. **A motion vocabulary** (@viktoroddy, 236 likes) for naming effects precisely. It lists scroll-scrubbed video, pinned sections, clip-path wipes, split-text stagger, mask reveals, blur-to-sharp, grain overlay and dithered/ASCII renders, among others. From that list Kepler uses only:
   - **pinned section** (product walk-through);
   - **mask reveal** (screens appearing);
   - **dithered/point render** (the hero robot);
   - **grain overlay** (a 2% film grain on the hero only).
5. **Conversion advice** (@alexgarcia_atx, 6,047 likes, 2021; @tobiadonadon_, 1,548 likes): the content was mostly behind a giveaway. The one useful point is to study competitors' copy and look first, which sections 4 to 6 do.

---

## 8. The direction: "Instrument black"

One sentence: **a precision instrument photographed at night.** It is the app's own black and white, made cinematic with one live robot render and the product shown at full size, with every number on the page true.

### 8.1 Colour (taken from the app's tokens, `kepler-app/src/renderer/src/design/tokens.generated.css`)

| Token | Value | Use |
|---|---|---|
| `void` | `#000000` | Hero and full-bleed media sections |
| `canvas` | `#070709` | Page background (same as the app) |
| `surface` | `#111114` | Cards, product frames |
| `elevated` | `#15151A` | Menus, the sticky nav once scrolled |
| `hairline` | `rgba(255,255,255,0.06)` / `0.12` strong | All dividers and grids |
| `ink` | `#F5F5F7` | Headlines, primary button fill |
| `body` | `#BCBDC6` | Paragraphs |
| `mute` | `#87888F` | Labels, captions, descriptors (1X's grey second word) |
| `ash` | `#636470` | Meta: dates, file sizes |
| `pass` / `fail` / `warn` | `#59D499` / `#FF6161` / `#FFC533` | Only inside product data (intervals, flags), exactly as the app uses them |

- **No brand hue.** Orange is removed everywhere, including `::selection`, `:focus-visible` (which becomes the app's `#3B82F6`) and the OG image.
- **One light section:** off-white `#F2F2F0` for the research log, Anduril style, as a deliberate break.

### 8.2 Type

| Role | Face | Size / weight / tracking | Reference |
|---|---|---|---|
| **Display** | **Geist** (OFL, free) | Hero 56/60 px, weight 500, -0.035em; section 32–40 px, weight 500, -0.02em | xAI 32/500, 1X 44/500, Linear 64/510 |
| **Descriptor** | Geist | Same size as the line it follows, in `mute` | 1X "NEO **Home Robot**" |
| **Body** | Geist | 16/26 px on marketing pages, 15/24 in docs | Figure 17/27 |
| **Machine labels** | **Geist Mono** | 11–12 px, weight 500, uppercase, +0.08em | SpaceX D-DIN 13/700/+1.17 px, Figure Neue Machina |
| **Numbers** | Geist Mono, tabular | Stat rows and spec tables | xAI stat row, SpaceX spec table |

- Geist is the nearest free face to the app's SF Pro, and Rerun and Vercel prove it at this exact register.
- Kepler uses no serif and no third family.

### 8.3 Layout

- A 12-column grid, 1200 px content width and 1440 px full-bleed.
- 96 px section padding on desktop and 64 px on mobile.
- Hairline column guides are visible on two sections only (xAI and Warp style), to show the grid as an engineering drawing.
- Controls:
  - square-ish 6 px radius on panels;
  - **pill buttons**: primary is `ink` fill on `canvas` text, 40 px tall; secondary is a 1 px `hairline-strong` outline with an arrow (SpaceX / Figure);
  - no shadows anywhere.

### 8.4 Imagery

All of it real and all of it from Kepler.

1. **The hero robot.**
   - The Franka Panda arm, the Crazyflie 2 drone and the Unitree G1 humanoid, from MuJoCo Menagerie. They are already in `kepler-app/.cache/conformance/mujoco-menagerie/` (Panda Apache 2.0, Crazyflie MIT, G1 BSD-style from Unitree; all allow redistribution with the notice kept, so each is credited in `CREDITS.md` and on `/company`).
   - Rendered in the browser with three.js as **a field of about 60k white points** that slowly assembles out of noise. Anduril decodes text; Kepler decodes a robot.
   - One robot per load, rotating through the three, to say "every physical AI system" without a sentence.
   - A thin joint trace from a real Kepler episode runs under it like an oscilloscope line.
   - This is the xAI particle field and the SpaceX planet in one, and the robots are real models Kepler loads.
2. **The product at full size:**
   - the real screens from `kepler-app/site/stills/`: the comparison card, the wall, the flagged dataset, Visualise, Record and Train;
   - recaptured at 2× in dark (the capture harness already supports `KEPLER_CAPTURE_SCALE=2`);
   - plus 3 short silent loops (6–10 s, H.264 and WebM under 2 MB each), recorded from the running app: a comparison reaching "no clear difference yet", the worst-first ranking appearing, a scrub to the second a joint spikes.
3. **Rollout footage:**
   - frames from the gym-aloha TransferCube and PushT runs Kepler has already done;
   - graded to monochrome;
   - used for the wall section.

### 8.5 Motion

All motion is under `prefers-reduced-motion: reduce`, which falls back to a still.

| Moment | Effect | Values |
|---|---|---|
| **First paint** | No loader. Nav items fade in with a 40 ms stagger. | `opacity 0→1`, 400 ms, `cubic-bezier(0.19, 1, 0.22, 1)` |
| **Hero line** | **Decodes once** from random glyphs (Anduril). The descriptor fades in after it. | 900 ms total; never repeats |
| **Hero robot** | Points converge from noise into the robot, then rotate slowly (0.03 rad/s) and drift on mouse at 3% max. | 2.2 s converge; 60 fps cap; paused off-screen |
| **Sections** | Mask reveal: the media unmasks bottom-up and the text rises 12 px. | 700 ms, ease-out-expo, triggered once at 20% visibility |
| **Product walk-through** | A **pinned section**: the frame stays put while the four states swap underneath (compare → wall → dataset → signed bundle). | Scroll-linked; 4 steps |
| **Numbers** | Stat numbers count up once, then stop, in tabular mono. | 800 ms |
| **Interaction** | Buttons and links: background or underline only. | 140 ms `cubic-bezier(0.25, 1, 0.5, 1)` (Cursor's value) |
| **Scroll** | Native scrolling; **no Lenis**. SpaceX, Figure, 1X and OpenAI all scroll natively, and it is lighter. | — |

### 8.6 Voice

- The app's voice applies: short sentences that say exactly what is true.
- Every product screen carries its badge ("Simulation only", "Unverified setup") exactly as the app does.
- This is the competitive edge. No other site in this study prints its own limits on the homepage, and Kepler can.

---

## 9. The site, page by page

These are 16 routes. Every one ships complete; nothing says "coming soon".

### Global

- **Header:**
  - 64 px tall: logo + "Kepler" on the left.
  - Centre links: Product, Docs, Changelog, Research, Company.
  - Right: Sign in and a **Download** pill.
  - Transparent over the hero; once scrolled, `elevated` at 80% with `blur(20px)` and a hairline bottom border (Linear's values).
  - Mobile: a full-screen sheet with 20 px items.
- **Footer:**
  - 5 columns of real links: Product / Docs / Research / Company / Legal.
  - A newsletter field (the existing waitlist table, renamed "Updates").
  - A system line: "Kepler 0.9.0-beta.1 · macOS 13+ · Apple Silicon and Intel".
  - Socials (X, GitHub when public, LinkedIn).
  - "© 2026 Kyros Labs".
  - **A full-width KEPLER wordmark** in `ink` at 6% opacity across the bottom (Figure / Resend).
- **Head:**
  - per-page titles and descriptions;
  - OG images generated per page with `next/og` in the new monochrome look;
  - canonical URLs, `sitemap.xml`, `robots.txt`, RSS for Research and Changelog.

### `/`: Home

1. **Hero** (100vh, `void`):
   - The point-cloud robot fills the right two-thirds.
   - Lower left: a mono eyebrow "KEPLER 0.9 BETA · MAC".
   - Headline: "**Test robot models fairly.** Catch the bad episodes. Prove what changed." The first sentence is in ink and the rest in mute (1X two-tone). This is the release page's line, already approved and true.
   - Buttons: **Download for Mac** (detects Apple Silicon or Intel, with the other offered beside it) and **Read the docs →**.
   - Under the buttons, in mono: "Free during beta · 189 MB · Simulation only".
2. **Reads what you already record:** a strip of formats and tools in mono, with hairline separators: LeRobot v2.1/v3 · ROS 2 MCAP · HDF5 · RLDS · Zarr · openpi · GR00T · MuJoCo · ManiSkill · Isaac Lab-Arena. These are true per `docs/kepler-for-robotics-teams.md`.
3. **Fig. 01, Two checkpoints, the same starts:**
   - Text: "60% against 52% on the same 50 starts. The verdict still says no clear difference yet."
   - The live comparison card (real still, then a loop).
   - Three mono facts beneath: "Paired 95% interval · Fixed seeds, engine, rig, predicate · Refused by name if any differ".
4. **Fig. 02, Your dataset, worst first:** a pinned walk-through of the DROID-100 frames (ranked list → flagged episode → joint traces with the playhead at 2.60 s). Caption: "The second it goes wrong is a position on a timeline."
5. **Fig. 03, A result you can hand over:**
   - A signed bundle shown as a terminal: `kepler-verify <bundle>` → `exit 0`, then one changed byte → non-zero with the file named.
   - Written as a SpaceX-style spec table: claim, pins (7), digest, verifier.
6. **Product mosaic** (Anduril tiles): Data, Evaluate, Train, Replay, Code, Agent/MCP. Each tile is the real station screen with its name, and each links to its section of `/product`.
7. **Runs where you work:**
   - A hairline grid: This Mac · your GPU box over SSH · Slurm · Kaggle T4.
   - Plus "Your agent: MCP server for Claude Code and Cursor" and "Your CI: `kepler-gate` fails a build only when a checkpoint is shown worse".
8. **What it does not do (yet)** (light `#F2F2F0` sheet):
   - The honest limits from the release page: simulation-only beta, unsigned build, training over SSH and Slurm not built, GR00T checked against a stand-in.
   - No competitor shows this, and it is the trust section.
9. **Changelog strip:** the last 4 releases, with date and title, from `/changelog` (Linear, Cursor, Zed).
10. **Research strip:** the latest 3 posts as cards with date and category (OpenAI).
11. **Close:** "Built for the robot in the room." Download for Mac + Read the docs. The point-cloud robot returns small and still.

### `/product`

- A sticky sub-nav (1X NEO): Data · Evaluate · Train · Replay · Code · Agents · Teams, with Download always visible.
- One full-height section per station: the real screen, 3 true bullets, and a mono spec table drawn from `kepler-for-robotics-teams.md`.
- For example, Evaluate: openpi WebSocket, GR00T ZeroMQ, LeRobot checkpoint pinned by hash, Hub commit, your own eval script, Inspect / Isaac Lab-Arena import, the clustered 95% interval, regression watch, real-robot S/F scoring, prediction-powered inference.

### `/download`

- Two large buttons: Apple Silicon and Intel. Each shows the version, size in bytes, SHA-256 (copy button) and minimum macOS.
- "Unsigned build: how to open it" in 3 steps with screenshots (right-click → Open).
- Requirements, an uninstall note, and the previous versions list.
- Download sizes and hashes are read at build time from the release manifest, so the page can never quote a wrong number. This mirrors the app repo's existing `tests/landing-page.test.ts` guard.

### `/changelog`

- Generated from a `releases.json` that the app repo writes at release time: version, date, the commit, and 3 to 8 plain lines.
- It starts with 0.9.0-beta.1, built from the real commit history (it already exists: security hardening, sign-in, Home redesign, local models…).
- Gets RSS.

### `/docs`

Rendered from the app repo's existing Markdown, so docs and app never disagree:
- `kepler-for-robotics-teams.md` → Overview
- `your-eval.md` → Bring your own eval
- `ci-gate.md` → CI gate
- `datasets.md` → Data formats
- `claims.md` → What a signature proves
- `adapters.md`, `deployment-limits.md`

The layout has a left nav, a right "on this page" rail and search (a static index), in the light/dark of the site. These pages copy over automatically; no new writing is needed.

### `/research`

- The six existing blog posts, moved from `/blog` with redirects.
- The light sheet design: date · category · read time (OpenAI).
- Posts get proper typography (Geist 18/30, max 680 px), footnotes and an OG image each.

### `/pricing`

- One honest card: "Free during beta. Local-first: your data never leaves the Mac unless you send it. No account needed to run it; an account lets you sync settings."
- An FAQ (Claude / Foxglove style): what's free, what will cost later ("we'll tell you before anything changes"), and where jobs run and who pays (your Kaggle quota, your GPUs).
- This needs to say exactly what you decide. See section 12.

### `/company`

- What Kyros Labs is building and why: the "five tools" argument from the old homepage, which belongs here.
- The people building it, with names, roles and photos you supply.
- Contact email, location (Boston), and the logo story.

### `/careers`

- Replaces `/apply`. The two real roles, a short "how we work", and an apply form posting to Supabase and emailing you.
- Lose "no funding and no team yet" as the opening line. Keep the honesty further down ("We are early. Here is what that means for you").

### `/contact`

- Name, email, topic (Beta / Research / Careers / Press / Other) and message.
- Saves to Supabase **and emails you through Resend** (SMTP and the domain already work).
- An auto-reply goes to the sender from `noreply@kyroslabs.tech`.

### `/privacy`, `/terms`, `/security`

- Real pages. Privacy covers: what the site collects (email, contact form, Supabase auth for sign-in), what the app collects (nothing leaves the Mac unless sent; account sign-in only), processors (Supabase, Resend, Vercel), retention, deletion requests and contact.
- Terms cover the beta licence, no warranty, and acceptable use.
- Security covers how to report an issue and the app's sandboxing and permissions (from commit `1cc66837f`).
- Remove the redirects that currently send these paths home.

### `/signin`

Keep the page built this week, restyled to the new system.

### `404`

A point-cloud robot that "fails to grasp" (a 2 s loop), "This page isn't in the dataset", and links home.

---

## 10. Working parts behind the pages

| Need | How | Cost |
|---|---|---|
| **Download hosting** | A **public** GitHub repo `kyroslabs/kepler-releases` holding only release assets (the app repo stays private). `/download` links to `releases/latest/download/Kepler-arm64.dmg`. | Free |
| **Release manifest** | A small script in the app repo, `scripts/publish-release.mjs`. It writes `releases.json` (version, date, bytes, sha256, commit, notes) and uploads it with the DMGs via `gh release create`. The site fetches it at build time and on a 1-hour revalidate. | Free |
| **Forms** | One `/api/forms` route with: zod validation, a honeypot field, a per-IP rate limit (Vercel KV free tier, or a Supabase row count), insert, then a Resend notification to you and an auto-reply. | Free (within Resend's free tier; check the current limit before launch) |
| **Updates list** | The existing `Waitlist` table becomes `updates`, with double opt-in by Resend and an unsubscribe link. | Free |
| **Analytics** | Vercel Web Analytics (no cookies, so no cookie banner needed). | Free on Hobby |
| **3D** | three.js with `@react-three/fiber`. The points are precomputed offline from the MJCF meshes into a 1 MB binary, so the browser doesn't parse STL. Lazy-loaded after first paint. | Free |
| **Fonts** | `geist` npm package (Geist + Geist Mono), self-hosted by `next/font`. | Free |
| **Video** | Self-hosted in `/public/media` as WebM + MP4, under 2 MB each, with a poster image. | Free |

### Performance budget

The same bar as the references, measured with Lighthouse on mobile:

- LCP under 2.0 s, with the hero text as the LCP element (not the canvas);
- CLS under 0.02;
- JS under 180 KB on first load, plus the robot points once idle;
- Lighthouse performance and accessibility of 95 or above.

### Accessibility

- AA contrast: `mute` `#87888F` on `#070709` is 5.7:1 and `body` is 10.8:1, which pass. `ash` `#636470` is 3.4:1, so it is used only for text 18 px and up, or for non-essential meta.
- Visible focus with the app's `#3B82F6` ring.
- All motion off under reduced motion.
- Captions on every video, and alt text describing what each screen shows.

---

## 11. Build order

Each phase ends with a check I run myself (screenshots at 1440 and 390, Lighthouse, a form test) before moving on.

| Phase | Work | Done when |
|---|---|---|
| **0. Foundations** | New tokens in `globals.css` (section 8.1). Geist + Geist Mono. Header, footer and wordmark. Remove orange everywhere. Delete `DESIGN-cursor.md`; write `DESIGN.md` for the new system. | Every existing page renders in the new system with no orange left (`grep -ri f54e00` returns nothing). |
| **1. Assets** | Recapture the app's screens at 2× dark. Record 3 loops. Bake the 3 robot point clouds from the Menagerie meshes. Grade the rollout frames. | Assets sit in `/public/media` under budget, with licence notes in `/public/media/CREDITS.md`. |
| **2. Home** | Sections 1 to 11 of `/`, the hero robot, the decode headline, the pinned walk-through, reduced-motion stills. | Side-by-side screenshots against SpaceX, xAI and Figure at the same size; LCP under 2 s. |
| **3. Download + releases** | The `kepler-releases` repo, `publish-release.mjs`, `/download`, `/changelog` + RSS. | Clicking Download on both Mac types fetches the real DMG and its SHA-256 matches. |
| **4. Product + docs** | `/product` with its sub-nav. `/docs` rendered from the app repo's Markdown, with search. | Every docs page from the list renders and links resolve (the app repo's `links:check` pattern). |
| **5. Research, company, careers, pricing** | Move the blog with redirects. Write the company and careers copy from facts. Pricing per your decision. | Old `/blog/*` URLs return 308 to `/research/*`. |
| **6. Forms + legal** | `/api/forms` with Resend, rate limit and honeypot. Updates double opt-in. Privacy, terms and security pages; drop the redirects. | A test submission reaches your inbox and the auto-reply arrives; the 11th request in a minute is refused. |
| **7. SEO + polish** | Per-page OG images, sitemap, RSS, 404, metadata. A full screenshot pass desktop and mobile, then one fix batch. | Lighthouse ≥ 95 on Home, Download and Docs; no console errors. |
| **8. Ship** | Preview deploy on Vercel for you to click through, then production on kyroslabs.tech. | You've approved the preview. |

---

## 12. Decisions only you can make

I'll take the recommended option unless you say otherwise. Items 1 and 2 need your OK because they are public.

1. **A public releases repo** (`kyroslabs/kepler-releases`) so anyone can download the DMG. *Recommended: yes.* Without it the Download button has nothing to point at.
2. **Going live:** deploying to kyroslabs.tech replaces the current site. I'll send you the preview link first.
3. **Pricing wording:** "Free during beta" with no future price stated. *Recommended*, since nothing is decided.
4. **People on `/company`:** names, photos and one line each, which only you can provide. If you'd rather not show faces yet, the page runs without them and still reads complete.
5. **Headline:** use the release page's line ("Test robot models fairly. Catch the bad episodes. Prove what changed."). *Recommended*, because it's already true and approved. The alternative is a shorter, more sci-fi line in the hero with this one as the subline.

---

## Appendix: screenshots in `shots/`

| File | What |
|---|---|
| `fav-heroes.jpg` | Heroes of 1X, Figure, SpaceX, xAI, Anduril and OpenAI side by side |
| `m-anduril.jpg`, `m-spacex.jpg`, `m-figure.jpg` | Hero over 9 seconds, then a scroll reveal before and after |
| `<site>-home.jpg` | Each homepage top to bottom, read left to right |
| `spacex-starship.jpg`, `anduril-lattice.jpg`, `1x-neo.jpg`, `foxglove-product.jpg`, `runway-robotics.jpg`, `linear-pricing.jpg` | Product and pricing pages |
| `kepler-site-now.jpg`, `kepler-site-home.jpg`, `kepler-app-home.png` | Kepler today |
| `x-posts.jpg` | Images from the strongest X design posts |
| `../site-values.txt` | Per-site extracted values: H1 font, size, weight and tracking; body; colours; CTAs; nav; footer; libraries; video and canvas counts; fonts |

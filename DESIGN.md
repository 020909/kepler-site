---
name: Kepler
description: Marketing site for Kepler, a macOS instrument that tests robot models fairly. Instrument black, one white, measured values in mono.
colors:
  void: "#000000"
  canvas: "#070709"
  well: "#050507"
  surface: "#111114"
  elevated: "#15151a"
  raised: "#1e1e24"
  hairline: "rgba(255, 255, 255, 0.06)"
  hairline-strong: "rgba(255, 255, 255, 0.12)"
  ink: "#f5f5f7"
  ink-hover: "#e6e6ea"
  charcoal: "#d6d7de"
  body: "#bcbdc6"
  mute: "#87888f"
  ash: "#636470"
  stone: "#4b4c55"
  focus: "#3b82f6"
  pass: "#59d499"
  warn: "#ffc533"
  fail: "#ff6161"
  sheet: "#f2f2f0"
  sheet-ink: "#0b0b0d"
  sheet-mute: "#55565e"
  sheet-rule: "rgba(7, 7, 9, 0.12)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"ss01\" 1"
  small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" 1, \"zero\" 1"
rounded:
  sm: "4px"
  media: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  section-sm: "64px"
  section-md: "96px"
  section-lg: "128px"
  content: "1200px"
  bleed: "1440px"
  prose: "680px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-primary-lg:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "40px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    rounded: "{rounded.full}"
  sim-badge:
    backgroundColor: "{colors.void}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.full}"
    padding: "0 10px"
    height: "24px"
  media-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.media}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.media}"
    padding: "32px"
  field:
    backgroundColor: "{colors.void}"
    textColor: "{colors.ink}"
    rounded: "{rounded.media}"
    padding: "0 14px"
    height: "44px"
  nav-link:
    textColor: "{colors.mute}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  nav-link-active:
    textColor: "{colors.ink}"
---

# Design System: Kepler

## Overview

**Creative North Star: "A Precision Instrument Photographed at Night"**

Near-black and void, one white, a grey ramp taken from the Kepler app's own tokens. The robot, the product screens and the instrument readouts carry the volume; type stays small, medium-weight and certain. Depth comes from tone steps and hairline rules, never shadows. Measured values (versions, sizes, hashes, intervals, figure references) are set in Geist Mono; everything else is Geist.

One theme: dark. The single exception is the light research sheet (`sheet`), used for trust content (the limits list, research posts). Hue exists only inside product data (pass, warn, fail) and the focus ring.

**Key Characteristics:**
- Monochrome instrument black with one white; no brand hue, no orange anywhere.
- Hairline rules at 6% and 12% white do the structural work.
- Pill controls, 6px media frames, flat surfaces.
- Two-tone statements: the claim in ink, the qualification in mute.
- Real product screens only, each carrying a "Simulation only" badge.
- Motion is one-shot and expo-eased; all of it collapses under reduced motion.

## Colors

A monochrome ramp from pure void to near-white, plus three status hues that only appear inside product data.

### Primary
- **Instrument White** (ink): headings, primary button fill, active nav, link text, selection background. The only "accent".

### Neutral
- **Pure Void** (void): media wells, the hero, the closing section, alternating product sections, code blocks, form fields.
- **Instrument Black** (canvas): the page canvas and default section tone.
- **Surface / Elevated / Raised** (surface, elevated, raised): tonal steps for panels, the scrolled header (elevated at 80% with 20px blur), and secondary-button hover.
- **Hairline / Hairline Strong** (hairline, hairline-strong): all dividers, table rules, media-frame borders, outline buttons and fields.
- **Text ramp**: charcoal for inline code and badge text, body for running copy, mute for secondary copy, captions and the second half of statements. Ash is for list markers only, stone for the scrollbar thumb; neither carries text.
- **Research Sheet** (sheet, sheet-ink, sheet-mute, sheet-rule): the one light surface, with its own ink, mute and rule.

### Status (product data only)
- **Pass / Warn / Fail** (pass, warn, fail): verdicts in terminals and product data; fail also marks form errors and the destructive button.
- **Focus Blue** (focus): the 2px focus outline, offset 2px.

### Named Rules
**The No-Hue Rule.** No brand color. Hue appears only as pass/warn/fail inside product data and as the focus ring. Never orange.

**The Hairline Rule.** Structure is drawn with 1px rules at 6% (default) or 12% (frames, controls, table heads) white; on the sheet, 12% black.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist, stylistic set `ss01` on
**Label/Mono Font:** Geist Mono (with ui-monospace, SFMono-Regular, Menlo)

**Character:** One grotesque at weight 500 for every heading, tightly tracked; mono only where a value was measured or a row is labelled.

### Hierarchy
- **Display** (500, 56px desktop; 38px mobile, 46px sm): the hero headline, page headers (40px mobile) and the closing statement.
- **Headline** (500, 40px desktop, 30px/1.12 mobile): section statements.
- **Title** (500, 28px): sub-section titles. List-item headings drop to 16–17px.
- **Lede** (400, 18px): one paragraph under a page header or closing statement, max ~672px.
- **Body** (400, 16px, 1.625): running copy in body grey. Docs prose 15/1.6 at 72ch; research posts 18/30 at 680px on the sheet.
- **Small** (14px): list details, spec tables, caveats. Captions 13px mute.
- **Label** (Geist Mono 500, 11px, 0.08em, uppercase, tabular): release meta lines, figure references, spec-row and table-head labels, post metadata.

### Named Rules
**The Two-Tone Statement Rule.** Section headings state the claim in ink and continue the qualification in mute within the same heading.

**The Measured-Mono Rule.** Mono is for values and data labels (version, size, SHA-256, dates, fig refs, spec rows). It is not a decorative label above headings.

## Layout

Content container 1200px; the header, hero and footer wordmark run to a 1440px bleed. Gutters 20px mobile, 40px from md. Sections stack vertically at 64px (mobile) / 96px (md) padding, opened up to 128px for emphasis sections and 112–160px for the close. Page headers clear the fixed 64px header with 144px/176px top padding.

Two-column sections use a 12-column grid: text in 4–5 columns, media in 7–8. Lists sit as hairline-topped rows or as cells in a `gap-px` grid over a hairline background. Engineering-drawing column guides (four 1px hairline columns, lg and up) appear on at most two sections; they currently appear on the runtimes section.

The hero is full-bleed void at 100svh: point-cloud robot across the right ~58%, copy bottom-left in a 640px column, the episode trace bottom-right at lg.

## Elevation & Depth

Flat. No box-shadows anywhere in the build. Depth is tonal (void < well < canvas < surface < elevated < raised) plus hairline borders. The only translucency is the scrolled header (elevated at 80%, 20px backdrop blur) and the Simulation-only badge (void at 70%, small blur). The hero carries a 5% film grain overlay; nothing else does.

### Named Rules
**The No-Shadow Rule.** Surfaces separate by tone step and hairline, never by drop shadow.

## Shapes

Two shapes do almost everything: full pills for every control (buttons, nav links, badges, the email field) and a 6px radius for anything that frames content (product screens, panels, fields, code blocks). Inline code is 4px. Corners are never larger than 8px on content.

## Components

### Buttons
- **Shape:** pill (full radius), 1px border transparent by default.
- **Primary:** ink fill, canvas text, 14px medium, 40px tall with 20px padding; large is 48px/24px/15px, small 32px/14px/13px.
- **Outline:** hairline-strong border, ink text; hover border 25% white plus 4% white fill.
- **Ghost:** body text, no fill; hover 5% white fill and ink text.
- **Secondary:** elevated fill, raised on hover.
- **Transitions:** colour and border only, 140ms snap easing. Disabled is 40% opacity.
- Hero and close always pair Download (primary, large) with Read the docs (outline, large, trailing arrow).

### Simulation-only badge
- Pill, 24px tall, hairline-strong border, void at 70% with blur, Geist Mono 10.5px uppercase charcoal, a 6px mute dot. Sits bottom-right (or top-right) inside every product screen, and the phrase "Simulation only" closes the hero meta line.

### Product screen (figure)
- 6px frame, hairline-strong border, surface background, clip-reveal on scroll. Caption below at 13px mute with an optional mono fig ref.

### Spec table
- Rows separated by hairline rules; label left in mono 11px uppercase mute, value right in ink, tabular figures.

### Panels
- 6px radius, hairline-strong border, surface fill, 32px padding (pricing, form success).

### Inputs / Fields
- **Form field:** 44px, 6px radius, hairline-strong border, void fill, 15px ink text, mute placeholder; focus brightens the border to 30% white.
- **Inline email field:** pill, 40px, hairline-strong border with a 32px ink round submit inside.
- **Error:** 13px fail text below the field, linked by aria-describedby.

### Navigation
- Fixed 64px header, transparent at top; past 8px scroll it gains a hairline bottom border and the elevated/80% blurred fill (300ms expo). Links are 14px mute pills, ink on hover and when current. Download is a small primary pill on the right. Mobile: full-height top sheet with 20px links on hairline rows.
- Footer: void, 13px ink column titles, 13px mute links, mono build line, and a 6%-ink Geist wordmark set across the full bleed.

### Hero instrument
- White point cloud (rgb 0.96/0.96/0.97) that assembles once from noise; an episode trace drawn as a single 1px line at 55% ink over an 8% baseline, sweeping in once over 2200ms after 300ms.

### Motion
- Easing: `ease-out-expo` (cubic-bezier(0.19, 1, 0.22, 1)) for reveals and arrivals; `ease-snap` (cubic-bezier(0.25, 1, 0.5, 1)) for hover state at 140ms.
- Header items fade in over 400ms with a 40ms stagger. Media reveals by clip from the bottom (700ms, from 40% opacity); text rises 12px (700ms). The hero meta line decodes once from glyphs (900ms).
- Under `prefers-reduced-motion` all animations and transitions collapse to 0.01ms.

## Do's and Don'ts

### Do:
- **Do** keep the palette to the frontmatter neutrals and ink; use pass/warn/fail only for product verdicts and errors.
- **Do** put a "Simulation only" badge on every product screen and keep the phrase in release meta lines.
- **Do** show real product screens and real robot models only, framed at 6px with a hairline-strong border and a caption.
- **Do** write section headings as two-tone statements (ink claim, mute rest).
- **Do** set versions, sizes, hashes, dates and figure refs in Geist Mono with tabular figures.
- **Do** keep every control a pill and every transition 140ms snap for hover, 700ms expo for reveals.

### Don't:
- **Don't** introduce a brand hue, gradient accent, or anything orange.
- **Don't** use drop shadows; step tone or add a hairline instead.
- **Don't** put a mono uppercase label above a heading as an eyebrow.
- **Don't** use mockups or illustrated product UI in place of shipped screens.
- **Don't** replay arrival motion: the robot assembly, trace sweep and decode each run once per load (the cloud's faint idle drift is the only continuous motion).

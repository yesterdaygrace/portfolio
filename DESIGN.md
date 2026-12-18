---
name: Kevin Van Diesel Chansa — Engineering Portfolio
description: Ink-blue vellum, parchment type, and terracotta annotations for verified systems case studies.
colors:
  ink: "#2E3344"
  ink-alt: "#353A4A"
  ink-deep: "#252A37"
  ink-mid: "#3B4051"
  parchment: "#F7F1E2"
  parchment-2: "rgba(247, 241, 226, 0.84)"
  parchment-3: "rgba(247, 241, 226, 0.68)"
  blush-emphasis: "#F3C8B4"
  terracotta: "#D8A08A"
  terracotta-deep: "#7E5246"
  hairline: "rgba(247, 241, 226, 0.20)"
  hairline-hover: "rgba(247, 241, 226, 0.38)"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "72px"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.parchment}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
  button-outline-hover:
    textColor: "{colors.blush-emphasis}"
  button-solid:
    backgroundColor: "{colors.parchment}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
  button-solid-hover:
    backgroundColor: "{colors.blush-emphasis}"
    textColor: "{colors.ink-deep}"
  button-accent:
    backgroundColor: "transparent"
    textColor: "{colors.terracotta}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
---

# Design System: Kevin Van Diesel Chansa — Engineering Portfolio

<!-- Qualitative language (North Star, color names, philosophy) was inferred from the incumbent code during an unattended run and has not been confirmed by the owner. Tokens are extracted verbatim from src/index.css. -->

## Overview

**Creative North Star: "The Night Vellum"**

A draughtsman's sheet laid on an ink-blue desk at night: parchment-coloured type on deep blue-grey, annotated in terracotta like pencil notes on an architectural drawing. The system exists to make engineering case studies feel like reviewed technical drawings, not marketing pages, which suits a technical reader checking whether the claims hold up.

Density is editorial: generous section rhythm (96px vertical on desktop), one strong serif headline per section, and body copy held to readable measures. Character comes from the type pairing and the annotation colour, never from decoration. Everything is square-cornered and hairline-bordered; depth comes from tonal ink layers, not shadows.

**Key Characteristics:**
- Dark-only (`color-scheme: dark`), ink-blue ground, parchment foreground.
- Upright Cormorant Garamond 600 headlines with italic terracotta-blush emphasis.
- Courier Prime uppercase labels as the "annotation" voice.
- Zero radius, 1px translucent hairlines, tonal layering.
- Restrained, scroll-linked motion that always respects reduced motion.

## Colors

A low-chroma, warm-on-cool palette: ink-blue surfaces, parchment text, and one terracotta family used as annotation.

### Primary
- **Terracotta Annotation** (#D8A08A): section and hero labels, mono tech lines, nav social icons, accent buttons. The "pencil note" colour.
- **Blush Emphasis** (#F3C8B4): italic emphasis words inside headlines, hover text, focus outline (2px, 3px offset).
- **Deep Terracotta** (#7E5246): selection background (at 55%) and accent-button hover fill (at 34%).

### Neutral
- **Ink** (#2E3344): page background.
- **Ink Alt** (#353A4A), **Ink Mid** (#3B4051): raised panels and side cards.
- **Ink Deep** (#252A37): deepest layer; scrollbar track; text on solid buttons.
- **Parchment** (#F7F1E2): primary text, solid-button fill.
- **Parchment 84% / 68%**: secondary and tertiary text.
- **Hairline 20% / 38%**: all borders and their hover state.

### Named Rules
**The Annotation Rule.** Terracotta marks metadata and accents (labels, tech lines, icons); it never fills large areas or carries body text.

## Typography

**Display Font:** Cormorant Garamond (Georgia fallback)
**Body Font:** DM Sans (system-ui fallback)
**Label/Mono Font:** Courier Prime (Courier New fallback)

**Character:** A bookish, upright serif for headings set against a neutral grotesque for reading, with a typewriter mono for technical annotation.

### Hierarchy
- **Display** (600, 72px → 48px mobile, 0.95): hero title only.
- **Headline** (600, 48px → 36px mobile, 1.0): `.section-title` / h2.
- **Title** (600, 34px → 28px mobile, 1.1): h3, lead project titles; `.project-title` at 32px.
- **Subtitle** (DM Sans 600, 24px → 20px, 1.25): h4, where the serif hands over to structural sans.
- **Lead** (400, 20px → 16px, 1.55): hero and section descriptions, max 620–680px.
- **Body** (400, 15px, 1.6): project descriptions and running copy, `.prose` max 60ch.
- **Label** (Courier Prime, 12px, 0.08em, uppercase): section labels, meta.
- **Meta** (Courier Prime, 13px): mono tech lines, dates and sub-labels inside cards and entries.

### Named Rules
**The Upright Headline Rule.** Headlines are upright 600; italics appear only as 400-weight emphasis words in Blush Emphasis.

## Layout

A single centred column, `min(100% - 48px, 1200px)` (32px gutters on mobile), with `.vellum-section` padding of 96px vertical (64px at ≤768px). Spacing follows a 4/8-based scale from 4px to 128px. Section headers sit 48px above content. One breakpoint does most of the work: 768px. Horizontal page padding elsewhere uses `clamp(1.25rem, 5vw, 4.5rem)`.

## Elevation & Depth

Flat by default. Depth is tonal: Ink Deep → Ink → Ink Alt/Mid layers separated by 1px hairlines. The only shadow is `shadow-2xl` on the mobile nav drawer, over a `#181B25` 70% scrim with backdrop blur. The fixed navbar uses `backdrop-blur-md` with a bottom hairline.

## Shapes

Strictly square: radius 0 on buttons, cards, chips and even the scrollbar thumb. Form is drawn with 1px translucent parchment hairlines that brighten on hover.

## Components

### Buttons
- **Shape:** square (0px).
- **Outline (`.vellum-btn`):** transparent, 1px hairline, parchment text, DM Sans 14px 600, padding 12px × 22px.
- **Solid (`.vellum-btn-solid`):** parchment fill, Ink Deep text; hover fills Blush Emphasis.
- **Accent (`.vellum-btn-accent`):** terracotta border and text; hover fills Deep Terracotta at 34%.
- **Hover / Active:** 1px lift on hover (150ms, cubic-bezier(0.25, 1, 0.5, 1)); press is scale 0.98 + 1px down in 80ms.
- **Focus:** 2px Blush Emphasis outline, 3px offset.

### Navigation
Fixed top bar with blur and a bottom hairline; italic Cormorant wordmark; DM Sans 14px 500 links with transparent borders that appear on hover/active; a small outline CTA and terracotta social icons. Below 768px it becomes a drop-down drawer (220ms ease-out-expo) with hairline-separated rows and terracotta → arrows.

### Section Header (signature)
Mono terracotta label → Cormorant headline (with optional italic emphasis) → 20px DM Sans lead. Every page and section title sharpens word by word once as it enters (blur 4px → 0, slight 3° rotation settling), on all screen sizes; everything else fades and rises once.

## Do's and Don'ts

### Do:
- **Do** keep every surface in the ink family and every border a 1px parchment hairline at 20% (38% on hover).
- **Do** use Courier Prime uppercase 12px / 0.08em for labels and metadata.
- **Do** put emphasis in italic Cormorant 400 Blush Emphasis inside headlines.
- **Do** gate all motion behind `prefers-reduced-motion: no-preference`.

### Don't:
- **Don't** round corners; radius is 0 everywhere.
- **Don't** add drop shadows to cards or sections; use tonal layering.
- **Don't** use terracotta for body text or large fills.
- **Don't** introduce a light theme; the system is dark-only.

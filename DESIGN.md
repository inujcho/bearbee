---
name: Semester Date Passbook
description: Archival paper-and-ink ticket stub and correspondence ledger in Vintage Red, Pure Editorial Black, Deep Charcoal, and Archival Off-White.
colors:
  primary: "#a8544e"
  primary-deep: "#8f433e"
  editorial-black: "#1c1c1e"
  deep-charcoal: "#2b2b2d"
  archival-off-white: "#f5f6f7"
  rule-hairline: "rgba(43, 43, 45, 0.24)"
  charcoal-muted: "rgba(43, 43, 45, 0.78)"
  white-muted: "rgba(245, 246, 247, 0.92)"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, \"Helvetica Neue\", Helvetica, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "20px"
  lg: "32px"
  xl: "48px"
  2xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.archival-off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.editorial-black}"
    textColor: "{colors.archival-off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.deep-charcoal}"
  button-outline:
    backgroundColor: "{colors.archival-off-white}"
    textColor: "{colors.editorial-black}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  card-ticket-stub:
    backgroundColor: "{colors.archival-off-white}"
    textColor: "{colors.deep-charcoal}"
    rounded: "{rounded.none}"
    padding: "20px"
  card-ledger-selected:
    backgroundColor: "{colors.editorial-black}"
    textColor: "{colors.archival-off-white}"
    rounded: "{rounded.none}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.archival-off-white}"
    textColor: "{colors.editorial-black}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  badge-cashed-in:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.archival-off-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
---

# Design System: Semester Date Passbook

## Overview

**Creative North Star: "The Archival Ticket Stub & Correspondence Ledger"**

This system treats a digital date-ticket passbook like a physical piece of printed stationery: crisp 0px-radius paper stock, repeating paper-grain texture, hairline ink rules, and a single Vintage Red ink stamp reserved for the moment a ticket is claimed. Every surface is anchored in high-contrast monochrome ink and archival off-white paper so that romantic prose and personal notes read with the intimacy of a handwritten letter rather than a generic web form.

The layout pairs an authoritative Pure Editorial Black (`#1c1c1e`) header and footer frame with an expansive Archival Off-White (`#f5f6f7`) reading canvas. Interactive states rely on flat ink inversions, hairline border shifts, and a tactile 340ms stamp-press motion rather than soft drop shadows or rounded SaaS cards.

**Key Characteristics:**
- Zero-radius (`0px`) rectilinear geometry across every ticket stub, ledger cell, button, input, and status stamp
- Repeating `256px` paper-grain overlay (`paper-grain`) unifying light and dark editorial bands
- Three-voice editorial typography pairing `Cormorant Garamond` headings, `Newsreader` prose, and uppercase `Archivo` metadata
- Single-accent Vintage Red (`#a8544e`) reserved for primary actions, redemption stamps, focus rings, and personal note accents

## Colors

A restrained ink-and-paper palette built on one warm Vintage Red accent and a tight monochrome neutral scale.

### Primary
- **Vintage Red** (`#a8544e`): Reserved for the primary redemption CTA (`Cash In This Ticket`), copy-message action, print-sheet CTA, the `CASHED IN` archival stamp, cashed-in status badges, personal-note blockquote rules, text selection, caret color, and keyboard focus outlines.
- **Vintage Red Deep** (`#8f433e`): Hover fill state for all Vintage Red primary buttons.

### Neutral
- **Pure Editorial Black** (`#1c1c1e`): Full-bleed header and footer band backgrounds, active ledger card fill, primary heading ink on paper, `Save Time` secondary button fill, and crisp 1px borders.
- **Deep Charcoal** (`#2b2b2d`): Default body copy ink on Archival Off-White, ticket stub outer borders, and secondary dark button hover fills.
- **Archival Off-White** (`#f5f6f7`): Root page canvas, ticket stub surface, form input backgrounds, unselected ledger cells, and reversed ink on dark or Vintage Red surfaces.
- **Hairline Rule** (`rgba(43, 43, 45, 0.24)`): Structural 1px grid dividers in the semester ledger, horizontal metadata rules, and subtle dialog header dividers.
- **Muted Charcoal** (`rgba(43, 43, 45, 0.78)`): Secondary descriptions, timestamps, serial metadata, and helper copy on light paper.
- **Muted Off-White** (`rgba(245, 246, 247, 0.92)`): Intro prose and footer attribution copy on Pure Editorial Black bands.

### Named Rules
**The One Ink Accent Rule.** Vintage Red (`#a8544e`) is reserved for redemption actions, stamped state, and editorial emphasis; never introduce secondary brand hues, pastel fills, or multi-color status palettes.

## Typography

**Display Font:** `Cormorant Garamond` (fallback `Georgia, serif`)
**Body Font:** `Newsreader` (fallback `Georgia, serif`)
**Label Font:** `Archivo` (fallback `"Helvetica Neue", Helvetica, Arial, sans-serif`)

**Character:** Literary serif headings and long-form prose paired with wide-tracked, bold uppercase sans-serif serial numbers and action labels—evoking letterpress tickets and archival ledger tabs.

### Hierarchy
- **Display** (`600`, `3rem` / `48px` on `sm+`, `1.875rem` / `30px` mobile, `1.08` line-height, `-0.02em` tracking): Header passbook title (`h1`) and active ticket stub title (`h2`).
- **Headline** (`600`, `1.875rem` / `30px`, `1.1` line-height, `-0.015em` tracking): Section titles (`All Semester Tickets`) and modal dialog titles.
- **Title** (`600`, `1.5rem` / `24px`, `1.3` line-height): Ticket stub prompt headings (`Ready to Cash In`, `Let’s Set Up a Time`) and ledger card titles.
- **Body** (`400`, `1rem` / `16px` base with `14px`–`18px` range, `1.6` line-height, `62ch`–`65ch` max measure): Ticket descriptions, personal blockquotes (italic), form inputs, and helper text.
- **Label** (`700`, `0.75rem` / `12px` buttons, `11px` serial metadata and form labels, `10px` status chips, `0.12em`–`0.16em` tracking, uppercase): Serial numbers, duration/setting metadata, button labels, and status badges.

### Named Rules
**The Editorial Trio Rule.** Use `Cormorant Garamond` exclusively for headings, `Newsreader` for readable prose and form values, and `Archivo` exclusively for uppercase tracked metadata, badges, and button labels.

## Layout

All primary content sits inside a centered `1120px` (`--max-w`) editorial column with `20px` (`px-5`) mobile gutters expanding to `32px` (`sm:px-8`) on tablet and desktop. Vertical section rhythm steps cleanly from `20px`–`48px` (`py-5 sm:py-12`) outer page padding to `56px` (`mt-14`) between the focal ticket stub and the semester ticket ledger.

The active ticket stub uses a single-column stack on mobile and splits into a `1fr 340px` two-column grid at `1024px` (`lg:`), separating the main ticket body from its dashed-perforation redemption stub. Below it, the semester ticket ledger arranges all tickets in a contiguous 1-column (`<768px`) or 2-column (`md:grid-cols-2`) hairline-bordered grid (`border-l border-t`) where adjacent cells share 1px borders without outer gaps.

## Elevation & Depth

Surfaces are **flat by default**. Depth and hierarchy come from 1px solid and dashed ink borders, full-bleed dark/light band contrast (`#1c1c1e` vs. `#f5f6f7`), and subtle `3%`–`4%` black tonal washes (`bg-[#1c1c1e]/[0.03]`, `hover:bg-[#1c1c1e]/[0.04]`) rather than cast shadows. The sole exception is the printable QR modal dialog, which pairs a `2px` backdrop blur overlay (`bg-[#1c1c1e]/80`) with a structural `1px` border.

### Named Rules
**The Flat-By-Default Rule.** Convey containment through 1px hairline borders, dashed perforations, and tonal paper contrast rather than drop shadows on cards or buttons.

## Shapes

Every interactive control, card, input, badge, and stamp uses **sharp `0px` corners**. Physical ticket cues are expressed through `1px` solid Deep Charcoal borders (`#2b2b2d`) on outer frames, `1px` dashed perforation dividers (`border-dashed border-[#2b2b2d]/45`) between the ticket body and redemption stub, a `2px` Vintage Red left accent bar on personal notes, and a `-4deg` rotated `2px` Vintage Red rectangular stamp (`CASHED IN`) that lands with a `340ms` `cubic-bezier(0.23, 1, 0.32, 1)` press animation (respecting `prefers-reduced-motion`).

## Components

Controls are tactile, border-defined, and unmistakably interactive through crisp color inversions and hairline shifts.

### Buttons
- **Shape:** Sharp rectangular corners (`0px` radius).
- **Primary:** Vintage Red (`#a8544e`) fill with Archival Off-White (`#f5f6f7`) uppercase `Archivo` label, `1px` `#1c1c1e` or `#a8544e` border, `14px 20px` padding on the primary stub CTA (`10px 16px` on form/modal actions).
- **Hover / Focus:** Shifts to Vintage Red Deep (`#8f433e`) on hover, translates `1px` down on `:active`, and displays a `2px` solid Vintage Red `:focus-visible` outline with `2px` offset.
- **Secondary / Outline:** Secondary (`Save Time`) uses `#1c1c1e` fill with `#f5f6f7` text, shifting to `#2b2b2d` on hover. Outline (`Download Calendar Hold (.ics)`) uses `#f5f6f7` fill, `1px` `rgba(43, 43, 45, 0.4)` border, and `#1c1c1e` text, shifting to `#1c1c1e` border and `5%` ink tint on hover.

### Chips
- **Style:** `0px` radius rectangular status tags in `10px` uppercase `Archivo` (`0.12em` tracking, `2px 8px` padding).
- **State:** `Cashed In` uses solid `#a8544e` fill with `#f5f6f7` text; `Ready` uses transparent fill with `1px` `rgba(43, 43, 45, 0.3)` border (or `rgba(245, 246, 247, 0.35)` when inside a selected dark ledger card).

### Cards / Containers
- **Corner Style:** Sharp `0px` radius.
- **Background:** `#f5f6f7` for the active ticket stub and unselected ledger cards; `#1c1c1e` with `#f5f6f7` text for the currently selected ledger card; `rgba(28, 28, 30, 0.03)` wash for the expanded date-coordination panel.
- **Shadow Strategy:** Flat; no drop shadows.
- **Border:** `1px` solid `#2b2b2d` on the active stub; `1px` `rgba(43, 43, 45, 0.25)` shared grid lines on ledger cards; `1px` dashed `rgba(43, 43, 45, 0.45)` on the redemption stub divider.
- **Internal Padding:** `20px`–`36px` (`p-5 sm:p-9`) on the active ticket stub; `24px` (`p-6`) on ledger cards.

### Inputs / Fields
- **Style:** `0px` radius, `1px` solid `rgba(43, 43, 45, 0.35)` border, `#f5f6f7` background, `10px 12px` (`px-3 py-2.5`) padding, `14px` `Newsreader` text, paired above with `11px` bold uppercase `Archivo` labels.
- **Focus:** Border shifts to Vintage Red (`#a8544e`) with `outline: none` on the field (keyboard `:focus-visible` uses the global `2px` Vintage Red outline).

### Signature Component: Perforated Ticket Stub & Stamp
- **Structure:** Asymmetric `1fr 340px` split with a dashed perforation line (`border-dashed`), pairing the ticket's title, serial metadata, description, and left-bordered italic personal note with the right-hand redemption stub. Upon redemption, the primary CTA is replaced by a `-4deg` tilted `CASHED IN` Vintage Red ink stamp and timestamp, expanding the date-coordination form underneath.

## Do's and Don'ts

### Do:
- **Do** keep every corner at `0px` radius across cards, buttons, inputs, badges, and dialogs.
- **Do** pair `Cormorant Garamond` headings, `Newsreader` body prose, and uppercase tracked `Archivo` labels (`0.12em`–`0.16em`).
- **Do** reserve Vintage Red (`#a8544e`) strictly for primary actions, redemption stamps, focus outlines, and note accents.
- **Do** apply the `paper-grain` texture across full-bleed header, body, footer, and modal surfaces.

### Don't:
- **Don't** add border-radius, pill buttons, or soft drop shadows to ticket cards or form controls.
- **Don't** introduce additional accent colors, gradients, or decorative icons outside the monochrome ink and Vintage Red palette.
- **Don't** exceed `65ch` on prose paragraphs inside the header or ticket body.

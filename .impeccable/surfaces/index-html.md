---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface Brief: Main Ticket Redemption & Semester Ledger

- **Scope:** Primary web experience (`index.html` / `src/App.tsx`)
- **Mode:** Experience
- **Audience:** Girlfriend (primary, scanning physical QR-code date tickets) and creator (coordinating dates and printing QR codes)
- **Job:** Scan a physical QR-code ticket, see unmistakable visual confirmation that cashing it in worked, and coordinate a date time that works for both partners.
- **Constraints:** Static GitHub Pages hosting; mobile-first QR scan flow; pinned Inu Cho editorial design system (`MASTER.md`, `tokens.css`, `tokens.json`).

## Direction contract

THESIS: A physical-ticket redemption stub and romantic correspondence ledger rather than a generic SaaS event card or pastel greeting page.
OWN-WORLD: Vintage Red (`#A8544E`), Deep Charcoal (`#2B2B2D`), Pure Editorial Black (`#1C1C1E`), and Archival Off-White (`#F5F6F7`) with subtle paper grain (`grain.png`), crisp 0px-radius hairline rules (`rgba(43,43,45,0.24)`), `Archivo` impact caps, `Cormorant Garamond` editorial headings, and `Newsreader` body prose.
STORY: Scanning a QR code lands directly on her personalized ticket stub; tapping "Cash In This Ticket" stamps the stub in Vintage Red with a date/time seal and reveals the scheduling prompt where she proposes times, downloads a calendar invite, or copies a ready-to-send note for him.
FIRST VIEWPORT: Upper editorial black band (`#1C1C1E`) introducing the couple's semester ticket passbook, flowing immediately into the active ticket stub (selector `#active-ticket-stub`) with its primary "Cash In This Ticket" action (`#cash-in-ticket-btn`) or live stamped `CASHED IN` seal above the fold.
FORM: Pinned Vintage Red & Charcoal Editorial Ticket Stub (`seed: none (pinned)` — "using product md and the attached files, MASTER.md tokens.css tokens.json ... Keep the portfolio layout itself bespoke").
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

# AVIT Laundry social kit

Renders on-brand Facebook / Instagram / LinkedIn image carousels from HTML
shells, so every post shares one visual system instead of being designed from
scratch. Built from the brand kit in `marketing/brandkit/` and modeled on the
same kit ClockTap uses for its own marketing posts.

## Quick start

```bash
npm run marketing:render <slug>      # render one post
npm run marketing:render -- --all    # render every post
npm run brandkit:render              # rebuild the brand kit PDF + previews
```

Output PNGs land in `marketing/output/<slug>/`, gitignored — commit the
sources (`frames.json`, any bespoke `*.html`), not the renders. First run
needs a Chromium binary: `npx playwright install chromium` (already done in
this checkout).

## The brand kit (`marketing/brandkit/`)

`brandkit.html` is the source of truth for the palette, the font set and the
logo lockups — a 4-page A4 document (cover, colours, fonts, logo assets) that
Chromium renders to `marketing/output/brandkit/AVIT-Laundry-Brand-Kit.pdf`
plus one PNG preview per page. Edit the HTML and re-render; never hand-edit
the PDF.

v1.1 (Aug 2026) replaces the earlier `Avit-Laundry-Brand-Kit.pdf` v1.0, which
had no source file in the repo and spelled the brand "Avit Laundry". It is
**AVIT Laundry**, and the lead colour is **AVIT Violet**. Section 02 now
documents the three stand-in faces that actually render today instead of
listing the unlicensed faces alone.

Everything in the kit traces back to this repo — the palette and font
variables to `marketing/lib/frame.css`, the lockups to `public/images/`. Keep
those three in step: change a token in one, change it in all.

## Brand assets (`public/images/`)

The mark is a washing machine icon (rounded square, door slot + indicator dot,
drum with a crescent highlight), paired with the "AVIT LAUNDRY" wordmark. Each
comes in a colour (Avit Violet) and white variant — use white on the navy/violet
shells, colour on the lilac/white ones. All are pre-trimmed to their content
bounding box so they scale predictably at any CSS height.

| File | Shape | Use |
| --- | --- | --- |
| `AVIT_LAUNDRY_ICON.png` / `_WHITE.png` | Icon only, square | Small marks, mobile nav |
| `AVIT_LAUNDRY_ICON_BOLD.png` | Icon only, bolder stroke, fills frame | Large watermarks / hero use |
| `AVIT_LAUNDRY_HORIZONTAL.png` / `_WHITE.png` | Icon + wordmark side by side | The `.brand` lockup in every shell; desktop nav |
| `AVIT_LAUNDRY_STACKED.png` / `_WHITE.png` | Icon above wordmark | Square/profile contexts |

`AVIT_LAUNDRY_LOGO.svg` and `AVIT_LAUNDRY_HORIZONTAL.svg` are an older,
incorrect icon design (kept in the repo but unreferenced) — don't use them for
new work.

## Brand tokens (`marketing/lib/frame.css`)

| Token | Hex | Use |
| --- | --- | --- |
| `--violet` | `#5F50E6` | Primary — logo, buttons, title cards, main fill |
| `--yellow` | `#FFDE59` | Accent only — highlights, CTAs, price tags. Never a large field. |
| `--lilac` | `#F0F0FD` | Surface — default background instead of white |
| `--navy` | `#181439` | Text/dark — body copy and dark backgrounds instead of black |

Suggested balance per frame, straight from the brand kit: Lilac 50% / Violet
30% / Navy 12% / Yellow 8%. Yellow text needs a navy or violet field behind
it — never place it on white or lilac.

**Never colour a single word inside a headline.** Every `em` in `frame.css`
inherits its colour on purpose — a tinted word in every frame is a template
signature. Colour marks data (a chip, a stat, a CTA pill), never a word in a
sentence.

## Font caveat — read before designing a new frame

The brand kit specs four faces. Only one is the real, licensed thing today —
the other three are filled in with a free Google Fonts face chosen to match
each spec'd face's character, not with Fredoka everywhere:

| Face | Role | CSS var | Status |
| --- | --- | --- | --- |
| Borsok | Display / headlines | `--font-display` | **Not installed** — standing in with **Baloo 2** |
| Fredoka | Workhorse — subheadings, UI, body | `--font-body` | Google Fonts, live (the real face) |
| Betm Rounded | Supporting copy, subtitles | `--font-support` | **Not installed** — standing in with **Nunito** |
| TT Milks Casual Pie Base | Playful accents, promo stickers | `--font-accent` | **Not installed** — standing in with **Bagel Fat One**, not yet used by any shell |

When licensed files for the other three arrive, add `@font-face` rules at the
top of `frame.css` and repoint the matching variable — no shell HTML needs to
change. Flag it if the licensed files can't be found; the brand kit itself
asks for this to be confirmed before design work starts.

## Branches

Confirmed directly by the owner (2026-08-06) — not all are in the live
codebase yet, so check the "In codebase" column before treating one as
already sourced there.

| Branch | Address | Phone | In codebase |
| --- | --- | --- | --- |
| Paliparan 1, Dasmariñas | BLK 1 LOT 10 Terra Alta Homes, Paliparan 1, Dasmariñas, Cavite | 0976 339 9092 | Yes — `components/TopNavbar.js` |
| Salitran I, Dasmariñas | Brel Commercial Bldg., Salitran I, Dasmariñas, Cavite | 0976 236 0850 | No |
| Silang | Kiamzon Bldg., Poblacion II, Silang, Cavite | 0976 590 9498 | No |

All branches: open Monday to Sunday, 7:00 AM to 7:00 PM. One shared Facebook
Page across all branches: `facebook.com/avit.laundry`.

## Services & pricing

Confirmed directly by the owner (2026-08-14), from the live service price
list. This supersedes the ₱180 "Wash & Fold" figure sourced from an older
sample receipt in `marketing/posts/avit-rewards-coming-soon/POST.md` — use
the table below going forward.

| Service | Price | What it covers |
| --- | --- | --- |
| Full Service (default) | ₱210 | Wash, Dry & Fold |
| Express Service | ₱310 | Same Day Service |
| Own Detergent and Fabcon | ₱200 | Customer-provided detergent and fabric conditioner |
| Dry Only | ₱110 | Drying service only |
| Wash Only | ₱110 | Washing service only |

**Not yet confirmed:** which branch(es) offer Express Service, and the
cutoff time for a same-day guarantee. Don't state either in copy until the
owner confirms them.

## The shells (`marketing/lib/templates/`)

| Template | Surface | Reach for it when |
| --- | --- | --- |
| `cover.html` | Navy, centred, chips + CTA pill | The classic offer frame — default opener. |
| `poster.html` | Navy, full-bleed, left-aligned | One sentence to be read, not studied. Openers, closers. |
| `paper.html` | Cloud Lilac, editorial | A claim with a supporting figure or image underneath. The only light shell besides Card. |
| `card.html` | Violet field, white sheet | Colour owns the frame, content stays on paper (e.g. the QR code post). |
| `screen.html` | Navy, caption over a framed capture | One real site screenshot, framed. Never a CSS rebuild of the UI. |
| `rail.html` | Navy, dotted milestone rail | A dated sequence — how-it-works in 3 steps, a branch opening countdown. |

`cover`, `poster`, `paper` and `card` share one slot contract — `label` /
`well` / `heading` / `sub` / `foot` (`cover` additionally takes `chips` and
`url`) — so swapping the shell for a neighbour in `frames.json` is a
one-word change. **Alternate shells so no two neighbours in a carousel
match** — a run of identical dark centred frames reads as a template and
gets scrolled past.

### `"light": true` — put a night shell on Cloud Lilac

Four of the six shells (`cover`, `poster`, `rail`, `screen`) are navy, so a
carousel built from them alone lands nowhere near the Lilac 50 / Violet 30 /
Navy 12 balance the brand kit asks for — it reads far darker than the brand.
Add `"light": true` to a frame in `frames.json` to flip any of them onto
Cloud Lilac; the renderer repoints the type, chips, rules and rail dots, and
swaps the `_WHITE` lockups for their colour twins automatically.

`paper` is already lilac and `card` already violet, so neither needs it.
Reach for a navy frame when you want one deliberate dark beat in a carousel,
not as the default.

## Building a post

```
marketing/posts/<slug>/
  POST.md        copy, image order, sourcing notes
  frames.json     frame list, slots, per-frame CSS var overrides
  *.html          only frames that are genuinely bespoke
```

See `marketing/posts/pickup-and-scan-to-pay/` for a worked example (3 frames,
zero bespoke HTML, all content sourced from the live site).

Rules that keep it from reading as generated:

- **Never invent a claim.** Prices, hours, phone, address, and payment
  methods should trace back to something already in the repo
  (`components/TopNavbar.js`, `components/home/HomeHeroSection.js`), the
  Branches or Services & pricing tables above, or a real asset in
  `public/images/`. No production site URL is confirmed live in this repo
  yet — point CTAs at the confirmed Facebook Page
  (`facebook.com/avit.laundry`) until one exists.
- **Screens must be real captures**, wrapped in `screen.html` — never a CSS
  rebuild of the site, which drifts the moment either one changes.
- **Furniture may repeat** (the logo, a phone number, a price) but don't
  repeat a sentence the copy already carries — the image should carry
  evidence the copy doesn't (a figure, a screen, a real QR code).

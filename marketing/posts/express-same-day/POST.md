# Express Service — same-day laundry (Facebook Page post)

Announces the real Express Service tier — same-day wash, dry & fold — using
the actual price list the owner confirmed 2026-08-14. No bespoke HTML; all
3 frames are shared shells.

## Source files

- `frames.json` — 3 frames, all from shared `lib/templates/`: `cover.html`,
  `rail.html`, `card.html`. Nothing bespoke.

## Sourcing notes

- Express Service price (₱310) and Full Service price (₱210, used here for
  contrast) come from the Services & pricing table in `marketing/README.md`,
  confirmed by the owner 2026-08-14. See also
  `avit_laundry_services_pricing` in project memory.
- Phone (+63 976 339 9092) and hours (Mon–Sun, 7am–7pm) come from
  `components/TopNavbar.js`.
- CTA points at the confirmed Facebook Page (`facebook.com/avit.laundry`) —
  no production site URL is confirmed live.
- **Deliberately not stated:** which branch(es) offer Express Service, and
  the cutoff time for a same-day guarantee. Neither is confirmed anywhere.
  Copy routes people to call/message instead of inventing a time — do not
  add a cutoff or branch scope without confirming with the owner first.

Re-render after edits: `npm run marketing:render express-same-day`

## Images (upload in this order)

1. `01-teaser.png` — "Need it back today? Try Express." + ₱310 chip
2. `02-how-it-works.png` — 3-step rail: drop off → same-day wash → pick up/delivered
3. `03-get-in-touch.png` — CTA closer with the phone number

## Primary post

Need it back today? Try Express.

Same-day wash, dry & fold for ₱310 — regular Full Service is ₱210. Drop off or book a pickup, and we'll have it washed, dried, and folded the same day.

Message or call us to confirm today's cutoff time.

📞 +63 976 339 9092
🕐 Open daily, 7:00 AM to 7:00 PM

https://facebook.com/avit.laundry

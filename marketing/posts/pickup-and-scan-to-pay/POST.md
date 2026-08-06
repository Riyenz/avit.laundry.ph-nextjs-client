# Pickup & scan-to-pay (Facebook Page post)

Reference carousel proving out the social kit end to end — pulls only content
already live in the codebase, so it doubles as a real, postable set of frames.

## Source files

- `frames.json` — 3 frames, all from shared `lib/templates/`: `cover.html`,
  `paper.html`, `card.html`. Nothing bespoke, so this post carries no extra HTML.

## Sourcing notes

- Hours (Mon–Sun, 7am–7pm), phone (+63 976 339 9092), and address (BLK 1 LOT 10
  Terra Alta Homes, Dasmariñas, Cavite) come from `components/TopNavbar.js`.
- Payment methods (GCash, PayMaya, ShopeePay, credit/debit card) come from
  `components/home/HomeHeroSection.js`.
- The scan-to-pay QR is the real asset at `public/images/AVIT_LAUNDRY_SCAN_TO_PAY.png`.
- CTA points at the confirmed Facebook Page (`components/TopNavbar.js` socials
  list) rather than a website domain — no production URL is confirmed live in
  this repo yet. Swap the `url` slot in `frames.json` once one is.

Re-render after edits: `npm run marketing:render pickup-and-scan-to-pay`

## Images (upload in this order)

1. `01-cover.png` — "Wash, dry, fold — picked up and delivered."
2. `02-scan-to-pay.png` — "No cash? No problem." with the real QR code
3. `03-book.png` — "Book a pickup today." with the phone number

## Primary post

Wash, dry, fold — picked up and delivered.

Skip the trip to the laundromat. We collect your load, clean it, and bring it back to your door. No cash on hand? Scan the QR at pickup or drop-off and pay with GCash, PayMaya, ShopeePay, or a credit/debit card.

Open Mon–Sun, 7am–7pm.

https://facebook.com/avit.laundry

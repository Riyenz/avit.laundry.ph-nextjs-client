# AVIT Rewards — coming soon (Facebook Page teaser)

Pre-launch tease for a loyalty program that doesn't exist yet: earn "Bubble
Points" automatically on every paid order, redeem them for a free load by
verifying your phone with an OTP. Nothing here traces back to a real,
shipped feature — flag this clearly before publishing.

"Bubble Points" is a proposed currency name, not a confirmed one — picked to
echo the brand's existing laundry-bubble motif (see the `.bubbles` treatment
in `cover.html` / `frame.css`), the way Starbucks calls its currency
"Stars". Swap it if the real program settles on something else.

## The mechanic (as pitched, not yet built) — get this right before editing copy

1. **Earning is automatic, not a claim step.** Every paid order earns Bubble
   Points on its own — there's nothing the customer has to do, and nothing
   to claim per-order. The receipt just surfaces what was earned.
2. **Redemption is what needs phone + OTP**, not earning. When a customer
   wants to cash in their accumulated points for a free load, their phone
   number gets matched to their name/order history, they receive a
   one-time OTP by SMS, and verifying it is what unlocks the redemption.
3. **The points-per-free-load threshold is not decided yet.** Don't invent
   or imply a specific number (e.g. "500 points", "260 to go") anywhere in
   this post — earlier drafts did this and it was wrong. Keep redemption
   copy qualitative ("enough points for a free load") until the owner sets
   the real rate.

This replaces two earlier drafts: one mocked up a full rewards app (3
phone-screen variants, scrapped in favor of a receipt + SMS flow since
that's more realistic to actually ship), and the next one framed the OTP as
claiming a specific order's points rather than verifying identity at
redemption — both wrong in ways worth knowing about if this post gets
revisited.

## Source files

- `frames.json` — 2 frames from shared `lib/templates/` (`cover.html`,
  `rail.html`), plus 2 bespoke mocks: `receipt-mock.html` and
  `otp-mock.html`. Neither the receipt system nor the OTP flow exists yet
  in this repo, so there's no real capture to wrap in `screen.html` — both
  are built the same way `screen.html` frames a real one (caption + note
  above a device/document), just with CSS standing in for the missing
  screenshot.
- `receipt-mock.html` is styled to echo the shape of AVIT's actual job-order
  receipt (icon header, JOB ORDER title, dashed dividers, itemized rows,
  boxed balance) with a "Bubble Points earned" line added on top —
  everything above that line mirrors what the receipt already looks like
  today. The footer notes points are added automatically and redeemable
  via OTP "anytime" — it does NOT say "claim this receipt's points",
  because there's no such step.
- `otp-mock.html` deliberately looks like the phone's stock Messages app,
  not a branded AVIT screen — the whole pitch is that no app install is
  needed. The message is framed as redemption ("you have enough for a free
  load, verify to redeem"), not as claiming a specific order's points.

## What's confirmed vs. illustrative

- **Confirmed:** the branch name, address, and pricing shape in the receipt
  mock (AVIT Laundry – Paliparan 1, BLK 1 LOT 10 Terra Alta Homes,
  Dasmariñas, Cavite; Wash & Fold ₱180/load, ₱50 delivery fee) come from the
  Branches table in `marketing/README.md` and match a real reference
  receipt the owner shared. The existing "Keep this receipt to claim your
  laundry" footer line is real, kept verbatim. The Facebook Page CTA is
  real (`components/TopNavbar.js`). The mechanic shape itself (automatic
  earn, OTP-gated redemption) is confirmed by the owner.
- **Illustrative, not real numbers:** the customer name ("Juan Dela Cruz" —
  a generic PH placeholder, matching the sample receipt style), the earn
  amount shown on the receipt (+41 pts, from an illustrative ₱10 = 1 point
  rate applied to a ₱410 order), and the OTP code are placeholders to make
  the mocks look believable.
- **Deliberately absent — not a placeholder, a genuine unknown:** the
  points-per-free-load redemption threshold. No frame states or implies a
  number for this. If someone adds one later, it needs to come from the
  owner, not be invented for realism.

Re-render after edits: `npm run marketing:render avit-rewards-coming-soon`

## Images (upload in this order)

1. `01-teaser.png` — "Earn Bubble Points. Redeem free loads." + coming-soon badge
2. `02-receipt-preview.png` — Bubble Points shown on a job-order receipt
3. `03-otp-claim.png` — redeeming points for a free load via a phone OTP text
4. `04-how-it-works.png` — 3-step rail: book → points added automatically → verify & redeem

## Primary post

Earn Bubble Points. Redeem free loads.

AVIT Rewards is almost here — no app to download. Every paid order earns Bubble Points automatically, shown right on your receipt. When you're ready to cash in, verify your phone with a quick OTP and redeem for a load on us.

Full details drop soon. Follow the page so you don't miss launch day.

https://facebook.com/avit.laundry

---
id: bookmyshow
title: "BookMyShow: Hold & Split for group bookings"
tag: Funnel conversion
product: BookMyShow (Android app)
type: Independent case study (self-initiated, not affiliated with BookMyShow)
date: December 2026
reading_time: 8 min
play_time: 5 min
cover: /assets/img/case-studies/bookmyshow/after/06-tracker.webp
---

<!-- FIRST BLOCK ON THE PAGE: the "play instead" card, same as DigiLocker. -->

## TL;DR

- **Problem:** When friends go to a movie, one person books and pays for everyone, then chases the money on a group chat. Groups bigger than 10 can't even book in one go.
- **What I found:** The flow has no group option at all. The seat picker stops at 10. The ₹40-per-seat fee only appears after seat selection, which makes splitting the cost harder.
- **What I'd build:** **Hold & Split.** The organiser pays for their own seat, friends pay their share from a link, and BookMyShow holds their seats. The free hold reuses the ~10-minute payment lock that already exists. Longer holds cost a small fee.
- **How I'd measure it:** % of group booking attempts (3+ seats) that end in a fully paid booking.

## At a glance

| | |
|---|---|
| **Product** | BookMyShow Android app |
| **Problem area** | Funnel conversion: group bookings (3+ seats) |
| **My role** | Independent case study: walkthrough, analysis, product concept, redesign |
| **Method** | Full booking walkthrough (12 screens), steelman of each friction, user chats (in progress) |
| **Note** | Redesign screens use dummy data |

## 1. Why group bookings

In my college, groups of 8, 10, even 15 friends went to movies together. One person always booked for everyone, then spent days collecting money.

That organiser carries three risks:
1. **Money risk:** they pay for everyone and hope friends pay back.
2. **Time risk:** seats can sell out while the group decides.
3. **Size risk:** a group of 15 needs two separate bookings and may not sit together.

BookMyShow is a well-run product, so this case study is not about "fixing" it. It's about one segment, groups, whose job the current flow doesn't fully serve.

## 2. The funnel today

<!-- Horizontal strip: before/01 → before/12 -->

I booked 5 seats for a 3D show at a Gurgaon cinema, as a guest. It took **11 steps from home to the card screen**: home → movie → language and format → showtimes → seat count → seat map → terms → contact details → confirm booking → payment options → card details.

What I saw:

| Step | What happens | Why it matters for groups |
|---|---|---|
| Seat count | The picker stops at **10** | A group of 15 needs two bookings |
| Seat map | Button says **"Pay ₹1200"** | Looks like the full price |
| Confirm booking | **₹200.60 convenience fee** added, total ₹1,400.60 | About ₹40 per seat appears late, so everyone's share changes |
| Confirm booking | "Cancellation unavailable" at this venue | The organiser can't undo a booking if friends drop out |
| Payment | One payer for all seats | No way to split |

*[DRAFT: add the payment timer screenshot and what happens when it expires]*

## 3. Steelman first: why it works this way

Before suggesting changes, I asked why BookMyShow probably designs it like this.

| What I noticed | Likely business reason | My take |
|---|---|---|
| Fee shown after seat selection | A lower headline price gets the tap; the fee is revenue | Fine for solo bookers. For groups, an all-in price *per person* makes splitting easier |
| One payer for all seats | Simple, fewer failed payments, one ticket to manage | Keep it as the default. Add split as an option for groups |
| 10-seat cap | Limits bulk buying and touting | Keep a cap, but let verified group hosts go higher, with limits |
| Short payment lock (~10 min) | Seats can't be held forever; cinemas want them sold | **Reuse it.** This is the free tier of my feature |

*[DRAFT: add what District does differently]*

## 4. The idea: Hold & Split

**The organiser pays for their own seat. Friends pay their share from a link. BookMyShow holds their seats until they do.**

How it works:
1. The organiser turns on **Hold & Split** when picking the number of seats.
2. They pick seats and see the **all-in price per person** (₹240 ticket + ₹40 fee = ₹280).
3. They pay for **their own seat first**. This shows commitment and stops fake holds.
4. They choose a hold time: **10 minutes free** (the existing payment lock), or a **longer hold for a small fee**. Long holds are offered only for shows that aren't filling fast.
5. They share one link to the group chat. Friends pay by UPI in the browser, with **no app or login**.
6. A tracker shows who has paid. When time runs out, the organiser **pays for the rest or releases the seats**.
7. Every friend gets **their own ticket**.

**Why it's low effort:** BookMyShow already locks seats for about 10 minutes during payment. Hold & Split shares that same window with the group. Only paid extensions hold longer.

## 5. Key decisions

| Decision | What I chose | Why |
|---|---|---|
| Who pays first? | The organiser, for their own seat | Stops fake or abusive holds |
| Who pays the hold fee? | Each friend, inside their share | The person who needs more time pays for it |
| Long holds for every show? | No. Only shows with spare seats | Protects cinemas from blocked seats on busy shows |
| What if a friend never pays? | Organiser pays for them or releases the seat | Clear outcome, no orphan seats |
| Ship everything at once? | No. V1 = free hold + split. V2 = paid extension | Tests the core value before testing willingness to pay |

## 6. The redesign

<!-- Before/after pairs where a before exists; the rest as single screens -->

1. **Seat count:** a "Booking for friends?" switch, and more than 10 seats for groups. *Before: 05 · After: 01*
2. **Seat map:** the all-in price per person, and "Pay for my seat" as the main button. *Before: 07 · After: 02*
3. **Hold time:** 10 minutes free, 30 minutes or 1 hour for a small fee, long holds greyed out on busy shows. *After: 03*
4. **Share:** a countdown and a ready message with the link and exact amount. *After: 04*
5. **Friend's view:** opens in the browser: seat, timer, price breakdown, pay with UPI. *After: 05*
6. **Organiser tracker:** who has paid, remind buttons, extend, then pay the rest or release. *After: 06*
7. **Done:** everyone gets their own ticket. *Before: 10 · After: 07*

Hold fees shown (₹10 / ₹20 per seat) are test values for the pilot, not final prices.

## 7. Measuring success

| Type | Metric |
|---|---|
| **Primary** | % of group booking attempts (3+ seats) that end in a fully paid booking |
| Supporting | Seats per booking · Time from first seat paid to all seats paid · Hold-extension take rate |
| Guardrails | Held seats released unsold · Show occupancy for pilot shows · Payment failures · Support complaints · Holds that never convert (abuse) |

## 8. Rollout and assumptions

- **Pilot scope:** an A/B test with a small cohort, run only at venues that already allow cancellation, or at partner cinemas that agree to the pilot.
- **Why those venues:** cinemas set cancellation rules, not BookMyShow. The showtimes screen already has a "Cancellable" filter, so these venues exist today.
- **V1 first** (free 10-minute hold + split link). **V2** (paid extensions) only if V1 lifts group completion.
- **Partner dependency:** longer holds and any fee share need cinema agreement.
- Success target: *[DRAFT: set after user chats]*

## 9. Risks

- **Blocked inventory:** long holds could keep seats from other buyers. Mitigation: long holds only on shows with spare seats, a cap on held seats.
- **Abuse and touting:** people could hold seats to resell. Mitigation: organiser pays first, a hold limit per account, no long holds close to showtime.
- **Payment failures:** more payers means more chances to fail. Mitigation: UPI first, clear retry, organiser can cover.
- **Fee backlash:** a hold fee could feel like another charge. Mitigation: 10 minutes stay free, and the fee is shown clearly before choosing.

## 10. What I learned

- With a strong product, start by explaining why it works the way it does. Then find the segment it underserves.
- Reusing an existing system (the payment lock) makes an idea cheaper, safer and easier to sell internally.
- Splitting a feature into V1 and V2 separates "is this valuable?" from "will people pay for it?".

---
*Independent concept work. Not affiliated with BookMyShow. Redesign screens use dummy data.*

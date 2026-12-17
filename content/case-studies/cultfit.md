---
id: cultfit
title: "Cult.fit: Show-up Rewards, paid for by brands"
tag: Retention
product: Cult.fit (Android app)
type: Independent case study (self-initiated, not affiliated with Cult.fit)
date: December 2026
reading_time: 8 min
play_time: 5 min
cover: /assets/img/case-studies/cultfit/after/05-rewards-ladder.webp
---

<!-- FIRST BLOCK ON THE PAGE: the "play instead" card, same as DigiLocker and BookMyShow. -->

## TL;DR

- **Problem:** A gym membership only pays off if people keep showing up. The Cult app talks mostly to buyers, not to members who already paid.
- **What I found:** Cult already tracks a weekly workout goal (0/3). But it's hidden behind the profile photo, and nothing happens when you reach it. Every main tab opens with a sale banner.
- **What I'd build:** **Show-up Rewards.** Members unlock small rewards (protein samples, electrolytes, a Cult T-shirt) for working out, and collect them at the gym desk on their next visit. Nutrition brands pay for the samples, so it's a new revenue stream, not just a cost.
- **How I'd measure it:** % of new members who still work out in week 12.

## At a glance

| | |
|---|---|
| **Product** | Cult.fit Android app (gym members) |
| **Problem area** | Retention: the first 90 days of a membership |
| **My role** | Independent case study: app walkthrough, analysis, product concept, business model, redesign |
| **Method** | Walkthrough of all 5 tabs, the gym list and the activity sheet. Steelman of each finding. Member chats (in progress) |
| **Note** | Redesign screens and dashboard numbers use dummy data |

## 1. Why retention

I'm a powerlifter, so I've spent a lot of time in gyms. The hard part of fitness isn't buying a membership. It's showing up in week 3, week 8, week 20.

For a gym business, this matters twice:
1. **Renewals:** a member who stops coming is unlikely to renew.
2. **Word of mouth:** a member who gets results brings friends. One who quits doesn't.

So I asked one question: **what does the Cult app do for a member who has already paid?**

*[DRAFT: add 2–3 lines from member chats about when and why they stopped going]*

## 2. The app today

<!-- Strip: before/01 → before/05, each labelled with its tab name. Then before/07 highlighted as "the hidden tracker". -->

I went through all 5 tabs (Home, Fitness, Sports, Store, Transform), the gym list and the activity sheet behind the profile photo.

What I saw:

| Where | What happens | Why it matters for retention |
|---|---|---|
| All 5 tabs | Each one opens with a sale or offer banner ("Year End Sale", "Extra ₹2,500 OFF", "Price drop") | The first thing a paying member sees is an offer for someone who hasn't bought yet |
| Profile photo → activity sheet | A weekly goal: **0/3 this week**, and a scale that says "most cult athletes" do 3–5 workouts | Good idea, but it's one tap deep. Most members won't find it |
| Activity sheet | Shows a general health fact ("Regular exercise can boost your immune system…") | Nothing changes when you hit your goal. No payoff for showing up |
| Activity sheet | My squad, workout plan, past sessions | The building blocks for habits already exist |
| Offer banners | "1-Month Membership Pause" is sold as a perk | Cult already knows members take breaks. That helps later |

**The key insight:** Cult already measures the right thing (workouts per week). It just doesn't *reward* it.

*[DRAFT: add the 7-day notification log: what Cult sends a member in a normal week]*

## 3. Steelman first: why it works this way

| What I noticed | Likely business reason | My take |
|---|---|---|
| Sale banner on every tab | It's year-end sale season. New sales and upgrades drive revenue | Fair. But a member who already paid should see their progress first, and the sale second |
| Weekly goal hidden behind the profile photo | A clean home screen. Not everyone wants to be tracked | Keep it optional, but put a small progress card on Home for members |
| Health fact instead of a reward | Rewards cost money, and a fact costs nothing | True. So the rewards should be paid for by someone else: brands |
| Membership pause sold as a perk | Members who can pause are less likely to cancel | **Reuse it.** Offer a pause to members who need a break, instead of losing them |

## 4. The idea: Show-up Rewards, paid for by brands

**Members unlock small rewards for showing up. They collect them at the gym desk on their next visit. Nutrition brands pay for the samples.**

Everyone gets something:
- **The member** gets a reason to go this week, and something useful for training.
- **Cult** gets more active members, more renewals, and a new revenue stream from brands.
- **The brand** gets its product into the hands of people who actually train, and sees how many collected it.

**The reward ladder** (frequent at first, when quitting is most likely, then spaced out, but it never ends):

1. **Week 1:** 3 workouts → electrolyte pack
2. **Every week:** hit your weekly goal → protein sample
3. **Day 30:** 8 workouts → Cult T-shirt
4. **Day 60:** 16 workouts → protein snack box
5. **Day 90:** 24 workouts → EAA pack + brand coupon
6. **6 months** (active every month) → Cult gym bag
7. **1 year** → gold badge + priority booking
8. **Every quarter after that:** a surprise drop, for as long as you stay active

**Who supplies what:** brands supply consumables (protein, EAA, electrolytes, protein snacks). Cult supplies merchandise (T-shirt, gym bag) from its own Store.

**Where it lives (no new tab):**
- A reward card on **Home**, above the sale banner, for members only
- A **"Reward unlocked"** screen right after the workout that earns it
- A **"My rewards"** tile in the existing activity sheet, next to My squad
- A **push notification** when a reward is ready, and a comeback nudge after a missed week

## 5. Key decisions

| Decision | What I chose | Why |
|---|---|---|
| What do we reward? | Showing up (workouts), never dropping off | Reward the habit we want |
| Where do members collect? | At the gym desk, on the next visit | The reward itself brings them back once more. No delivery cost |
| Pre-workout as a reward? | No | Stimulants aren't right for everyone. Only safe, everyday products |
| Who sees member data? | Only Cult. Brands see totals only | Members' trust matters more than any brand deal |
| Does the ladder end at day 90? | No. Quarterly surprise drops, forever | A reward plan that stops creates a new drop-off point |
| A missed week? | A comeback reward, at most once a month | Helps people return without making skipping worth it |
| A new tab for rewards? | No. Home card + activity sheet + notifications | Build on what members already use |

## 6. The redesign

<!-- Before/after pairs where a "Before" is listed; the rest as single screens. Screen 07 is a desktop dashboard, not a phone. -->

1. **Home reward card:** this week's progress and the next reward, above the sale banner. *Before: 01 · After: 01*
2. **Reward unlocked:** right after the 3rd workout. "Collect at the desk on your next visit." *After: 02*
3. **Desk pickup:** a QR code the desk scans once. Valid for 7 days. Can swap the reward for an electrolyte pack. *After: 03*
4. **Activity sheet:** the same weekly ring, but the health fact becomes "1 more workout to unlock this week's reward", plus a new **My rewards** tile. *Before: 07 · After: 04*
5. **My rewards:** the full ladder: collected, ready, in progress and locked. *After: 05*
6. **Comeback:** after a missed week, "No guilt, life happens", an easy 30-minute session, and a pause option. *After: 06*
7. **Brand dashboard:** samples collected, pickup rate and coupon use by milestone. Totals only, no personal data. *After: 07*

Names, centres and all dashboard numbers are dummy data.

## 7. The business model

<!-- Three connected cards: Member · Cult · Brand. Then the brand dashboard, full width. -->

Most retention ideas are a cost. This one can pay for itself.

- **Brands pay per sample collected.** Sampling is already a normal marketing cost for nutrition brands. Here, they reach people who train several times a week, and they only pay when a member picks up the product.
- **Cult keeps the data.** Brands get totals: samples collected, pickup rate, coupon use. Never names or phone numbers.
- **Cult merchandise** (T-shirt, gym bag) is a cost, but it's also free advertising when members wear it.

How I'd judge the value of one member:

> **Value per member = (membership revenue per month × months they stay) + brand revenue per member**

Show-up Rewards tries to grow both parts: members stay longer, and each active member earns brand revenue.

The cost per sample is not set here. It would be agreed with brands in the pilot.

## 8. Measuring success

| Type | Metric |
|---|---|
| **Primary** | % of new members who work out at least once in week 12 |
| Supporting | Workouts per member per week · % of members who hit their weekly goal · Reward pickup rate · Renewal rate at the end of the plan |
| Business | Brand revenue per active member · Cost per retained member |
| Guardrails | Fake check-ins (check-in without a workout) · Desk time per pickup · Stock-outs · Complaints · Members who only come for rewards and stop when they slow down |

## 9. Rollout and assumptions

- **Pilot:** an A/B test with new members at a few Bangalore centres, for one plan cycle.
- **V1:** weekly reward + Home card + desk pickup, with one brand partner.
- **V2:** the full ladder, comeback rewards, more brands and the brand dashboard, only if V1 lifts week-12 activity.
- **Assumption:** brands will pay per sample collected. To test this, I'd start with one brand before building the dashboard.
- **Assumption:** gym desks can handle pickups. A QR scan should take a few seconds.
- Success target: *[DRAFT: set after member chats]*

## 10. Risks

- **Gaming:** members could check in without working out. Mitigation: count only a real check-in (class attendance or gym entry), one reward per week.
- **Rewards replace motivation:** people might only come for free stuff. Mitigation: small rewards, spaced out over time, and surprise drops instead of a price list.
- **Stock-outs:** a centre runs out. Mitigation: the reward moves to the next visit at any Cult centre.
- **Brand pressure for data:** brands may ask for member details. Mitigation: totals only, written into the contract.
- **Allergies and diet:** whey isn't for everyone. Mitigation: every reward can be swapped for an electrolyte pack.

## 11. What I learned

- Look for what the product already measures. Cult tracks weekly workouts, so the feature is a reward on top, not a new system.
- A retention feature is easier to approve when it brings in revenue, not just cost.
- Reward plans need an "after": if rewards stop at day 90, day 91 becomes the new drop-off point.

---
*Independent concept work. Not affiliated with Cult.fit. Redesign screens and dashboard numbers use dummy data.*

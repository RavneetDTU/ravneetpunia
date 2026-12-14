---
id: digilocker
title: "DigiLocker: getting new users to their second document"
tag: Activation
product: DigiLocker (Government of India)
type: Independent case study (self-initiated, not affiliated with DigiLocker, NeGD or MeitY)
date: December 2026
reading_time: 8 min
play_time: 5 min
cover: /assets/img/case-studies/digilocker/after/04-home.webp
---

<!-- FIRST BLOCK ON THE PAGE: the "play instead" card. See the prompt for its design. -->

## TL;DR

- **Problem:** After login, Aadhaar appears in DigiLocker automatically. The real first win is fetching a *second* document, like a driving licence or a marksheet. That's where many new users get stuck.
- **What I found:** 5 screens before login, a home screen with 21 categories, hidden accessibility, and fetch failures shown as a generic pop-up. 8 of 11 recent 1–2★ Play Store reviews were about documents that would not fetch.
- **What I'd change:** Language and accessibility first, one trust screen, a login that explains itself, and a home screen built around "your next document", with live service status shown *before* the user taps.
- **How I'd measure it:** % of new users who fetch at least 1 document beyond Aadhaar within 24 hours.

## At a glance

| | |
|---|---|
| **Product** | DigiLocker Android app |
| **Problem area** | Onboarding → activation |
| **My role** | Independent case study: research, analysis, redesign concept |
| **Method** | New-user walkthrough (25 screens), 11 Play Store reviews, user interviews (in progress) |
| **Note** | All screens shown use dummy data |

## 1. Context

DigiLocker keeps official documents on your phone: Aadhaar, PAN, driving licence, vehicle RC, marksheets and more. The app says its issued documents are at par with the originals under India's IT Act, 2000.

Many people don't install it by choice. One reviewer wrote that the exam agency had made the app mandatory. These users arrive with **one urgent job**: get a specific document, now.

## 2. Defining activation

Most teams would define activation as "user fetches their first document". In DigiLocker that doesn't work. **Aadhaar appears automatically after login**, so the "first document" needs no effort from the user.

> **Activation = a new user fetches at least 1 document beyond Aadhaar within 24 hours.**

This is the first moment the user gets value they actively asked for.

## 3. How I researched

1. **Walkthrough:** I installed the app as a new user in December 2026 and captured all 25 screens, from language selection to the issued-documents page.
2. **Reviews:** I read 11 recent 1–2★ Google Play reviews ("Most relevant"). This sample shows pain points, not overall sentiment. The app is rated 4.2★.
3. **Interviews:** 6–8 short user conversations. *[DRAFT: add findings after the interviews]*

## 4. The journey today

<!-- Horizontal scroll strip of before/01 → before/13, with captions -->

A new user sees **5 screens before login**: a language grid, three onboarding slides, and a guest home screen. After login, the home screen mixes their documents with tools like Authenticator, Drive and Verifiable Credentials.

## 5. What gets in the way

| # | Blocker | Evidence |
|---|---|---|
| 1 | **Fetch failures are shown after the tap, as a generic pop-up** ("service currently unavailable") | 8 of 11 reviews. Driving licence and RC come up most |
| 2 | **Login asks for Aadhaar or SIM without saying why**, and recovery is buried | 3 of 11 reviews are login failures, one lasting years |
| 3 | **Errors don't explain anything**: "Information does not match", "invalid transaction", "ISR111" | 3 of 11 reviews |
| 4 | **Guest home has 21 categories** before the user has even logged in | Walkthrough, screens 5–6 |
| 5 | **Trust is a statistics dashboard**: charts about DigiLocker, not answers for the user | Walkthrough, screen 7 |
| 6 | **Accessibility is hidden** inside web pages | Walkthrough, screen 9 |
| 7 | **The logged-in home buries the core job** under tools that may not apply | Walkthrough, screens 13–18 |
| 8 | **Search is noisy**: Education lists universities from every state | Walkthrough, screen 10 |

**Key insight:** the documents people want *second* (driving licence, RC) are the ones that fail most. Activation breaks exactly where it should happen.

## 6. Prioritising

I scored each blocker on reach (how many new users hit it), pain (how badly it blocks the goal) and effort (how hard it is for the app team).

| Blocker | Reach | Pain | Effort | Priority |
|---|---|---|---|---|
| Fetch failures shown after the tap | High | High | Medium | **1** |
| Login without context or recovery | High | High | Low | **2** |
| Unclear errors | Medium | High | Low | **3** |
| Overloaded guest home + stats as trust | High | Medium | Low | **4** |
| Hidden accessibility | Medium | High for some users | Low | **5** |
| Cluttered logged-in home, noisy search | Medium | Medium | Medium | **6** |

*These scores are my judgement from the walkthrough and reviews. Interviews will test them.*

## 7. Options for the biggest blocker

The app team can't fix the transport department's servers. But it can stop surprising users.

| Option | What it is | Verdict |
|---|---|---|
| A | Keep the generic pop-up | ❌ Users blame themselves or the app |
| B | Better error text only | ⚠️ Helps, but users still tap, wait and fail |
| **C** | **Show service status before the tap + plain-language error + "Notify me when it's back"** | ✅ **Chosen**: no wasted tap, honest, and brings the user back |
| D | Fix issuer reliability | Out of the app team's control. Partner work, tracked separately |

**Why C:** it turns a dead end into a return visit. "Notify me" also gives a clean signal for measuring activation later.

## 8. The redesign

<!-- Before/after pairs. Left: before image. Right: after image. Caption under each pair. -->

1. **Welcome:** 3 language suggestions from the phone's settings, plus "More languages". Accessibility (bigger text, read aloud, high contrast) sits on the same screen. *Before: 01 · After: 01*
2. **Why DigiLocker:** one trust screen replaces 3 slides and the statistics page. It covers legal validity, documents straight from the issuers, and "you stay in control". *Before: 02, 07 · After: 02*
3. **Login:** one line explains why the SIM is needed, and "Locked out? Recover" is visible. Language comes *before* login, because a Hindi-only user can't follow an English Aadhaar or OTP screen. *Before: 11, 12 · After: 03*
4. **Personalised home:** "Your documents", then "Get your next document", picked by age and state, each with live status. "Who opened your documents" sits on home to build trust. *Before: 13 · After: 04*
5. **Service-down sheet:** "This is not a problem with your details", when it went down, "Notify me when it's back". Error codes move under "Details for support". *Before: 25 · After: 05*
6. **More services:** categories filtered to the user's state, tools grouped, and services that don't apply hidden behind "Show all". *Before: 06, 14–18 · After: 06*

## 9. Measuring success

| Type | Metric |
|---|---|
| **Primary** | % of new users who fetch ≥1 document beyond Aadhaar within 24 hours |
| Supporting | Time from install to login · Login success rate · "Notify me" opt-in → return-and-fetch rate |
| Guardrails | Login-step drop-off · Support tickets per 1,000 new users · Consent opt-outs |

## 10. Rollout

- A/B test with 10% of new Android users for 2 weeks, starting with English and Hindi.
- Ship the service-status badge and the "Notify me" sheet first. They address the biggest blocker with the least design change.
- Success target: *[DRAFT: set after interviews]*

## 11. Risks

- **Privacy:** personalising by age and state uses Aadhaar data. It needs clear consent and an easy opt-out.
- **Wrong status:** a false "Service down" badge would hurt trust. Status must come from real recent failure rates.
- **Notification fatigue:** one "it's back" message per request. No marketing.
- **Hidden services:** hiding things can hurt discovery, so "Show all" always stays available.

## 12. What I learned

- Define activation from the user's effort, not the system's. Here, the "first document" was free.
- Sometimes the biggest blocker sits outside your team. A PM can still own how that failure *feels*.
- Trust comes from control and clarity, not from big numbers.

---
*Independent concept work. Not affiliated with DigiLocker, the National e-Governance Division or MeitY. All screens use dummy data.*

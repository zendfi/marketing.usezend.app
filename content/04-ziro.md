# 04 · Ziro

**Ziro by Zend. Pay with your palm.** Public page: usezend.app/ziro.

Status: **COMING**. Nobody can pay with their palm yet. Everything public about Ziro is "coming
soon", and every Ziro asset needs founder sign-off before it goes out.

## What it is

You hold up your hand and it's paid, straight from your Zend. No phone, no card, no cash. Any
phone with Zend becomes a till.

It's for every in-person payment, not only shops: the canteen, the market stall, the bus fare,
the barber, the taxi, the ticket gate, the food truck, delivery at the door.

## How it works, simply

The four steps, as on the page:

1. **They type the amount.** On any phone with Zend, then turn it around to face you.
2. **You show your palm.** About a hand's length from the screen. Nothing to open or unlock.
3. **The screen flashes colour.** A quick burst of light that only a real, living hand can answer.
4. **Paid.** The money lands in their Zend. You get a notification with a "Wasn't me" button.

For a bigger amount, or when something looks unusual, it asks for a 4-digit Ziro PIN on a number
pad that shuffles every time.

### The five ideas behind the trust

Use these to explain the hard part. Each has an approved line and the plain truth behind it.

| Idea | Approved line | What's really happening |
|---|---|---|
| A pattern, not a picture | "Your palm becomes a pattern, not a picture." | The phone turns the palm's lines into numbers. Photos never leave the phone. |
| A flash only skin can answer | "A flash of colour only a real hand can answer." | Colours are picked fresh for each payment. Living skin reflects them in a way a photo, screen or recording can't fake in time. |
| A sealed vault | "Matching happens inside a vault nobody can open." | The numbers are locked twice and only unlocked inside sealed hardware whose code is public and checked before it may run. |
| Your limits | "Limits only you can change." | Each person sets a no-PIN amount, a per-payment maximum and a daily maximum. They're enforced outside Zend's own servers. |
| Delete means gone | "Turn off palm pay and it's gone." | Each record has its own lock. Turning off palm pay destroys that lock, so leftover copies become unreadable. |

## What's true today

Team only. This is why Ziro is COMING and not LIVE.

- The payment system, the sealed matcher and the till screens are built.
- The palm-reading model is a **placeholder** that can't tell people apart yet, so every payment
  asks for the PIN and amounts are capped very low.
- The real model is trained on images from people who **chose** to share them, through the palm
  study in the Zend app.
- Before live payments switch on, Ziro must pass a bar: about **1 in 100,000** scans may match
  the wrong person, real palms must rarely be refused, and photos, screens and fake hands must be
  caught. The results must hold **for every skin tone, every kind of light and every kind of
  phone**. If any group falls short, Ziro waits.
- Legal and ethics review, a security red-team test and the ownership controls for the admin
  keys are still to come.
- The pilot is **one university campus**, then wider.

## Claims: say, say carefully, don't say

| Claim | Rule |
|---|---|
| "Pay with your palm." "Coming soon." | OK. |
| "No phone, no card, no cash." | OK. |
| "Any phone becomes a till." | OK. |
| "Photos never leave your phone." | OK. It's how it's built. |
| "You choose your limits." "Above your limit, it asks for your Ziro PIN." | OK. |
| "Built for every hand, or not at all." | OK. It's the release rule. |
| "1 in 100,000" | Only as **the bar Ziro has to clear before it switches on**. Never as a measured result. |
| "A couple of seconds" | Only as the aim. The design target is about 2.5 seconds from palm to Paid. |
| "Not even Zend" / "a vault nobody can open, not even Zend" | Already on the page. It's the design aim, and one extra safeguard is still to come. Founder sign-off for any new use; prefer "built so Zend's own servers can't approve a payment". |
| "Works abroad", "customers from anywhere" | OK as how it's designed. Charging in every currency still needs building before launch. |
| "Free to set up." | OK for customers. Sellers pay a small Ziro fee per payment; don't quote the rate yet. |
| "Live", "available now", a launch date, a campus name | No, until product says so. |
| "No PIN needed" | No, until the real model passes the bar. |
| "Safer than cards", "unhackable", "impossible to fake" | Never. |

## The palm study

An opt-in in the Zend app where adults (18+) share images of their palms to help build palm pay.
Images are labelled with a random code, kept up to 2 years, and deleted if the person leaves.

- Promote it only with founder sign-off and after ethics approval.
- Its consent says the images are **"never sold, never used for advertising, never used to find
  out who you are."** Any study recruitment must keep that promise word for word, and must never
  sit next to identity-vision messaging (see below).

## The vision: from paying to being recognised

Status: **VISION**. No code, no spec, real legal blockers.

### The idea

The internet has never known whether there's one real person behind an account. Zend aims to.

The path has three steps:

| Step | What it answers | Status |
|---|---|---|
| **1. The real-person check** | "Is a real, live person behind this account?" A short selfie check. | **LIVE** |
| **2. Ziro palm recognition inside the check** | "Is this a person who isn't already on another account?" Your palm is unique, so one palm can belong to only one Zend. | **VISION** |
| **3. Recognised beyond Zend** | "Is this really them?" asked by a door, an event gate, a counter or another app, answered with your permission. | **VISION** |

Step 2 is the leap. Together, the live check and a palm that can only belong to one account give
**real one-to-one human identity: one real person, one Zend.** No documents, no ID card, nothing to
carry. That's what makes the "You" layer of the network (see `01-vision-and-story.md`) worth
building on: apps, agents and devices on Zend could know they're dealing with one real, specific
human, while learning nothing else about them.

Step 3 takes it outside Zend. A door that opens for members. An event gate that knows your ticket
is yours. An app that knows a real person is signing up, and that they haven't signed up before.
One person, carrying nothing, recognised wherever they choose to be.

Ziro's palm pay already checks that one palm belongs to only one palm pay account. The vision
extends that promise from palm pay to every Zend account.

### Why we can't talk about it like a feature

| Blocker | Detail |
|---|---|
| The current plan forbids it | Ziro's first version may use palm data **only** for Ziro payments, and explicitly not for the real-person check. Product needs to change that plan first. |
| The consent forbids it | Customers agree to Zend reading their palms "for palm pay". The study promises images are "never used to find out who you are". New uses need new consent. |
| The law treats palms as sensitive | Palm and face data are sensitive personal data under the Nigeria Data Protection Act, and under similar laws elsewhere. A new purpose needs its own legal basis and review. |
| It doesn't exist | There's no way today for anything outside Zend to check a person with Ziro. The model can't yet tell people apart. |
| The check doesn't do it yet | Today's real-person check doesn't guarantee one person, one account, and wasn't designed to. |
| People are wary of biometrics | Trust is the product. One careless line ("your palm is your ID") can cost the launch. |

### How to talk about it

| Channel | Rule |
|---|---|
| Investor and partner decks, founder talks | OK, framed as **where we're going**, with the principles below. |
| Press | Only in the founder's own quoted words, as direction. Never in a press release headline. |
| Consumer channels (site, social, ads, app) | Not yet. Payment only. |
| Anything recruiting for the palm study | Never. |

### Principles to state whenever we tell it

When the vision is told, it's told with these. They're also the test for whether a future product
idea fits.

1. **Your choice, every time.** Nothing recognises you unless you've said yes, for that place.
2. **Yes or no, nothing more.** The other side learns "it's them", not your name, balance or history.
3. **No tracking.** It isn't used to follow where you've been.
4. **Never sold, never used for advertising.**
5. **Delete means gone.** Turn it off and the pattern is destroyed.
6. **Nothing but uniqueness.** For the real-person check, the palm answers one thing: "this person
   isn't already on another account". It isn't used to learn who you are.

### Safe lines (decks and founder talks only)

- "The internet has never known if there's one real person behind an account. We're building that."
- "One real person, one Zend. No documents, nothing to carry."
- "Today your palm pays. Tomorrow, with your permission, it proves you're you, and nothing more."
- "We think the future of identity is carrying nothing, and sharing nothing but yes."
- "Payments first, because payments are where trust is earned."

### Never

"Your palm is your ID." "One palm, every login." "Ziro knows who you are." "Replace your passport."
"Every Zend account is a unique person" (not true today). Any line that suggests Zend identifies
people without their choice.

## Visual rules for Ziro

Ziro uses Zend's visual identity (paper, ink, drawn objects, no boxes) plus the **six flash
colours** of the till, used sparingly: the underline, the glow, paint chips, the flash itself.
See `07-visual-identity.md`. Show hands of many skin tones. Never show a photo-real palm scan
grid or anything that looks like surveillance.

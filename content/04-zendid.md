# 04 · ZendID and Ziro

**ZendID by Zend. Your @name, proven by your palm.** Public page: usezend.app/zendid.
**Ziro** is ZendID at the counter: palm pay for merchants. Public page: usezend.app/ziro.

Status: **COMING**. Nobody can prove their @name or pay with their palm yet. Everything public
about ZendID and Ziro says "coming soon". Every ZendID or Ziro asset needs founder sign-off before
it goes out.

## The shape of it

ZendID is the product. Ziro is its first application.

| | What it is | Who it's for | Status |
|---|---|---|---|
| **ZendID** | You give your @name, your palm proves it's yours. Whoever asked learns it's really you, never your palm or your money. | Everyone, and anything that needs to know it's really you | COMING |
| **Ziro** | ZendID at the till. Hold up your hand and it's paid from your Zend. Any phone becomes a till. | Merchants and their customers | COMING |
| **At the gate, the polls, sign-up, the gym, the door** | Other things ZendID is built for. | Events, communities, apps, services | COMING (designed, not built) |

How to say it: **"ZendID, and Ziro is one of the ways you'll use it."** Lead with ZendID in
brand, press and investor material. Lead with Ziro when talking to merchants.

## What ZendID is

Online, anyone can claim to be anyone. ZendID lets you prove you are who you say you are, with
nothing to carry.

1. **Something asks.** An app, a gate or a till wants to know it's really you.
2. **You give your @name.** In your own Zend app, or typed at the counter. You see exactly what
   they'll learn: your @name, and that it's really you.
3. **You hold up your palm.** On the front camera, the screen flashes colour on your palm, then
   you enter your Ziro PIN. That's you saying yes.
4. **They get a yes.** They know it's really you. They never see your palm, your balance or your
   money.

### Why the @name matters

Your @name tells ZendID who to check, so your palm only has to match **you**, not everyone on
Zend. That makes the check far more accurate, and it makes the answer useful: the other side
knows *which* person is there, not just that a person is there.

### The four promises

These are on the site. Use them word for word.

| Promise | Line |
|---|---|
| Your choice, every time. | Nothing checks your palm unless you say yes, right then. Off means off. |
| Your @name, proven. | Apps learn the @name you give and that it's really you. Never your palm or your money. |
| Nobody looks you up. | No one can search by palm. You give your @name, and your palm confirms it. |
| The wrong palm gets nowhere. | If someone else's palm keeps failing your @name, checks pause and you're told. |

### The ideas behind the trust

Use these to explain the hard part. Each has an approved line and the plain truth behind it.

| Idea | Approved line | What's really happening |
|---|---|---|
| A pattern, not a picture | "Your palm becomes a pattern, not a picture." | The phone turns the palm's lines into numbers. Photos never leave the phone. |
| A flash only skin can answer | "A flash of colour only a real hand can answer." | On the front camera, colours are picked fresh for each check. Living skin reflects them in a way a photo, screen or recording can't fake in time. |
| Your @name, then your hand | "Your @name says who you are. Your palm proves it." | Both palms are compared with the one person whose @name was given. A palm that doesn't match fails, and looks exactly like any other failure. |
| A sealed vault | "Matching happens inside a vault nobody can open." | The numbers are locked twice and only unlocked inside sealed hardware whose code is public and checked before it may run. |
| The wrong palm gets nowhere | "Someone else's palm gets nowhere." | Three failed palms against one @name in an hour pause checks with that @name for 30 minutes, and the owner gets a notification. |
| Delete means gone | "Turn it off and it's gone." | Each record has its own lock. Turning off palm pay destroys that lock, so leftover copies become unreadable. |

## What Ziro is

You hold up your hand and it's paid, straight from your Zend. No phone, no card, no cash. Any
phone with Zend becomes a till. It's for every in-person payment, not only shops: the canteen,
the market stall, the bus fare, the barber, the taxi, the food truck.

1. **They type the amount.** On any phone with Zend, then turn it around to face you.
2. **You show your palm.** About a hand's length from the screen. That's all it takes: the palm is
   matched inside the vault, only at that moment, among people who turned on palm pay. Or type
   your @name first and show both palms: each only has to match you, and the shop sees the @name.
3. **On the front camera, the screen flashes colour.** A quick burst of light only a living hand
   can answer.
4. **Paid.** The money lands in their Zend. You get a notification with a "Wasn't me" button.

For a bigger amount, without the flash (back camera), or when something looks unusual, it asks
for a 4-digit Ziro PIN on a number pad that shuffles every time.

Seller lines: "Your phone is the till." "Money lands in your Zend." "One small Ziro fee: 0.1% a
payment, nothing monthly."
Customer lines: "Leave your phone behind." "Your palm travels with you."

## What's true today

Team only. This is why both are COMING, not LIVE.

| Piece | State |
|---|---|
| Ziro's payment system, the sealed matcher and the till screens | Built. Not open to real customers. |
| The @name check at the till | Built in Ziro's latest code, not yet released. It needs the front-camera flash, and still asks for the PIN until its accuracy report clears. |
| ZendID for apps, gates and doors | Designed (`.kiro/specs/zendid`), not built. |
| The palm model | A first real model is being trained on images from people who **chose** to share them (the palm study). Until it clears the bar, every payment asks for the PIN and amounts are capped very low. |
| The bar before switching on | About **1 in 100,000** scans may match the wrong person; real palms must rarely be refused; photos, screens and fake hands must be caught. Results must hold **for every skin tone, every kind of light and every kind of phone**. If any group falls short, it waits. |
| Still to come | Legal and ethics review, consent text for ZendID (separate from palm pay), developer terms, a security red-team test, ownership controls for the admin keys. The ZendID spec still needs updating for shared @names. |
| Pilot | One university campus, then wider. |

## Claims: say, say carefully, don't say

| Claim | Rule |
|---|---|
| "Your @name. Proven by your palm." "Coming soon." | OK. |
| "Prove it's really you, with nothing to carry." | OK. |
| "They learn it's really you. Never your palm, your balance or your money." | OK. That's the design. |
| "No one can search by palm." | OK. There's no lookup; a check always starts from the @name the person gives. |
| "Someone else's palm gets nowhere." | OK. The numbers ("three times", "half an hour") appear only on usezend.app/zendid. Don't add them elsewhere; if product changes them, update that page too. |
| "Pay with your palm." "No phone, no card, no cash." "Any phone becomes a till." | OK. |
| "0.1% a payment, nothing monthly." | OK for businesses. Ziro is for businesses, so its fee is public. There's no minimum fee today; if product adds one, update the line. |
| "Photos never leave your phone." | OK. |
| "The screen flashes colour" | Say "on the front camera" wherever it's described as a step. Back-camera tills skip it and always ask for the PIN. |
| "Built for every hand, or not at all." | OK. It's the release rule. |
| "1 in 100,000" | Only as **the bar it has to clear before switching on**. Never as a measured result. |
| "A couple of seconds" | Only as the aim (about 2.5 seconds from palm to Paid). |
| "Only @minji can cast @minji's vote." "The ticket only works in your hand." | OK, as what ZendID is built for. Never imply it's running anywhere today. |
| "Not even Zend" | Already on the Ziro page as the design aim. Founder sign-off for any new use. |
| "Free for people." | Not confirmed. Only with founder sign-off. Sellers pay a Ziro fee; app pricing for ZendID isn't set. |
| "Live", "available now", a launch date, a campus name, a partner name | No, until product says so. |
| "No PIN needed" | No, until the real model passes the bar. |
| "One person, one account", "unique person", "counted once" | **VISION.** Only as "later, once it's proven at scale". Never as what ZendID does. |
| "Your palm is your ID", "replaces your passport", "verified identity" | Never. ZendID proves your @name; it isn't a government identity. |
| "Ziro/ZendID knows who you are", anything implying a check without the person's yes | Never. |
| "Safer than cards", "unhackable", "impossible to fake" | Never. |

## The vision beyond today

Status: **VISION**. Say it in decks and founder talks; in consumer copy only as "later".

- **Counted once.** Once palm matching is proven at the size of the whole network, ZendID could
  also say "this person hasn't been counted twice": one real person, one Zend. The spec only allows
  this claim after its own accuracy report passes.
- **Recognised wherever you choose.** Doors, gates, counters and apps that know it's really you,
  without a card, a phone or a document.

Safe lines for decks and founder talks:
- "The internet has never known whether there's a real, specific person behind an account. We're building that."
- "Your @name says who you are. Your palm proves it. Nothing else changes hands."
- "Payments first, because payments are where trust is earned."

## Channels

| Channel | Rule |
|---|---|
| Site, social, ads | ZendID and Ziro as **coming soon**, with the four promises. No dates, no partners. |
| Merchants | Lead with Ziro. |
| Press | ZendID as coming soon. The founder speaks to the vision. Never "one person, one account" in a headline. |
| Investors and partners | ZendID as the "You" layer of the network, Ziro as its first application, and the vision with its principles. |
| Palm study recruitment | Never next to ZendID or identity messaging (see below). |

## The palm study

An opt-in in the Zend app where adults (18+) share images of their palms to help build palm pay.
Images are labelled with a random code, kept up to 2 years, and deleted if the person leaves.

- Promote it only with founder sign-off and after ethics approval.
- Its consent says the images are **"never sold, never used for advertising, never used to find
  out who you are."** Recruitment must keep that promise word for word and must never sit next to
  ZendID or identity messaging.

## Visuals

ZendID and Ziro use Zend's visual identity (paper, ink, drawn objects, no boxes) plus the **six
flash colours** of the till, used sparingly. Details in `07-visual-identity.md`.

- **The palm seal** is ZendID's own object: a round stamp with palm lines in the middle and
  "IT'S REALLY @NAME ✦ ZENDID" around the rim, in the flash colours.
- **The live scan**: a drawn hand lit in the flash colours, its lines traced, the seal landing,
  then "Verified · it's really @lea".
- **Sealed objects**: real things that should only work for one person, each with the seal stamped
  on: a till receipt (Ziro), a concert ticket, a ballot, an app's welcome card, a gym pass, a
  parcel label.
- Show hands of many skin tones. Never a photo-real scan grid, a face, or anything that looks like
  surveillance.

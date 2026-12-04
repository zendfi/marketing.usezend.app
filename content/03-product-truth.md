# 03 · Product truth: the claims register

The single source of truth for what marketing may say. Written from the code and launch settings
as of **1 December 2026**. If a claim isn't here as LIVE, don't make it. If something here looks
out of date, ask product before you publish, then fix this file.

Status labels: **LIVE**, **ROLLING OUT**, **COMING**, **VISION** (see `README.md`).

## Where Zend runs

| Platform | Status | Say |
|---|---|---|
| Web app at **app.usezend.app** | LIVE | "Open Zend at app.usezend.app." |
| Android | ROLLING OUT (private testing, no public store listing yet) | Nothing about stores until the listing is live. |
| iPhone | COMING | Nothing until the listing is live. |

The site's store buttons stay hidden until a listing exists. Marketing follows the same rule.

## The consumer product

### Getting started

| Feature | Status | What you can say | Numbers and rules |
|---|---|---|---|
| Sign in with Google | LIVE | "Sign in with Google. No new password, no long code to write down." | Google is the only sign-in option today. Don't mention Apple or phone-number sign-in. |
| Your @name | LIVE | "Everyone has an @name." "Just @theirname." | 3 to 20 characters. You can change it twice, at least a year apart. |
| Your own pay page | LIVE | "Share your page and anyone can pay you." | Lives at `zdfi.me/@yourname`. |
| Your currency | LIVE | "Amounts show in your own currency." "You can change it any time." | Set from where you signed up; about 190 countries map to their local currency. Changeable in Settings. |
| Optional app lock | LIVE | "Lock Zend with your fingerprint or face." | Off by default, phone only. |

### Sending and getting paid

| Feature | Status | What you can say | Numbers and rules |
|---|---|---|---|
| Send to an @name | LIVE | "Send to a name." "Free between people." | No fee to send to someone on Zend. Don't say "instant"; say "in seconds". |
| Send to an email | LIVE | "Type an email instead of a name. If they have an inbox, they can have it." | |
| Money links | LIVE | "Send it as a link. They don't need Zend yet." "If nobody collects in time, it comes back to you." | Links last 7 days by default (from 1 hour up to 30 days). Several people can collect one link. Limits per link and per day apply; check current numbers with product before quoting any. |
| Paper codes | LIVE | "Turn any amount into a code you can read out, write down or stick on a fridge." | Collected from the "Have a cash code?" button on the welcome screen. |
| Ask links (requests) | LIVE | "Ask for money with a link." | Can be paid from Zend, or by Nigerian bank transfer. |
| QR codes | LIVE | "Scan to pay." "Show your code to get paid." | |
| Pay in a chat | LIVE | "Ask, pay and reply in the same thread." | |

### Social

| Feature | Status | What you can say | Numbers and rules |
|---|---|---|---|
| Chats | LIVE | "Chat and pay in one place." | **Not end-to-end encrypted.** Never say "encrypted chats", "private messages nobody can read" or similar. |
| Group chats | LIVE | "Group chats with money built in." | Up to 20 people. |
| Activity feed | LIVE | "Every payment is a moment. React, reply, laugh about it later." | |
| Privacy | LIVE | "Everything starts private. You choose, one payment at a time, who gets to see it." | |
| Block and report | LIVE | "Block or report anyone, any time." | |
| Delete your account | LIVE | Only if asked. | |

### Adding and taking out money

| Feature | Status | What you can say | Numbers and rules |
|---|---|---|---|
| Add money by Nigerian bank transfer | LIVE | "Add money by bank transfer from a Nigerian bank." | From the equivalent of $0.50. Only Naira bank transfers today. |
| Add money in other currencies | ROLLING OUT (off) | Nothing. | |
| Cash out to a bank | LIVE | "Cash out to a bank in Nigeria, the US, the UK or the euro area." | Nigeria: Naira banks, about a 1% fee. US, UK and euro area: needs an identity check with our banking partner first, from the equivalent of $5. Never say "cash out anywhere". |

### Built, but switched off for launch

Don't mention any of these without product sign-off. They may change before they arrive.

| Feature | Status | Notes |
|---|---|---|
| Group money ("pools") | ROLLING OUT (off) | Built; held back on purpose. |
| Savings goals and pockets | ROLLING OUT (off) | Built; held back. Never say "interest", "yield" or "earn". |
| Send to someone nearby ("Zend Drop") | ROLLING OUT (off) | Built; not reachable in the app yet. |
| Pay offline | ROLLING OUT (test users only) | Small amounts, testing only. |
| Cash stickers in chats | ROLLING OUT (off) | |
| Voice notes, chat search, disappearing messages | ROLLING OUT (off) | |

### The "real person" check

Status: **LIVE** in production (confirmed by the founder, 1 December 2026).

| What it is | What it isn't (yet) |
|---|---|
| A short live selfie check that shows a real person, not an automated account, controls the account. A check mark appears next to their name. | **Not** an identity check. It says nothing about the person's real name. |
| Valid for 24 months. Hidden again if the person changes their name, @name, photo or bio, until they check again. | **Not** one person, one account. Today one person could pass the check on more than one account. |
| Apps built on Zend can see whether a person passed it (yes or no, nothing else), if the person shared their profile with the app. | Zend doesn't keep the selfie. |

Say: "Verified real person." "A check mark means a real person, not an automated account."
Don't say: "verified identity", "KYC", "one person, one account", "unique human" (that's the
VISION in `04-zendid.md`, not today's check).

The second level, "ID verified" through a banking partner, is COMING and not built.

### ZendID and Ziro

Status: **COMING**. Nobody can prove their @name or pay with their palm yet. Public copy says
"coming soon" (usezend.app/zendid and usezend.app/ziro). Full rules in `04-zendid.md`.

| Piece | Status | What you can say | Numbers and rules |
|---|---|---|---|
| **ZendID**: you give your @name, your palm proves it | COMING | "Your @name. Proven by your palm." "They learn it's really you. Never your palm, your balance or your money." | Nothing checks a palm without the person's yes, right then. There's no search by palm: a check always starts from the @name the person gives. |
| **Ziro**: palm pay at the counter, ZendID's first application | COMING (built, not open to real customers) | "Pay with your palm." "Any phone becomes a till." "Money lands in your Zend." | Pilot planned on one university campus. Every payment asks for a 4-digit Ziro PIN until the palm model clears its bar; amounts capped very low. |
| The @name check at the till | COMING (built in Ziro's latest code, not released) | "Type your @name first and your palm only has to match you." | Needs the front-camera colour flash. Still asks for the PIN until its accuracy report clears. Repeated wrong palms pause checks with that @name and tell the owner. |
| The colour flash | COMING | "On the front camera, the screen flashes colour on your palm." | Front camera only. Back-camera tills skip it and always ask for the PIN. Always say "on the front camera" when it's described as a step. |
| ZendID for apps, gates, ballots and doors | COMING (designed, not built) | "What ZendID is built for." | Never imply it runs anywhere today. No partner names. |
| Counted once ("one person, one account") | VISION | Decks and founder talks only, as "later, once it's proven at scale". | The spec allows this claim only after its own accuracy report passes. |

## The builder platform

All LIVE unless marked. Details and messaging in `05-build-on-zend.md`.

| Product | Status | One line |
|---|---|---|
| ZApps (apps inside Zend) | LIVE | Web apps that open inside Zend, with sign-in, payments, chats and the feed built in. |
| Pay with Zend (any website) | LIVE | One-time payment links any website or backend can create. Payers use Zend or a Nigerian bank transfer. |
| Automated accounts (agents) | LIVE | Accounts run by code, marked **Automated**, paying within the owner's limits. Owner must pass the real-person check. |
| Devices (hardware) | LIVE | Boards like ESP32, Arduino and Raspberry Pi ask people to pay their owner, sell passes and check people in. They can't hold or send money. |
| Zend CLI | LIVE | Log in with your phone, create and deploy apps from the terminal. |
| SDKs | LIVE | TypeScript, Go and Python. Free, MIT-licensed. |
| Docs for AI coding assistants | LIVE | The developer docs plug into AI coding assistants. Zend doesn't offer its own AI agent toolkit. |
| Discover (finding apps in Zend) | LIVE | Public apps are reviewed; private apps aren't and say so. |

Apps built on Zend you may name: **Owambe Rooms** (a party game for strangers), **Accident** (a
guessing game with a leaderboard), **Coin Flip** (the 10-minute example). Check with product that
an app is publicly reachable before featuring it.

## Fees

| Who pays | What | Say |
|---|---|---|
| People sending to people | Nothing | "Free between people." |
| People cashing out to a bank | A fee depending on the bank and country (about 1% to Nigerian banks) | "Cashing out to a bank has a small fee." Never "no fees, ever". |
| Builders | No platform fee **today**. Zend covers network costs for apps up to a monthly budget per tier. | "Free to start." Never "free", "free forever", "no fees for developers" or "unlimited": builder pricing is coming (see below). |
| Ziro sellers (COMING) | A Ziro fee of **0.1%** per payment. Nothing monthly. | "0.1% a payment, nothing monthly." OK in anything aimed at businesses. A minimum fee per payment is still an open decision (none today); if one is added, the line changes. |
| People using ZendID (COMING) | Not decided | Nothing. "Free for people" needs founder sign-off. |
| Apps using ZendID (COMING) | Not decided | Nothing. Part of builder pricing, still being decided. |

### How Zend makes money (team only)

- **Today:** a small fee when people cash out to a bank.
- **The plan:** Zend's main business is **people building on top of it**: apps, websites,
  automated accounts and devices that use the network. How builders will be charged is **still
  being decided**. Ziro's per-payment fee for sellers is part of the same idea, and apps using
  ZendID may be too (not decided).
- **Rule:** don't describe builder pricing anywhere public, and don't promise builders it will stay
  free. "Free to start" is the honest line until pricing is set. In investor decks, "Zend earns
  when others build on it" is fine, labelled as the plan.

## Under the hood (team only, never in public copy)

You need this to brief partners and answer hard questions. None of these words go in public
copy (see `06-voice-and-language.md`). If a journalist asks, the approved answers are in
`10-tough-questions.md`.

- Zend runs on the Sui network. Balances are held in US dollar digital money (Circle's USDC) and
  shown in each person's own currency.
- Network costs are covered by Zend, which is why sending between people is free.
- Google sign-in creates the person's account without a recovery phrase.
- Money links are held by a public program with no admin, pause or fee: the money goes to whoever
  collects it, or back to the sender.
- Fair draws for apps use the network's built-in randomness, recorded once and checkable by anyone.

## Never claim

| Don't say | Why |
|---|---|
| "Instant" | Sends take seconds. Say "in seconds". |
| Any user, download, volume or country count | We haven't published any. |
| "Available on Google Play / the App Store" | Not until the listings are live. |
| "Encrypted chats" | Chats aren't end-to-end encrypted. |
| "No fees, ever" / "completely free" | Cashing out costs something, and Ziro will charge sellers. |
| "Cash out anywhere" / "in any currency" | Four bank currencies today. |
| "Earn interest", "yield", "savings account" | No interest product. Savings goals are off. |
| "Bank", "bank account", "card" | Zend isn't a bank and has no card. |
| "Open protocol", "permissionless", "decentralised" | Zend runs the platform, review and limits. |
| "Verified identity", "one person, one account", "unique human" for the check mark | Today it means "real person", nothing more. One-person-one-account is the VISION. |
| "Free for developers forever" | Builder pricing is still being decided. |
| "Ziro is live", "ZendID is live", "pay with your palm today", "available now", a launch date | Both are COMING. |
| "Your palm is your ID", "replaces your passport", "verified identity" for ZendID | ZendID proves your @name. It isn't a government identity. |
| "Unique person", "counted once", "one person, one account", "one real person, one Zend" in public | VISION, with legal blockers. Decks and founder talks only. See `04-zendid.md`. |
| "ZendID knows who you are", or any check without the person's yes | Nothing checks a palm unless the person says yes, right then. |
| "No PIN needed" | Every Ziro payment asks for the PIN until the palm model clears its bar. |
| "Free for people" (ZendID) | Not confirmed. Founder sign-off first. |
| "Safer than cards", "unhackable", "impossible to fake" | Untestable and untrue as absolutes. |
| "Zend can't touch your money" / "Zend never holds your money" | True by design, but a regulatory claim. Legal sign-off first. "Money moves only when you confirm it" is fine. |
| "Built in Nigeria for Nigerians" / "Africa's…" | Zend has no home country. |
| "Crypto", "blockchain", "Web3", "wallet" | Word rules. |

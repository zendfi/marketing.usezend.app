# 03 · Product truth: the claims register

The single source of truth for what marketing may say. Written from the code and launch settings
as of **1 December 2026** (ZendID and Ziro updated **8 December 2026**). If a claim isn't here as
LIVE or EARLY ACCESS, don't make it; EARLY ACCESS claims always say "in early access". If something here looks
out of date, ask product before you publish, then fix this file.

Status labels: **LIVE**, **EARLY ACCESS**, **ROLLING OUT**, **COMING**, **VISION** (see `README.md`).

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
| Valid for 24 months. Hidden again if the person changes their name, @name, photo or bio, until they check again. | **Not** a promise that each person has only one account. One person could pass the check on more than one account. |
| Apps built on Zend can see whether a person passed it (yes or no, nothing else), if the person shared their profile with the app. | Zend doesn't keep the selfie. |

Say: "Verified real person." "A check mark means a real person, not an automated account."
Don't say: "verified identity", "KYC", "one person, one account", "unique human". Uniqueness isn't
offered by the check or by ZendID. Setting up ZendID starts with a selfie check like this one.

The second level, "ID verified" through a banking partner, is COMING and not built.

### ZendID and Ziro

Updated **8 December 2026** from `zendid-truth-2026-12.md`, the source of truth for ZendID and Ziro.
Full rules in `04-zendid.md`.

| Piece | Status | What you can say | Numbers and rules |
|---|---|---|---|
| **ZendID**: your identity on Zend, set up once | LIVE | "Set it up once, in about two minutes." "Pay with your palm and show you're a real person, without handing over who you are." "Your palm is read, never kept." | In the Zend app, Settings → ZendID: a selfie check, then each palm, then a 4-digit ZendID PIN, then your limits. After that, either palm works. The in-app consent says: "A few pictures of each palm go, locked, to Zend's secure matching system, which reads them once and deletes them. Pictures are never kept." |
| "You're a real person" | LIVE | "Show you're a real person." | The selfie check. |
| **Ziro**: paying at the till, ZendID at the counter | EARLY ACCESS | "Pay with your palm." "Leave the cards at home." "Either palm. Your PIN. Paid." "Any phone is a till." "Money lands in your Zend." | The shop types the amount; you hold up either palm (the shop points any camera at your hand or turns the screen to you); the till may greet you by first name; you enter your ZendID PIN. Every payment asks for the PIN. A browser works as a till too. Say "in early access" and "at shops that take Ziro", never "coming soon"; no shop, campus or city names without product sign-off. |
| **Pay a shop from your own phone** | EARLY ACCESS | "Pay from your phone with one palm." "At the till, hold up your palm. Or scan the till's code and use your palm on your phone." | The till has two tabs, "Your palm" and "Your phone"; on "Your phone" it shows a code ("Scan this with Zend on your phone"). You scan it in Zend, see the shop and amount, tap "Pay with your palm", hold one palm to your phone's camera (front or back), then, for now, enter your ZendID PIN. The till turns to Paid by itself. People who set up ZendID before 8 December 2026 "Scan your palms again" once first. |
| Limits and pauses | LIVE | "You set the most per payment and per day. Nobody else can raise them." "'Wasn't me' pauses ZendID at once." | Three wrong PINs pause ZendID too. Turning ZendID off destroys your palm details. |
| No PIN for small amounts on your own phone | COMING | "Soon, small amounts from your own phone won't need your PIN." Only labelled COMING. | Switches on once phones can show they run the genuine Zend app. Never claim no-PIN as live, at the till or on your phone. |
| "Continue with ZendID" for apps | COMING | "Apps get a yes. Never your palm, your balance or your money." | Confirming it's you in another app, with one palm on your own phone. Apps get a yes and a code that only works for that app, so two apps can't compare notes. Test mode first, live mode after review. No partner names. |
| "Your ID was checked" | COMING | "Share only what you choose, like your country or that you're over 18." | Never as "verified identity". |
| Accuracy | None published | Nothing. | No accuracy number until one comes from a real, published test. |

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
| Ziro shops (EARLY ACCESS) | One small Ziro fee per payment. Nothing monthly. | "One small Ziro fee a payment, nothing monthly." OK in anything aimed at businesses. Never write a percentage; send shops to the Ziro merchant page for the current rate. |
| People using ZendID | Not decided | Nothing. "Free for people" needs founder sign-off. |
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
| "No fees, ever" / "completely free" | Cashing out costs something, and Ziro charges shops. |
| "Cash out anywhere" / "in any currency" | Four bank currencies today. |
| "Earn interest", "yield", "savings account" | No interest product. Savings goals are off. |
| "Bank", "bank account", "card" | Zend isn't a bank and has no card. |
| "Open protocol", "permissionless", "decentralised" | Zend runs the platform, review and limits. |
| "Verified identity", "one person, one account", "unique human" for the check mark | It means "real person", nothing more. Uniqueness isn't offered. |
| "Free for developers forever" | Builder pricing is still being decided. |
| "Pay with your palm anywhere", "Ziro is live", "Ziro is coming soon", "Continue with ZendID is live", a launch date for anything COMING | Ziro, at the till and from your own phone, is in EARLY ACCESS. Say "in early access, at shops that take Ziro". No PIN for small amounts, apps and the ID check are COMING. |
| Any line from the retired ZendID list | Retired on 6 and 8 December 2026. The list is in `06-voice-and-language.md` and `zendid-truth-2026-12.md`. |
| "Your palm is your ID", "replaces your passport", "verified identity" for ZendID | ZendID isn't a government identity. "Your ID was checked" is COMING and shares only what the person chooses. |
| "Unique person", "one person, one account", "one real person, one Zend", in any form | Not offered. Don't promise it, not even as "later". |
| "ZendID knows who you are", or any check without the person there | Nothing checks a palm unless the person holds it up, right then. |
| "No PIN needed", or no-PIN as live anywhere | Every payment, at the till and on your own phone, asks for the ZendID PIN today. "No PIN for small amounts" is COMING, on your own phone only. |
| A Ziro fee percentage | Say "one small Ziro fee a payment, nothing monthly". |
| Any accuracy number | None published from a real test yet. |
| "Free for people" (ZendID) | Not confirmed. Founder sign-off first. |
| "Safer than cards", "unhackable", "impossible to fake" | Untestable and untrue as absolutes. |
| "Zend can't touch your money" / "Zend never holds your money" | True by design, but a regulatory claim. Legal sign-off first. "Money moves only when you confirm it" is fine. |
| "Built in Nigeria for Nigerians" / "Africa's…" | Zend has no home country. |
| "Crypto", "blockchain", "Web3", "wallet" | Word rules. |

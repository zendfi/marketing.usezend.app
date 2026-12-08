# 05 · Build on Zend

**Build on the money network for the internet.** Docs: developers.usezend.app.

This is the "anyone can build on it" half of the vision. Zend gives builders three things they'd
otherwise spend months on, so they can build the fun part:

| Builders get | What it means |
|---|---|
| **People** | Sign in with Zend. Every person has an @name and one ID that's the same in every app. No sign-up screen to build. |
| **Money** | Pay, ask links, money links, splits, prizes, fair draws, pay-to-read and spend limits. Zend draws every money screen, so the builder never handles payment details. |
| **Reach** | Apps live in the chats and feed people already open: a button in every chat's Apps tray, cards in chats and the feed, Discover, and links that open anywhere. |

## Four ways to build

All LIVE.

### 1. Apps inside Zend (ZApps)

Web apps that open inside Zend, on the phone app and the web app.

- **Who for:** game makers, community tools, creators, anyone with a web app.
- **What they can do:** sign people in, take payments, split a payment with the app, post cards to
  chats and the feed, run live rooms without their own realtime server, hold prize pots, run draws
  nobody can rig, sell things to read.
- **Get started:** `npm install @zendfi/appkit`
- **Open by default:** any Zend account can create up to 10 apps. Private apps go live straight
  away without review, and say "Made by {you}. Not checked by Zend." Public apps in Discover are
  reviewed.
- **Examples to show:** Owambe Rooms (a live party game for six strangers), Accident (a guessing
  game with a ladder), Coin Flip (built in about ten minutes, no server).

### 2. Any website or backend (Pay with Zend)

One-time payment links a website or server creates. Payers pay from their Zend or by Nigerian bank
transfer, and the money goes to the builder's own Zend account.

- **Who for:** online shops, creators, SaaS, anyone selling on the web.
- **Get started:** `npm install pay-with-zend-sdk` (TypeScript), `go get github.com/zendfi/zend-go-sdk`
  (Go), or the Python SDK. There's a sandbox that checks a request without moving money.
- **Line:** "Get paid by anyone with a Zend, from any website."

### 3. Automated accounts (agents)

Zend accounts that code runs: assistants, reminders, tip jars, split helpers.

- **What they can do:** send messages, post short updates, get paid by @name, and pay people within
  limits.
- **The trust story:** every automated account is marked **Automated** for everyone. Its owner
  must have passed the real-person check. It pays only within the owner's limits (small by
  default, never above $499 a payment) and an optional list of who it may pay.
- **Line:** "Give your agent a way to pay, inside limits a person sets."
- **Careful:** Zend doesn't have an AI agent framework or agent payments standard. "Agents" means
  automated accounts any code can run, including AI. Don't claim more.

### 4. Hardware (Devices)

Small boards that join Zend: ESP32, Arduino, Raspberry Pi, MicroPython, and older Arduinos
through a bridge.

- **What they can do:** ask people to pay their owner (and share each payment with up to three
  people), sell passes, check people in, take settings from the owner or an app, send alerts and
  readings.
- **The trust story:** a device can't hold money, send money or see a balance. It can only ask.
- **Ideas to show:** pay-to-wash laundry, a gym door, a vending fridge, a pop-up stall, an event
  check-in.
- **Line:** "Put a price on anything with a power switch."

## Coming next: Continue with ZendID

Status: **COMING**. Not available to builders yet. Don't take sign-ups or promise access.

Today an app can know a **real person** is behind an account (the check mark: yes or no).
**"Continue with ZendID"** will let an app ask a sharper question: **"Is it really them, right
now?"** The app asks, the person holds up one palm on their own phone, and the app gets a yes and a
code that only works for that app. Two apps can't compare notes about the same person. The app
never sees the palm, the person's name (unless they choose to share it), their balance or their
money, and nobody can search for anyone by palm. Test mode comes first; live mode after review.

- **Ideas to show:** a ticket that only works in its owner's hand, a sign-up that knows a real
  person is there right now, a gym pass nobody can borrow.
- **Line:** "Know it's really them." Always with "coming soon".
- **Careful:** never "verified identity", "KYC", "one person, one account" or any uniqueness
  claim for ZendID. Pricing for apps using ZendID isn't set. **Ziro**, paying at shops with your
  palm (at the till, or from your own phone by scanning the till's code), is ZendID's use today,
  in early access. Rules in `04-zendid.md`.

## Tools around the platform

| Tool | What to say |
|---|---|
| Zend CLI (`npm install -g pay-with-zend-cli`, command `zend`) | "Log in with your phone, then create and deploy apps from your terminal. There's no password or key to type." |
| Docs for AI coding assistants | "Plug Zend's docs into your AI coding assistant so it builds against the real API." Works with the common assistants via the docs' MCP connection and `llms.txt`. |
| SDK licence | Free and MIT-licensed. |

## What builders can honestly be promised

| Promise | Rule |
|---|---|
| "Free to start." | OK. No platform fee today. Zend covers network costs up to a monthly budget per app tier. Never "free forever": Zend plans to earn from builders, and pricing is still being decided. |
| "You never build a payment screen." | OK. |
| "Money only moves when its owner confirms." | OK. Spend limits let small payments skip the confirm step, only inside limits the person set. |
| "Results anyone can check." | OK for apps that use draws and checked results. |
| "Your app in front of everyone on Zend." | No. Distribution is chats, cards, links and Discover for public, reviewed apps. Say "where your users already are". |
| "Works outside Zend." | Only for Pay with Zend. ZApps open inside Zend. |
| "Unlimited", "no limits" | No. Every app has a tier with limits. |

## Amounts in builder material

Developer docs currently price examples in Naira, because the first builders are in Nigeria. For
marketing aimed at builders everywhere, follow the global rule in `06-voice-and-language.md`:
show amounts in the scene's own currency. Product is aware the docs need the same treatment.

## Builder stories to tell

1. **"A party in ten minutes."** Owambe Rooms: six strangers, one live room, no server for chat or
   presence. Zend handled people, rooms and friends.
2. **"A game nobody can rig."** A draw recorded once, checkable by anyone. Not the players, not the
   app, not Zend.
3. **"The laundry that charges itself."** A board on a washing machine asks for the price, the
   student pays from their phone, the owner gets paid and the drum starts.
4. **"The assistant that tips."** An automated account that pays small thank-yous, inside limits
   its owner set, marked as automated for everyone.
5. **"Paid from anywhere."** A creator's shop page takes a Pay with Zend link; a buyer in another
   country pays in seconds.

Each story needs a real build behind it before it's published. Check with product.

# Zend marketing handbook

Everything the marketing team needs to tell Zend's story: what we believe, what we've built, how
we talk, how we look, and what we can and can't claim. Accurate as of **8 December 2026**. When
the product changes, update `03-product-truth.md` first; everything else points to it.

## Zend in one breath

**Zend is the internet's social money network.** People send money the way they send a message:
to a name, in a chat, as a link, by email, even as a code on a scrap of paper. It shows up in their
own currency, wherever they live. And Zend isn't only an app. Anyone can build on it: apps that
live inside your chats, websites that take payments, automated accounts that pay within your
limits, and devices like a gym door or a washing machine. And there's **ZendID**: your identity on Zend, set
up once, so you can pay with your palm and show you're a real person without handing over who you
are. At shops it's **Ziro** (in early access): hold up either palm, enter your ZendID PIN, and
it's paid. Or scan the till's code and pay from your own phone with one palm.

## Read in this order

| # | File | Use it for |
|---|---|---|
| 01 | [Vision and story](01-vision-and-story.md) | Why Zend exists, what we believe, where we're going. Start here. |
| 02 | [Positioning and messaging](02-positioning-and-messaging.md) | The category, the lines for each audience, the message house, how we compare. |
| 03 | [Product truth](03-product-truth.md) | **The claims register.** What's live, what's coming, the numbers you can quote, what you must never say. Check every claim here. |
| 04 | [ZendID and Ziro](04-zendid.md) | ZendID (your identity on Zend, set up once), Ziro (paying at shops with your palm), and the guardrails for both. |
| 05 | [Build on Zend](05-build-on-zend.md) | Apps, agents, hardware and websites: the builder story. |
| 06 | [Voice and language](06-voice-and-language.md) | How Zend sounds, the word rules, the example cast. |
| 07 | [Visual identity](07-visual-identity.md) | Colour, type, layout, illustration, motion, logo. |
| 08 | [Audiences](08-audiences.md) | Who we talk to, what each wants, the hook for each. |
| 09 | [Campaigns and copy bank](09-campaigns-and-copy-bank.md) | Campaign ideas, ready-to-use copy, boilerplate, the approval flow. |
| 10 | [Tough questions](10-tough-questions.md) | Straight answers for press, partners and comments. |

## Status labels

Every feature and claim in these docs carries one of five labels. Use them in briefs and reviews.

| Label | Meaning | How to talk about it |
|---|---|---|
| **LIVE** | People can use it today. | Say it plainly. |
| **EARLY ACCESS** | People can use it today, but not everywhere and not everyone yet. | Say it's in early access, and where it works ("at shops that take Ziro"). Never "coming soon". No shop, campus or city names without product sign-off. |
| **ROLLING OUT** | Built, but switched off for launch or on for some people only. | Don't promise it. Mention only with product sign-off. |
| **COMING** | Designed and partly built. Not usable yet. | "Coming soon" with approval. No dates unless product gives one. |
| **VISION** | Where we're going. Little or no code yet. | Tell it as direction, never as a feature. Follow the guardrails in the relevant doc. |

## Five rules that matter most

1. **Check every claim against `03-product-truth.md`.** If it isn't there as LIVE, it isn't live.
   EARLY ACCESS is usable today, so say "in early access", never just "live".
2. **No crypto words in anything the public reads.** Not Sui, blockchain, crypto, token, wallet,
   gas, transaction or any of the others in `06-voice-and-language.md`.
3. **No home country.** Zend works anywhere. Show amounts in the reader's or the scene's own
   currency, and spread examples across the world. Lagos is one stop, not the centre.
4. **Never "instant", never invented numbers.** Say "in seconds". We publish no user or volume
   figures yet.
5. **ZendID and Ziro go through founder and legal sign-off.** Setting up ZendID is LIVE. Ziro at
   the till and paying a shop from your own phone are in EARLY ACCESS, and both ask for the ZendID
   PIN. No PIN for small amounts, apps and the ID check are COMING. Palm data is sensitive
   personal data, and uniqueness isn't offered. See `04-zendid.md` and `zendid-truth-2026-12.md`.

## Sources

These docs are written from the product itself, not from memory. The main sources, if you need
to check something with the product team:

- Live site copy: `zend-site/` (usezend.app) and the launch film `launch-film/v3/`.
- Launch switches for app features: `zendapp/lib/src/core/zend_features.dart`.
- Word rules: `.kiro/steering/user-facing-language.md`.
- Builder positioning draft: `zend-docs/drafts/positioning.md`; developer docs: `zend-docs/`.
- ZendID: `.kiro/specs/zendid/` (requirements, design, tasks); public page `zend-site/app/zendid/`.
- Ziro: `.kiro/specs/ziro-palm-pay/` (requirements, design, go-live); the matching system in
  `src/ziro/` and `ziro/enclave/`.
- Human badge: `.kiro/specs/human-badge/requirements.md`.

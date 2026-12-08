# ZendID and Ziro: what's true now (December 2026)

Source of truth for copy until the product changes again. Updated **8 December 2026** (first
agreed with the product owner on 2026-12-06); engineering detail in `.kiro/specs/zendid/`
(Revision 2) and `.kiro/specs/ziro-palm-pay/`. Every line in the handbook, the site and campaigns
must agree with this page. Follow `.kiro/steering/user-facing-language.md` (no crypto words;
"confirm it's you"; amounts with formatMoney).

## Status, 8 December 2026

| Piece | Status |
|---|---|
| Setting up ZendID (selfie check, palms left and right, a 4-digit ZendID PIN, limits) | **LIVE** |
| "You're a real person" | **LIVE** |
| Ziro: paying at shops with either palm, then your ZendID PIN, any camera | **EARLY ACCESS** |
| Paying a shop from your own phone: scan the till's code, one palm, then your ZendID PIN (for now) | **EARLY ACCESS** |
| No PIN for small amounts on your own phone | **COMING** |
| "Continue with ZendID" for apps | **COMING** |
| "Your ID was checked" | **COMING** |

**EARLY ACCESS** means people can use it today, but not everywhere and not everyone yet. Say "in
early access" and "at shops that take Ziro". Never "coming soon" for Ziro or for paying from your
own phone, and never "rolling out" as Ziro's label any more. No shop, campus or city names without
product sign-off.

## Retired (never say these again)
- "Your @name, proven by your palm." ZendID is not "give an app your @name, your palm proves
  it". @names are not part of ZendID or Ziro at all: an @name is public, so it would let
  anyone aim checks at one person.
- "Type your @name at the till", "show both palms" to pay, "the screen flashes colour", "the
  till has to use its front camera".
- "One person, one account", "counted once", "unique person": not offered. Uniqueness is
  deferred; don't promise it in any form, even as "later" in customer-facing copy.
- "Ziro PIN" (it's the ZendID PIN). "Palm pay" as the product name (it's ZendID; Ziro is
  paying at shops).
- "1 in 100,000" or any accuracy number we haven't published from a real test.
- "Photos of your palm never leave your phone" (they don't stay on it). Say instead: pictures of
  your palm are only read on your phone or inside Zend's sealed matching system, and never kept.
- "Your palm is checked live", "it's really you, right now", or any claim that ZendID checks the
  hand is live. There's no live-hand check at the till or on your own phone yet; the ZendID PIN is
  what stops a copy of a palm.
- "No PIN" as something you can do today. Every payment, at the till and on your own phone, asks
  for the ZendID PIN for now. "No PIN for small amounts" is COMING, on your own phone only.
- A Ziro fee percentage. Say "one small Ziro fee a payment, nothing monthly", and send shops to
  the Ziro merchant page for the current rate.

## What ZendID is
ZendID is your identity on Zend, set up once in the Zend app (Settings → ZendID). It lets you
pay with your palm and show you're a real person, without handing over who you are.

Setting up (about two minutes, once): a quick selfie check that you're a real person, then
your palms, left and right, then a 4-digit ZendID PIN, then your limits. After that, either
palm works.

What the app says when you add your palms (the consent, word for word): "A few pictures of each
palm go, locked, to Zend's secure matching system, which reads them once and deletes them.
Pictures are never kept."

Approved line: **"Your palm is read, never kept."** Long form: pictures of your palm are only read
on your phone or inside Zend's sealed matching system, and never kept.

What ZendID can say about you, only when you say yes:
- **You're a real person** (the selfie check). LIVE.
- **It's really you** (your palm, then your ZendID PIN). EARLY ACCESS, at
  the till and on your own phone when you pay a shop.
- **Your ID was checked**, sharing only what you choose (for example country, over 18). COMING.

Apps get a yes and a code that only works for that app, so two apps can't compare notes about
you (COMING, with "Continue with ZendID"). Never your palm, your name (unless you choose to share
it), your balance or your money. Nobody can search for you by palm: every check needs you, right
then.

## Ziro: paying at the till (EARLY ACCESS)
1. The shop types the amount.
2. You hold up either palm. The shop can point its phone's camera at your hand or turn the
   screen to you. Any camera works. No card, no phone, no cash.
3. The till may greet you by first name, and you enter your ZendID PIN.
4. Paid. "Thanks, Ada" on the till; "You paid ₦3,500 at Mama Put. Not you? Tap to tell us." on
   your phone.

Any phone is a till; a browser works too. One small Ziro fee a payment for the shop, nothing
monthly (never write a percentage; the current rate is on the Ziro merchant page). You set the
most per payment and per day; nobody else can raise them. "Wasn't me" on any payment pauses
ZendID at once. Three wrong PINs pause it too. Turning ZendID off destroys your palm details.

## Paying a shop from your own phone (EARLY ACCESS)
1. The customer taps "Your phone" on the till, which shows a code: "Scan this with Zend on your phone".
2. You scan it in the Zend app and see the shop and the amount.
3. You tap "Pay with your palm" and hold one palm to your phone's camera (front or back).
4. For now, you then enter your ZendID PIN on your phone.
5. The till turns to Paid by itself.

If you set up ZendID before 8 December 2026, the app asks you to "Scan your palms again" once
before your first payment from your phone.

## Still COMING
- **No PIN for small amounts on your own phone.** It switches on once phones can show they're
  running the genuine Zend app (team detail; in public just say "soon"). Never claim no-PIN
  anywhere as live. At the till, every payment asks for the ZendID PIN.
- **"Continue with ZendID" for apps.** Your app asks, the person holds up one palm on their own
  phone, your app gets a signed yes and a per-app code. Test mode first; live mode after review.
- **"Your ID was checked"**, sharing only what the person chooses.

## Words
- ZendID (one word, capital I-D). Ziro is "ZendID at the counter" / "paying at shops".
- "ZendID PIN", "your palm", "hold up your palm", "either palm", "confirm it's you".
- Approved lines: "Leave the cards at home." "Your palm finds you. Your PIN says yes." "Either
  palm. Your PIN. Paid." "Your palm is read, never kept." New, EARLY ACCESS: "At the till, hold up
  your palm. Or scan the till's code and use your palm on your phone." "Pay from your phone with
  one palm."
- Status labels: LIVE (set-up, real-person check), EARLY ACCESS (Ziro at the till, paying a shop
  from your own phone), COMING (no PIN for small amounts on your own phone, "Continue with
  ZendID", the ID-checked claim).

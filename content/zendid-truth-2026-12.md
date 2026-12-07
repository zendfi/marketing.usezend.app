# ZendID and Ziro: what's true now (December 2026)

Source of truth for copy until the product changes again. Agreed with the product owner on
2026-12-06; engineering detail in `.kiro/specs/zendid/` (Revision 2). Every line in the
handbook, the site and campaigns must agree with this page. Follow
`.kiro/steering/user-facing-language.md` (no crypto words; "confirm it's you"; amounts with
formatMoney).

## Retired (never say these again)
- "Your @name, proven by your palm." ZendID is not "give an app your @name, your palm proves
  it". @names are not part of ZendID or Ziro at all: an @name is public, so it would let
  anyone aim checks at one person.
- "Type your @name at the till", "show both palms" to pay, "the screen flashes colour", "the
  till has to use its front camera".
- "One person, one account", "counted once", "unique person": not offered. Uniqueness is
  deferred; don't promise it, even as "later" in customer-facing copy.
- "Ziro PIN" (it's the ZendID PIN). "Palm pay" as the product name (it's ZendID; Ziro is
  paying at shops).
- "1 in 100,000" or any accuracy number we haven't published from a real test.
- "Photos of your palm never leave your phone" (it's changing). Say instead: pictures of your
  palm are only read on your phone or inside Zend's sealed matching system, and never kept.

## What ZendID is
ZendID is your identity on Zend, set up once in the Zend app (Settings → ZendID). It lets you
pay with your palm and show you're a real person, without handing over who you are.

Setting up (about two minutes, once): a quick selfie check that you're a real person, then
your palms, left and right, then a 4-digit ZendID PIN, then your limits. After that, either
palm works.

What ZendID can say about you, only when you say yes:
- **You're a real person** (the selfie check). LIVE.
- **It's really you, right now** (your palm, checked live). LIVE at shops with the PIN;
  COMING on your own phone.
- **Your ID was checked**, sharing only what you choose (for example country, over 18). COMING.

Apps get a yes and a code that only works for that app, so two apps can't compare notes about
you. Never your palm, your name (unless you choose to share it), your balance or your money.
Nobody can search for you by palm: every check needs you, right then.

## Ziro: paying at shops (LIVE, rolling out)
1. The shop types the amount.
2. You hold up either palm. The shop can point its phone's camera at your hand or turn the
   screen to you. No card, no phone, no cash.
3. The till may greet you by first name, and you enter your ZendID PIN.
4. Paid. "Thanks, Ada" on the till; "You paid ₦3,500 at Mama Put. Not you? Tap to tell us." on
   your phone.

Any phone is a till; a browser works too. One small Ziro fee per payment for the shop (see the
merchant page for the current rate); nothing monthly. You set the most per payment and per
day; nobody else can raise them. "Wasn't me" on any payment pauses ZendID at once. Three wrong
PINs pause it too. Turning ZendID off destroys your palm details.

## On your own phone (COMING)
Pay a shop's code, or confirm it's you in another app: hold one palm to your phone's camera.
No PIN for small amounts, because your phone is the second thing a stranger would need. This
is also how apps will check ZendID ("Continue with ZendID").

## For developers (COMING)
"Continue with ZendID": your app asks, the person holds up one palm on their own phone, your
app gets a signed yes and a per-app code. Test mode first; live mode after review.

## Words
- ZendID (one word, capital I-D). Ziro is "ZendID at the counter" / "paying at shops".
- "ZendID PIN", "your palm", "hold up your palm", "either palm", "confirm it's you".
- Status labels: LIVE (set-up, real-person check, Ziro with PIN), COMING (own-phone check,
  ID-checked claim, developer access).

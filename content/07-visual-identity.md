# 07 · Visual identity

The rule in one line, from the site's stylesheet: **warm neutrals, ink for actions, colour from
people, one small orange signal, Geist with tight tracking. No boxes: sections are separated by
space and type. Illustrations are drawn objects, not UI cards.**

The app and the site share this identity. So should every ad, deck and poster.

## Colour

### Core

| Name | Hex | Use |
|---|---|---|
| Page | `#F2F1ED` | Main background. Never pure white. |
| Page 2 | `#E8E6E1` | Soft section shifts. |
| Paper | `#FFFEFC` | Objects: notes, letters, receipts. |
| Ink | `#0F0F0E` | Text and main buttons. Never pure black. |
| Muted | `#5C5B57` | Body text. |
| Faint | `#A19F99` | Footnotes. |
| Line | `#E2E0DA` | Hairlines, rarely. |
| Signal | `#FF4D1A` | The one brand colour. Dots, stamps, a hand-drawn underline. Never fills or body text. |
| Green | `#052F26` | The closing section, ribbons. |
| On green | `#F7F6F3` | Text on green. |
| Positive | `#12A150` | Success ticks only. |

Debits are shown in ink, never red. A payment out isn't an alarm.

### Colour from people

Brand colour comes from the cast, each with a pastel tint used for their avatar:

Léa `#F4B740` · Jonas `#8DBDEB` · Kenji `#93CBA0` · Priya `#F2A08B` · Asha `#C9AAF0` ·
Mum `#F3D1B0` · Rafa `#9ED9CC` · Minji `#F5C3D2` · Ana `#F3D46A` · Amara `#E8B98A` ·
Wanjiru `#B8DB91` · Kwame `#EBA3A3` · Kemi `#A9C4F5` · Jide `#F0B58C` · Nia `#D7B4F3` · Yuri `#93D3E8`

### ZendID and Ziro's flash colours

ZendID and Ziro add the six colours the screen flashes on a palm. Use them sparingly: an
underline, a soft glow, paint chips, the palm seal's rim, the flash itself. Never as backgrounds
or body text.

`#FFFFFF` · `#FF3D7F` · `#22D3EE` · `#B6F03C` · `#FFB020` · `#8B5CF6`

The ZendID and Ziro underline is a gradient of pink, amber, cyan and violet. The Zend underline
is Signal.

## Type

- **Geist**, Light to Bold. Tight tracking on headlines (about −0.05em at display sizes).
- Headlines: SemiBold, very large, short. A soft second line in Light is a signature: "Cash that
  works / *anywhere.*", "Your @name. / *Proven by your palm.*", "Pay with / *your palm.*"
- Body: Regular, Muted colour, generous line height.
- Figures: tabular numbers for amounts.
- Monospace only for receipts and codes (`7KQ·M3TX·9PZR·WD4H`).

## Layout

- **No boxes.** No cards, panels or bordered containers for sections. Separate with space and type.
- Big type, lots of space, one idea per screen.
- A fine paper grain over the page, so it reads as a surface.
- Things bleed past the edge on purpose: ribbons, glows, watermarks.

## Illustration

**Drawn objects, real things.** A banknote, a letter in an envelope, a scrap of paper with tape, a
torn receipt, a sticky note, dice, a luggage tag, a price tag, a folded map, the Moon. Flat warm
colours, soft shadows, a slight tilt.

Signature objects:

| Object | Story |
|---|---|
| The Zend note | A banknote marked ZEND, stamped "WORKS ANYWHERE", travelling city to city. |
| The money link card | "for whoever's first", then "Collected by Kenji in Tokyo". |
| The letter | "Léa sent you €20 on Zend", an envelope, an "Open Zend" button. |
| The paper code | Lined yellow paper, tape, "for whoever finds this ♡". |
| The receipt | Mono type, torn edge. For bank statements (the past) or a seller's day (Ziro). |
| The palm seal (ZendID) | ZendID's own object. A round stamp with palm lines in the middle and "IT'S REALLY @NAME ✦ ZENDID" around the rim, in the flash colours. It lands like a stamp. |
| The live scan (ZendID) | A drawn hand lit in turn by the flash colours, its lines traced, the seal landing, then "Verified · it's really @lea". A 7-second loop; at rest it shows the finished, verified state. |
| Sealed objects (ZendID) | Real things that should only work for one person, each with the seal stamped on: a till receipt (Ziro), a concert ticket, a ballot ("Only @minji can cast @minji's vote"), an app's welcome card ("Welcome, @amara"), a gym pass (@nia), a parcel label (@kwame). Show them as a loose grid of objects, not cards. |
| The hand (ZendID, Ziro) | A drawn open palm with its lines traced in white and orange points. Many skin tones. |
| The till (Ziro) | A tilted phone: amount, palm, colour flash (front camera), Paid. |

Never: stock photos of people on phones, glowing circuit lines, coins, currency piles, dark
"crypto" aesthetics, neon, fintech blue, maps with flight arcs, padlocks and shields, scan grids
over faces or hands, ID cards, passports, fingerprints, or anything that looks like surveillance.
Use drawn shapes, not emoji, as icons inside illustrations (emoji render inconsistently).

## The logo

A slanted **Z** with a short bar above and below, like a currency sign. Ink or white on a rounded
square (`/zend-mark.png` in `zend-site/public/`). The wordmark is "Zend" in Geist SemiBold beside
it. Give it room; don't outline, recolour or animate it outside the film.

## Motion

- Things rise gently into place, a bounce on arrival, nothing spins.
- Content reads at rest. Motion adds, never hides. Respect reduced-motion settings.
- Signature moves: the hand-drawn underline drawing itself, a stamp landing, a note gliding to a
  new city, text lighting up word by word as you scroll.

## Film

The launch film is 50 seconds, in 16:9 (1920×1080) and 9:16 (1080×1920), audio at −14 LUFS.
Files: `zend-site/public/zend-launch-16x9.mp4` and `zend-launch-9x16.mp4`, with posters.
Its scenes are a model for short cuts: a chat ("wait. that's it?" / "yep."), "Money, as easy as a
text.", the logo and network line, "Zend works in…", the ribbons, the note, "Borders are for maps.",
the promises, "Go make someone's day.", and a money code for the viewer.

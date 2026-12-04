import type { Metadata } from "next";
import { CopyChecker } from "@/components/CopyChecker";
import { MoneyLine } from "@/components/MoneyLine";
import { PaletteCopy } from "@/components/PaletteCopy";
import { Reveal } from "@/components/Reveal";
import { people } from "@/lib/people";

export const metadata: Metadata = { title: "Tools" };

const CORE: [string, string, string][] = [
  ["Page", "#F2F1ED", "Main background"],
  ["Paper", "#FFFEFC", "Objects"],
  ["Ink", "#0F0F0E", "Text, buttons"],
  ["Muted", "#5C5B57", "Body text"],
  ["Signal", "#FF4D1A", "Dots, stamps, underlines"],
  ["Green", "#052F26", "Closing sections"],
  ["Positive", "#12A150", "Success ticks only"],
];
const FLASH = ["#FFFFFF", "#FF3D7F", "#22D3EE", "#B6F03C", "#FFB020", "#8B5CF6"];

export default function Tools() {
  return (
    <main className="tools">
      <section className="shell tool" aria-labelledby="t-check">
        <p className="kicker">Tool 1</p>
        <h1 id="t-check" className="section-title">
          Check your copy.
        </h1>
        <p className="lede">
          Paste a post, an ad or a caption. Every word we never use in public, every claim we can&rsquo;t
          make, and every bit of hype gets flagged with what to say instead.
        </p>
        <CopyChecker />
      </section>

      <section className="shell tool" aria-labelledby="t-money">
        <Reveal as="p" className="kicker">
          Tool 2
        </Reveal>
        <Reveal as="h2" className="section-title">
          <span id="t-money">Make a borderless line.</span>
        </Reveal>
        <Reveal as="p" className="lede">
          Pick two people from the cast and an amount. You get the amount as each side sees it, in their own
          currency, and a line you can use. This is Zend&rsquo;s magic; show it.
        </Reveal>
        <MoneyLine />
      </section>

      <section className="shell tool" aria-labelledby="t-colour">
        <Reveal as="p" className="kicker">
          Tool 3
        </Reveal>
        <Reveal as="h2" className="section-title">
          <span id="t-colour">Grab a colour.</span>
        </Reveal>
        <Reveal as="p" className="lede">
          Click any swatch to copy its hex. Full rules in <a href="/visual-identity/">Visual identity</a>.
        </Reveal>
        <div className="palette doc">
          <h3>Core</h3>
          <ul className="palette-row">
            {CORE.map(([name, hex, use]) => (
              <li key={hex}>
                <span className="palette-chip" style={{ background: hex }} />
                <strong>{name}</strong>
                <code>{hex}</code>
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <h3>Colour from people</h3>
          <ul className="palette-row palette-people">
            {Object.values(people).map((p) => (
              <li key={p.name}>
                <span className="avatar" style={{ background: p.tint }}>
                  {p.name.charAt(0)}
                </span>
                <strong>{p.name}</strong>
                <code>{p.tint}</code>
              </li>
            ))}
          </ul>
          <h3>ZendID and Ziro flash colours (sparingly)</h3>
          <ul className="palette-row">
            {FLASH.map((hex) => (
              <li key={hex}>
                <span className="palette-chip" style={{ background: hex }} />
                <code>{hex}</code>
              </li>
            ))}
          </ul>
        </div>
        <PaletteCopy />
      </section>
    </main>
  );
}

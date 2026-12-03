import { LitWords } from "@/components/LitWords";
import { Reveal } from "@/components/Reveal";
import { Travel } from "@/components/Travel";
import { chapters, readmeSection } from "@/lib/handbook";

const STATEMENT =
  "Money was always social. The birthday gift at midnight. The split after dinner. The “I got you” to a cousin three timezones away. Banks turned all of it into statement lines. Zend gives it back to the people in it.";

export default function Home() {
  const all = chapters();
  const breath = readmeSection("Zend in one breath");
  const rules = readmeSection("Five rules that matter most");
  const labels = readmeSection("Status labels");

  return (
    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div>
            <p className="kicker">Marketing handbook · team only</p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-line">Tell the world</span>
              <span className="hero-line hero-line-soft">
                <span className="hero-any">
                  what&rsquo;s next.
                  <svg className="swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 18 C 70 6, 190 2, 296 12" pathLength={1} />
                  </svg>
                </span>
              </span>
            </h1>
            <div className="hero-lede" dangerouslySetInnerHTML={{ __html: breath }} />
            <div className="hero-actions">
              <a href={`/${all[0].slug}/`} className="pill pill-ink">
                Start with the vision
              </a>
              <a href="/product-truth/" className="text-link">
                Check a claim
              </a>
            </div>
            <p className="hero-note">
              Press <kbd>/</kbd> anywhere to search the handbook.
            </p>
          </div>
          <div className="hero-visual">
            <Travel />
          </div>
        </div>
      </section>

      <section className="statement" aria-label="What we believe">
        <div className="shell">
          <LitWords text={STATEMENT} />
        </div>
      </section>

      <section className="rules" aria-labelledby="rules-title">
        <div className="shell rules-grid">
          <div className="rules-head">
            <Reveal as="p" className="kicker">
              Before you publish anything
            </Reveal>
            <Reveal as="h2" className="section-title">
              <span id="rules-title">Five rules that matter most.</span>
            </Reveal>
          </div>
          <Reveal className="rules-body doc" delay={80}>
            <div dangerouslySetInnerHTML={{ __html: rules }} />
          </Reveal>
        </div>
      </section>

      <section className="toc" aria-labelledby="toc-title">
        <div className="shell">
          <Reveal as="h2" className="section-title">
            <span id="toc-title">Read in this order.</span>
          </Reveal>
          <ol className="toc-list">
            {all.map((c, i) => (
              <Reveal key={c.slug} as="li" delay={(i % 4) * 60}>
                <a href={`/${c.slug}/`} className="toc-item">
                  <span className="toc-n">{c.number}</span>
                  <span className="toc-title">{c.title}</span>
                  <span className="toc-blurb">{c.blurb}</span>
                  <span className="toc-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="labels" aria-labelledby="labels-title">
        <div className="shell">
          <Reveal as="p" className="kicker">
            Every claim carries one
          </Reveal>
          <Reveal as="h2" className="section-title">
            <span id="labels-title">Four labels.</span>
          </Reveal>
          <Reveal className="doc labels-body" delay={80}>
            <div dangerouslySetInnerHTML={{ __html: labels }} />
          </Reveal>
        </div>
      </section>

      <section className="final" aria-labelledby="final-title">
        <div className="shell final-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="final-mark" src="/zend-mark.png" alt="" width={72} height={72} />
          <Reveal as="h2" className="final-title">
            <span id="final-title">Go make someone&rsquo;s day.</span>
          </Reveal>
          <Reveal as="p" className="final-lede" delay={80}>
            Then tell the world about it. Start with a tool, or the claims register.
          </Reveal>
          <Reveal className="final-actions" delay={140}>
            <a href="/tools/" className="pill pill-light">
              Open the tools
            </a>
            <a href="/product-truth/" className="pill pill-ghost">
              Product truth
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

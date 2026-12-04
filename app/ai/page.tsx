import type { Metadata } from "next";
import { AiSetup } from "@/components/AiSetup";
import { CopyFile } from "@/components/CopyFile";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Use with AI" };

const TRY = [
  "Write three posts for the “Borders are for maps” campaign, for families abroad.",
  "Review this caption before I post it: …",
  "Can we say Zend chats are private?",
  "Write the ZendID teaser for a poster, with Ziro as its first app. What can't we say?",
  "Turn the 100-word boilerplate into a 30-second video script.",
];

export default function UseWithAi() {
  return (
    <main className="tools ai">
      <section className="shell tool" aria-labelledby="ai-title">
        <p className="kicker">Use with AI</p>
        <h1 id="ai-title" className="section-title">
          Your AI, briefed like the team.
        </h1>
        <p className="lede">
          Give Claude, Gemini, ChatGPT or any assistant the whole handbook and its rules. It writes in
          Zend&rsquo;s voice, checks every claim against Product truth, and tells you what needs sign-off.
        </p>

        <div className="ai-files">
          <div>
            <p className="ai-step">1</p>
            <h2>The knowledge file</h2>
            <p>The rules and every chapter in one file. Upload it to a project, Gem or GPT.</p>
            <div className="ai-actions">
              <a className="pill pill-ink" href="/zend-handbook-for-ai.md" download>
                Download zend-handbook-for-ai.md
              </a>
            </div>
          </div>
          <div>
            <p className="ai-step">2</p>
            <h2>The instructions</h2>
            <p>What the assistant must always do. Paste them into the project, Gem or GPT&rsquo;s instructions.</p>
            <div className="ai-actions">
              <CopyFile href="/assistant-instructions.md" label="Copy the instructions" />
              <a className="text-link" href="/assistant-instructions.md" target="_blank" rel="noreferrer">
                Read them
              </a>
            </div>
          </div>
        </div>
        <p className="footnote ai-warning">
          This handbook is team only. Use company AI accounts where your chats and files aren&rsquo;t used to train
          models, or turn that setting off. Download the file again when the handbook changes.
        </p>
      </section>

      <section className="shell tool" aria-labelledby="ai-setup">
        <Reveal as="p" className="kicker">
          Set it up
        </Reveal>
        <Reveal as="h2" className="section-title">
          <span id="ai-setup">Pick your tool.</span>
        </Reveal>
        <Reveal as="p" className="lede">
          Web apps use the knowledge file. Desktop and coding tools connect to the handbook server in the Zend
          repo, which can search the handbook, read any chapter and check copy, and is always up to date.
        </Reveal>
        <AiSetup />
      </section>

      <section className="shell tool" aria-labelledby="ai-try">
        <Reveal as="p" className="kicker">
          Then ask
        </Reveal>
        <Reveal as="h2" className="section-title">
          <span id="ai-try">Things to try.</span>
        </Reveal>
        <ul className="ai-try">
          {TRY.map((t, i) => (
            <Reveal key={t} as="li" delay={i * 60}>
              {t}
            </Reveal>
          ))}
        </ul>
        <p className="footnote">
          An assistant can still get it wrong. Everything it writes goes through the approval flow in{" "}
          <a href="/campaigns-and-copy-bank/#approval-flow">Campaigns and copy bank</a>.
        </p>
      </section>

      <section className="shell tool" aria-labelledby="ai-links">
        <Reveal as="p" className="kicker">
          For tools that read the web
        </Reveal>
        <Reveal as="h2" className="section-title">
          <span id="ai-links">Plain-text versions.</span>
        </Reveal>
        <Reveal as="p" className="lede">
          Give an assistant that can read the web a link to <code>/llms.txt</code> and ask it to follow the handbook.
          Search engines and AI training crawlers are kept out. Every chapter page also has a Copy for AI button.
        </Reveal>
        <div className="doc">
          <div className="table">
            <table>
              <thead>
                <tr>
                  <th>File</th>
                  <th>What it is</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="File">
                    <a href="/llms.txt">/llms.txt</a>
                  </td>
                  <td data-label="What it is">An index of every chapter</td>
                </tr>
                <tr>
                  <td data-label="File">
                    <a href="/llms-full.txt">/llms-full.txt</a>
                  </td>
                  <td data-label="What it is">Every chapter in one file</td>
                </tr>
                <tr>
                  <td data-label="File">
                    <a href="/md/product-truth.md">/md/&lt;chapter&gt;.md</a>
                  </td>
                  <td data-label="What it is">One chapter as Markdown</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

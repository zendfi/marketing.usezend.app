"use client";

import { useState, type ReactNode } from "react";

const SERVER = "/path/to/zendfi/marketing-site/mcp/server.mjs";

function Code({ children }: { children: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="code">
      <pre>
        <code>{children}</code>
      </pre>
      <button
        type="button"
        className="copy code-copy"
        data-copied={done ? "" : undefined}
        onClick={() => {
          navigator.clipboard?.writeText(children).catch(() => {});
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        }}
      >
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

type Tab = { id: string; label: string; body: ReactNode };

const json = (o: unknown) => JSON.stringify(o, null, 2);
const stdio = { command: "node", args: [SERVER] };

/** Setup steps per tool. Web apps get the knowledge file; desktop and coding tools get the server. */
export function AiSetup() {
  const tabs: Tab[] = [
    {
      id: "claude-web",
      label: "Claude",
      body: (
        <ol className="steps">
          <li>
            On claude.ai, create a <strong>Project</strong>{" "}called &ldquo;Zend marketing&rdquo;.
          </li>
          <li>
            In the project&rsquo;s instructions, paste the <strong>assistant instructions</strong>{" "}(button above).
          </li>
          <li>
            Add <strong>zend-handbook-for-ai.md</strong>{" "}to the project&rsquo;s knowledge.
          </li>
          <li>Start every chat inside the project. Ask it to write or review copy; it checks claims as it goes.</li>
        </ol>
      ),
    },
    {
      id: "gemini-web",
      label: "Gemini",
      body: (
        <ol className="steps">
          <li>
            In Gemini, open <strong>Gems</strong>{" "}and make a new Gem called &ldquo;Zend marketing&rdquo;.
          </li>
          <li>
            Paste the <strong>assistant instructions</strong>{" "}into the Gem&rsquo;s instructions.
          </li>
          <li>
            Add <strong>zend-handbook-for-ai.md</strong>{" "}as a knowledge file, then save.
          </li>
          <li>Use the Gem for every Zend task. In NotebookLM, add the same file as a source.</li>
        </ol>
      ),
    },
    {
      id: "chatgpt",
      label: "ChatGPT",
      body: (
        <ol className="steps">
          <li>
            Create a <strong>Project</strong>{" "}(or a custom GPT) called &ldquo;Zend marketing&rdquo;.
          </li>
          <li>
            Paste the <strong>assistant instructions</strong>{" "}into its instructions.
          </li>
          <li>
            Upload <strong>zend-handbook-for-ai.md</strong>{" "}as a file.
          </li>
          <li>Work inside that project.</li>
        </ol>
      ),
    },
    {
      id: "claude-desktop",
      label: "Claude Desktop",
      body: (
        <>
          <p>
            Settings → Developer → Edit config, then add the handbook server to{" "}
            <code>claude_desktop_config.json</code> and restart Claude:
          </p>
          <Code>{json({ mcpServers: { "zend-handbook": stdio } })}</Code>
        </>
      ),
    },
    {
      id: "claude-code",
      label: "Claude Code",
      body: <Code>{`claude mcp add zend-handbook -- node ${SERVER}`}</Code>,
    },
    {
      id: "gemini-cli",
      label: "Gemini CLI",
      body: (
        <>
          <p>
            Add to <code>~/.gemini/settings.json</code>, then restart Gemini CLI and run <code>/mcp</code> to see the tools:
          </p>
          <Code>{json({ mcpServers: { "zend-handbook": stdio } })}</Code>
        </>
      ),
    },
    {
      id: "others",
      label: "Codex, Cursor, VS Code",
      body: (
        <>
          <p>Codex:</p>
          <Code>{`codex mcp add zend-handbook -- node ${SERVER}`}</Code>
          <p>
            Cursor, in <code>.cursor/mcp.json</code>:
          </p>
          <Code>{json({ mcpServers: { "zend-handbook": stdio } })}</Code>
          <p>
            VS Code, in <code>.vscode/mcp.json</code>:
          </p>
          <Code>{json({ servers: { "zend-handbook": { type: "stdio", ...stdio } } })}</Code>
        </>
      ),
    },
  ];
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div className="ai-tabs">
      <div className="ai-tablist" role="tablist" aria-label="AI tool">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={t.id === active}
            aria-controls="ai-panel"
            className="ai-tab"
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="ai-panel doc" role="tabpanel" id="ai-panel" aria-labelledby={`tab-${tab.id}`}>
        {tab.body}
        {["claude-desktop", "claude-code", "gemini-cli", "others"].includes(tab.id) && (
          <p className="footnote">
            Replace <code>{SERVER}</code> with where the Zend repo is on your computer. Needs Node 18 or later.
          </p>
        )}
      </div>
    </div>
  );
}

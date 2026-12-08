# Zend marketing handbook

The marketing team's handbook as a website, in usezend.app's look. **Team only**: it contains the
business plan, the identity vision and spokesperson answers, so keep its address within the team.

## Where the words live

Edit **`docs/marketing/*.md`** in the main repo. Never edit `marketing-site/content/` by hand.

`npm run dev` and `npm run build` first run `scripts/sync-content.mjs`, which copies
`../docs/marketing` into `content/`. **Commit `content/`.** Hosts that only see this folder, like
Vercel with `marketing-site` as the project, have no `../docs`, so they build from the committed
copy. So after editing the handbook: run `npm run sync` (or any build), commit `content/`, push.

- Chapter order and slugs come from the file names (`03-product-truth.md` → `/product-truth/`).
- Chapter descriptions come from the table in `docs/marketing/README.md`.
- The home page reuses `README.md`'s "Zend in one breath", "Five rules" and "Status labels".
- **LIVE**, **EARLY ACCESS**, **ROLLING OUT**, **COMING** and **VISION** in bold or in a table cell become coloured
  labels, and pages with them get a status filter.
- Quotes (`> …`) become paper notes with a Copy button; so do the copy bank's headlines and posts.
- Hex codes in backticks (`` `#FF4D1A` ``) become click-to-copy swatches.
- The copy checker's rules are in `lib/words.ts`. Change them with `06-voice-and-language.md`.

## Use with AI (Claude, Gemini, ChatGPT and others)

The `/ai/` page walks the team through it. In short:

- **Web apps (claude.ai, Gemini, ChatGPT):** download `/zend-handbook-for-ai.md` (instructions plus
  every chapter) and add it to a Claude Project, Gemini Gem or ChatGPT project, then paste
  `/assistant-instructions.md` into its instructions. Works even behind a login, because people
  upload the file themselves.
- **Desktop and coding tools (Claude Desktop, Claude Code, Gemini CLI, Codex, Cursor, VS Code):**
  connect the handbook server, `node marketing-site/mcp/server.mjs`. It speaks MCP over stdio,
  has no dependencies and reads the handbook straight from the repo, so it's always current.
  Tools: `search_handbook`, `read_chapter`, `list_chapters`, `check_copy` (the same rules as the
  copy checker). It also offers every chapter as a resource, and `write_copy` / `review_copy` prompts.
- **Plain text:** `/llms.txt`, `/llms-full.txt` and `/md/<chapter>.md`, plus a **Copy for AI**
  button on every chapter. Assistants that read the web can fetch these directly.

The assistant's rules are in `docs/marketing/assistant-instructions.md`; edit them there. The
word rules for the checker and the server are in `lib/word-rules.json`. The AI files are written
by `scripts/build-ai-files.mjs` before every build and aren't committed.

## Run it

```bash
cd marketing-site
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/
```

## What's on it

- **Home:** the one-breath summary, a note travelling the world, the five rules, the chapters.
- **Chapters:** side navigation, "On this page" that follows your reading, next and previous.
- **Search:** press `/` or Ctrl/⌘-K anywhere. The index is built from every section.
- **Tools:** a copy checker (banned words, claims we can't make, hype), a borderless line maker
  using the cast, and the palette with click-to-copy.

## Hosting

`npm run build` makes a plain static site in `out/`. Any static host works. On Vercel: framework
Next.js, build command `npm run build`, output directory `out`.

Today it's on a hard-to-guess Vercel address with no login. Links inside the AI files use the
project's production address automatically on Vercel (`VERCEL_PROJECT_PRODUCTION_URL`); set
`HANDBOOK_URL` to override. Off Vercel, they're relative.

**Who can read it**

- `public/robots.txt` lets assistants that fetch a page for a person (Claude, ChatGPT, Gemini,
  Perplexity) read everything, and blocks search engines and AI training crawlers by name.
- Every response carries `X-Robots-Tag: noindex, noarchive` (`vercel.json`) and pages carry a
  `noindex` tag, so nothing is indexed even if a crawler ignores robots.txt.
- None of this is access control. The address is the only protection: anyone with it can read
  the handbook. To add a login later, use Vercel's deployment protection or Cloudflare Access.
  An assistant then can't fetch the site on its own; people use the knowledge file or the
  handbook server instead (see "Use with AI").n later, use Vercel's deployment protection or Cloudflare Access.
  An assistant then can't fetch the site on its own; people use the knowledge file or the
  handbook server instead (see "Use with AI").

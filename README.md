# Zend marketing handbook (marketing.usezend.app)

The marketing team's handbook as a website, in usezend.app's look. **Team only**: it contains the
business plan, the identity vision and spokesperson answers, so it must sit behind a login.

## Where the words live

Edit **`docs/marketing/*.md`** in the main repo. Never edit `marketing-site/content/` by hand.

`npm run dev` and `npm run build` first run `scripts/sync-content.mjs`, which copies
`../docs/marketing` into `content/`. **Commit `content/`.** Hosts that only see this folder, like
Vercel with `marketing-site` as the project, have no `../docs`, so they build from the committed
copy. So after editing the handbook: run `npm run sync` (or any build), commit `content/`, push.

- Chapter order and slugs come from the file names (`03-product-truth.md` → `/product-truth/`).
- Chapter descriptions come from the table in `docs/marketing/README.md`.
- The home page reuses `README.md`'s "Zend in one breath", "Five rules" and "Status labels".
- **LIVE**, **ROLLING OUT**, **COMING** and **VISION** in bold or in a table cell become coloured
  labels, and pages with them get a status filter.
- Quotes (`> …`) become paper notes with a Copy button; so do the copy bank's headlines and posts.
- Hex codes in backticks (`` `#FF4D1A` ``) become click-to-copy swatches.
- The copy checker's rules are in `lib/words.ts`. Change them with `06-voice-and-language.md`.

## Use with AI (Claude, Gemini, ChatGPT and others)

The `/ai/` page walks the team through it. In short:

- **Web apps (claude.ai, Gemini, ChatGPT):** download `/zend-handbook-for-ai.md` (instructions plus
  every chapter) and add it to a Claude Project, Gemini Gem or ChatGPT project, then paste
  `/assistant-instructions.md` into its instructions. Works behind the login, because people
  upload the file themselves.
- **Desktop and coding tools (Claude Desktop, Claude Code, Gemini CLI, Codex, Cursor, VS Code):**
  connect the handbook server, `node marketing-site/mcp/server.mjs`. It speaks MCP over stdio,
  has no dependencies and reads the handbook straight from the repo, so it's always current.
  Tools: `search_handbook`, `read_chapter`, `list_chapters`, `check_copy` (the same rules as the
  copy checker). It also offers every chapter as a resource, and `write_copy` / `review_copy` prompts.
- **Plain text:** `/llms.txt`, `/llms-full.txt` and `/md/<chapter>.md`, plus a **Copy for AI**
  button on every chapter. These are behind the site's login too.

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

## Hosting at marketing.usezend.app

`npm run build` makes a plain static site in `out/`. Any static host works. On Vercel: framework
Next.js, build command `npm run build`, output directory `out`.

**Put it behind a login before it has a public address.** Two options:

1. **Cloudflare Pages + Cloudflare Access (recommended).** Pages builds `marketing-site`
   (build command `npm run build`, output `out`). Access puts a sign-in in front of the domain;
   allow `@usezend.app` Google accounts or a list of emails. Free for a small team.
2. **Vercel**, like the other sites, with Vercel's deployment protection turned on for the
   project. Check your plan covers protecting a custom domain.

Then add a `marketing` CNAME for `usezend.app` pointing at the host.

The site also tells search engines to stay away (`robots.txt` and a `noindex` tag). That's a
backstop, not access control.

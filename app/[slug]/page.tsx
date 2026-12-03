import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyFile } from "@/components/CopyFile";
import { DocEnhancer } from "@/components/DocEnhancer";
import { PageMenu } from "@/components/PageMenu";
import { chapter, chapters, render } from "@/lib/handbook";

export function generateStaticParams() {
  return chapters().map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = chapter((await params).slug);
  return { title: c ? `${c.number} · ${c.title}` : "Not found" };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = chapters();
  const i = all.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = all[i];
  const { html, headings, hasStatus } = render(c.file, { dropTitle: true });
  const prev = all[i - 1];
  const next = all[i + 1];

  return (
    <main className="shell chapter">
      <aside className="chapters" aria-label="Chapters">
        <a href="/" className="chapters-home">
          Handbook
        </a>
        <ol>
          {all.map((x) => (
            <li key={x.slug}>
              <a href={`/${x.slug}/`} aria-current={x.slug === slug ? "page" : undefined}>
                <span className="chapters-n">{x.number}</span>
                {x.title}
              </a>
            </li>
          ))}
        </ol>
        <a href="/tools/" className="chapters-tools">
          Tools →
        </a>
        <a href="/ai/" className="chapters-tools">
          Use with AI →
        </a>
      </aside>

      <article className="chapter-body">
        {/* Phones and small tablets: the chapter list as a compact menu above the page. */}
        <details className="chapters-compact">
          <summary>
            <span className="chapters-n">{c.number}</span>
            <span>{c.title}</span>
            <span className="chapters-compact-hint">All chapters</span>
          </summary>
          <ol>
            {all.map((x) => (
              <li key={x.slug}>
                <a href={`/${x.slug}/`} aria-current={x.slug === slug ? "page" : undefined}>
                  <span className="chapters-n">{x.number}</span>
                  {x.title}
                </a>
              </li>
            ))}
            <li>
              <a href="/tools/" className="chapters-tools">
                Tools →
              </a>
            </li>
          </ol>
        </details>
        <header className="chapter-head">
          <p className="kicker">Chapter {c.number}</p>
          <h1 className="chapter-title">{c.title}</h1>
          {c.blurb && <p className="lede">{c.blurb}</p>}
          <div className="chapter-ai">
            <CopyFile href={`/md/${c.slug}.md`} label="Copy for AI" className="pill pill-sm pill-soft" />
            <a href={`/md/${c.slug}.md`} className="text-link" target="_blank" rel="noreferrer">
              Markdown
            </a>
            <a href="/ai/" className="text-link">
              Use with AI →
            </a>
          </div>
        </header>
        <DocEnhancer hasStatus={hasStatus} />
        <div className="doc" dangerouslySetInnerHTML={{ __html: html }} />
        <nav className="pager" aria-label="Next and previous chapters">
          {prev ? (
            <a href={`/${prev.slug}/`} className="pager-prev">
              <span>← {prev.number}</span>
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`/${next.slug}/`} className="pager-next">
              <span>{next.number} →</span>
              {next.title}
            </a>
          )}
        </nav>
      </article>

      <PageMenu headings={headings} />
    </main>
  );
}

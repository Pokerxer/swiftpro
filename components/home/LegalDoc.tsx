export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

/**
 * Body of a legal page (privacy policy, terms): a contents list with anchor links and the numbered
 * sections set in .prose. On desktop the contents sit in a sticky column; on phones they fold into
 * a <details> above the text. Styles: .legal* in pages.css.
 */
export default function LegalDoc({
  updated,
  updatedIso,
  intro,
  sections,
}: {
  /** Human date, e.g. "2 December 2026". */
  updated: string;
  /** Same date as YYYY-MM-DD for <time dateTime>. */
  updatedIso: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  const list = (
    <ol>
      {sections.map((s) => (
        <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
      ))}
    </ol>
  );

  return (
    <section className="block flush" aria-label="Document">
      <div className="wrap legal-doc">
        <nav className="legal-toc" aria-label="Contents">
          <p className="hud">Contents</p>
          {list}
        </nav>

        <article className="prose legal-body">
          <p className="legal-updated">
            Last updated <time dateTime={updatedIso}>{updated}</time>
          </p>

          <details className="legal-toc-m">
            <summary>Contents · {sections.length} sections</summary>
            <nav aria-label="Contents">{list}</nav>
          </details>

          {intro}

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span className="legal-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}

import type { LegalDoc } from "@/content/legal";
import guide from "./guide.module.css";
import s from "./company.module.css";

const sectionId = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className={`${guide.page} ${s.legal}`}>
      <aside>
        <h1>{doc.title}</h1>
        <p>{doc.updatedLabel} <time>{doc.updated}</time></p>
        <nav aria-label="On this page">
          <ol>
            {doc.sections.map(({ heading }) => (
              <li key={heading}><a href={`#${sectionId(heading)}`}>{heading}</a></li>
            ))}
          </ol>
        </nav>
      </aside>
      <article>
        {doc.sections.map(({ heading, body }) => (
          <section key={heading} id={sectionId(heading)}>
            <h2>{heading}</h2>
            {body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </article>
    </div>
  );
}

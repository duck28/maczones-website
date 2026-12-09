import { RELEASES } from "../changelog";
import { useCopy, useLanguage } from "../i18n";

const COPY = {
  en: {
    index: "05",
    eyebrow: "Changelog",
    heading: "Release history.",
    headingMuted: "Built in the open.",
  },
  de: {
    index: "05",
    eyebrow: "Changelog",
    heading: "Versionshistorie.",
    headingMuted: "Offen entwickelt.",
  },
};

export function Changelog() {
  const c = useCopy(COPY);
  const { lang } = useLanguage();

  return (
    <section id="changelog" className="section">
      <div className="container">
        <header className="section-head">
          <div className="section-meta">
            <span className="index-num">{c.index}</span>
            <span className="eyebrow">{c.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {c.heading} <span className="muted">{c.headingMuted}</span>
          </h2>
        </header>

        <div className="changelog-list">
          {RELEASES.map((rel) => (
            <article key={rel.version} className="changelog-row">
              <div className="changelog-meta">
                <div className="changelog-ver mono">v{rel.version}</div>
                <div className="index-num">{rel.date}</div>
              </div>
              <div className="changelog-content">
                <h3 className="cell-title">{rel.summary[lang]}</h3>
                <ul className="dash-list">
                  {rel.items[lang].map((item) => (
                    <li key={item}>
                      <span className="dash-mark" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

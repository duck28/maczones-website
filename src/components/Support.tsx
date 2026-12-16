import { ArrowUpRight, Coffee } from "lucide-react";
import { SUPPORT_URL } from "../config";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    eyebrow: "Independent & Open Source",
    title: "Built by one developer, free forever.",
    body: "If Zonesmith saves you time arranging windows across your Mac and external displays, buying a coffee helps fund ongoing macOS development.",
    cta: "Buy me a coffee",
  },
  de: {
    eyebrow: "Unabhängig & Open Source",
    title: "Von einem Entwickler gebaut, dauerhaft kostenlos.",
    body: "Wenn dir Zonesmith im Alltag beim Anordnen von Fenstern auf dem Mac und externen Monitoren Zeit spart, unterstützt ein Kaffee die Weiterentwicklung.",
    cta: "Spendiere einen Kaffee",
  },
};

export function Support() {
  const c = useCopy(COPY);

  return (
    <section className="section support-section">
      <div className="container">
        <div className="support-box">
          <div>
            <div className="eyebrow">{c.eyebrow}</div>
            <h2 className="support-title">{c.title}</h2>
            <p className="cell-body">{c.body}</p>
          </div>
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary support-cta"
          >
            <Coffee size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>{c.cta}</span>
            <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

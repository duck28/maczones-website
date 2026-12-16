import { Coffee, Download } from "lucide-react";
import { DOWNLOAD_URL, SUPPORT_URL } from "../config";
import { useCopy } from "../i18n";
import { ZonesmithMark } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const COPY = {
  en: {
    features: "Features",
    shortcuts: "Shortcuts",
    privacy: "Architecture",
    install: "Install",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Support Zonesmith",
  },
  de: {
    features: "Funktionen",
    shortcuts: "Kurzbefehle",
    privacy: "Architektur",
    install: "Installation",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Zonesmith unterstützen",
  },
};

export function Nav() {
  const c = useCopy(COPY);

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <ZonesmithMark size={24} />
          <span>Zonesmith</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#features">{c.features}</a>
          <a href="#shortcuts">{c.shortcuts}</a>
          <a href="#privacy">{c.privacy}</a>
          <a href="#install">{c.install}</a>
          <a href="#changelog">{c.changelog}</a>
          <a href="#faq">{c.faq}</a>
        </nav>

        <div className="nav-actions">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label={c.support}
            title={c.support}
          >
            <Coffee size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a href={DOWNLOAD_URL} className="nav-cta">
            <Download size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{c.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

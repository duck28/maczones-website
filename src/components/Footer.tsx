import { APP_VERSION, RELEASES_LIST_URL, SOURCE_URL } from "../config";
import { useCopy } from "../i18n";
import { MacZonesMark } from "./Logo";

const COPY = {
  en: {
    license: `© ${new Date().getFullYear()} Roland Matuz · MIT License · v${APP_VERSION}`,
    disclaimer:
      "macOS and Apple Silicon are trademarks of Apple Inc. PowerToys FancyZones and Magnet are referenced for workflow compatibility. MacZones is an independent open-source project.",
    repo: "maczones-for-mac",
    releases: "Releases",
    llms: "llms.txt",
    apps: "rollando.dev",
    portfolio: "rollando.ch",
  },
  de: {
    license: `© ${new Date().getFullYear()} Roland Matuz · MIT-Lizenz · v${APP_VERSION}`,
    disclaimer:
      "macOS und Apple Silicon sind Marken von Apple Inc. PowerToys FancyZones und Magnet werden zur Einordnung der Kompatibilität genannt. MacZones ist ein unabhängiges Open-Source-Projekt.",
    repo: "maczones-for-mac",
    releases: "Releases",
    llms: "llms.txt",
    apps: "rollando.dev",
    portfolio: "rollando.ch",
  },
};

export function Footer() {
  const c = useCopy(COPY);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <MacZonesMark size={20} />
            <span className="mono">{c.license}</span>
          </div>
          <p className="footer-disclaimer">{c.disclaimer}</p>
        </div>

        <nav className="footer-links mono" aria-label="Footer">
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
            {c.repo}
          </a>
          <a href={RELEASES_LIST_URL} target="_blank" rel="noopener noreferrer">
            {c.releases}
          </a>
          <a href="/llms.txt">{c.llms}</a>
          <a href="https://rollando.dev" target="_blank" rel="noopener noreferrer">
            {c.apps}
          </a>
          <a href="https://rollando.ch" target="_blank" rel="noopener noreferrer">
            {c.portfolio}
          </a>
        </nav>
      </div>
    </footer>
  );
}

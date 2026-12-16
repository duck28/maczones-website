import { HeroField } from "./HeroField";
import { ArrowRight, Download, Github } from "lucide-react";
import {
  APP_RELEASE_SERIES,
  DOWNLOAD_URL,
  REQUIREMENTS,
  SOURCE_URL,
} from "../config";
import { useCopy } from "../i18n";
import { ZonesmithShowcase } from "./ZonesmithShowcase";
import { ZonesmithMark } from "./Logo";

const COPY = {
  en: {
    pill: `NEW · Zonesmith ${APP_RELEASE_SERIES} for macOS`,
    titleTop: "Window management,",
    titleBottom: "the Mac way.",
    sub: "Custom PowerToys FancyZones layouts and Magnet-style edge snapping unified in one native Swift app. Fast, quiet, and built strictly for macOS.",
    downloadBtn: "Download for Mac",
    githubBtn: "View on GitHub",
    installAnchor: "Install & Gatekeeper notes",
  },
  de: {
    pill: `NEU · Zonesmith ${APP_RELEASE_SERIES} für macOS`,
    titleTop: "Fensterverwaltung,",
    titleBottom: "gemacht für den Mac.",
    sub: "Benutzerdefinierte PowerToys-FancyZones-Layouts und Magnet-Rand-Snapping vereint in einer nativen Swift-App. Schnell, ruhig und kompromisslos für macOS gebaut.",
    downloadBtn: "Für Mac laden",
    githubBtn: "Auf GitHub ansehen",
    installAnchor: "Installation & Hinweise",
  },
};

export function Hero() {
  const c = useCopy(COPY);
  const req = useCopy(REQUIREMENTS);

  return (
    <section id="top" className="hero">
      <HeroField />
      <div className="container">
        <div className="hero-copy">
          <div className="hero-logo-wrap">
            <ZonesmithMark size={52} />
          </div>

          <a href="#changelog" className="release-pill">
            <span className="pill-dot" aria-hidden="true" />
            <span>{c.pill}</span>
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </a>

          <h1 className="hero-title">
            {c.titleTop}
            <span className="hero-title-muted">{c.titleBottom}</span>
          </h1>

          <p className="hero-sub">{c.sub}</p>

          <div className="hero-ctas">
            <a href={DOWNLOAD_URL} className="btn-primary">
              <Download size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.downloadBtn}</span>
            </a>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{c.githubBtn}</span>
            </a>
          </div>

          <p className="hero-fineprint">
            <span>{req}</span>
            <span aria-hidden="true"> · </span>
            <a href="#install" className="text-link">
              {c.installAnchor}
            </a>
          </p>
        </div>

        <div id="layouts" className="hero-window-wrap" data-nosnippet>
          <ZonesmithShowcase />
        </div>
      </div>
    </section>
  );
}

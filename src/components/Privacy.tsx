import { ShieldCheck } from "lucide-react";
import { useCopy } from "../i18n";
import { openCookieSettings } from "../lib/gtm";

const COPY = {
  en: {
    index: "03",
    eyebrow: "Architecture & Privacy",
    heading: "Built strictly for macOS.",
    headingMuted: "Zero telemetry, 100% local.",
    lead: "Zonesmith is written directly in Swift, SwiftUI, and AppKit — interacting with Apple's Accessibility API on-device with no background cloud services, accounts, or analytics.",
    trustNote: "MIT Open Source · Native Swift, SwiftUI & AppKit",
    points: [
      {
        label: "On-device Accessibility engine",
        detail: "Uses macOS Accessibility permissions solely to observe window drags and resize windows locally on your Mac.",
      },
      {
        label: "Zero telemetry or accounts",
        detail: "No usage tracking, no crash phones-home, and no license server pings.",
      },
      {
        label: "Per-display layout persistence",
        detail: "Independent custom layouts for built-in Retina and external ultrawide displays, stored locally and recalled automatically.",
      },
      {
        label: "Optional GitHub update checks",
        detail: "When enabled, checks public GitHub Releases on duck28/zonesmith-for-mac with zero tracking metadata.",
      },
    ],
  },
  de: {
    index: "03",
    eyebrow: "Architektur & Datenschutz",
    heading: "Kompromisslos für macOS.",
    headingMuted: "Ohne Telemetrie, rein lokal.",
    lead: "Zonesmith ist nativ in Swift, SwiftUI und AppKit entwickelt — und nutzt Apples Accessibility-API ausschliesslich lokal auf deinem Mac ohne Konten oder Analytics.",
    trustNote: "MIT Open Source · Natives Swift, SwiftUI & AppKit",
    points: [
      {
        label: "Lokale Accessibility-Engine",
        detail: "Nutzt die macOS-Bedienungshilfen ausschliesslich zum Erkennen von Fenster-Drags und Anpassen der Fenstergrösse auf dem Gerät.",
      },
      {
        label: "Null Telemetrie oder Konten",
        detail: "Kein Nutzungs-Tracking, keine Telemetrie und keine Lizenz-Server-Pings.",
      },
      {
        label: "Pro-Display-Persistenz",
        detail: "Unabhängige Layouts für MacBook-Display und externe Ultrawide-Monitore werden lokal gespeichert und automatisch wiederhergestellt.",
      },
      {
        label: "Optionale GitHub-Update-Prüfung",
        detail: "Prüft auf Wunsch öffentliche GitHub Releases unter duck28/zonesmith-for-mac — ohne Tracking-Daten.",
      },
    ],
  },
};

const WEBSITE_ANALYTICS_COPY = {
  en: {
    text: "Website analytics (optional): This website uses Google Analytics 4 via Google Tag Manager (GTM-W796X2WD) only if you opt in via the cookie banner. The desktop app itself never tracks you.",
    settings: "Cookie Settings",
    policy: "Full Privacy Policy",
  },
  de: {
    text: "Website-Analyse (optional): Diese Website nutzt Google Analytics 4 über Google Tag Manager (GTM-W796X2WD) nur nach Ihrer Einwilligung im Cookie-Banner. Die Desktop-App selbst erfasst keine Daten.",
    settings: "Cookie-Einstellungen",
    policy: "Datenschutzerklärung",
  },
};

export function Privacy() {
  const c = useCopy(COPY);
  const wa = useCopy(WEBSITE_ANALYTICS_COPY);

  return (
    <section id="privacy" className="section">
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

        <div className="editorial-split">
          <div className="editorial-lead-col">
            <p className="lead">{c.lead}</p>
            <div className="trust-note mono">
              <ShieldCheck size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.trustNote}</span>
            </div>
            <div className="website-analytics-note">
              <p style={{ margin: 0 }}>{wa.text}</p>
              <div className="website-analytics-actions mono">
                <button type="button" className="text-link footer-link-btn" onClick={openCookieSettings}>
                  {wa.settings}
                </button>
                <a href="https://rollando.ch/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-link">
                  {wa.policy}
                </a>
              </div>
            </div>
          </div>

          <ol className="numbered-list">
            {c.points.map((pt, idx) => (
              <li key={pt.label} className="numbered-row">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <div className="row-title">{pt.label}</div>
                  <p className="cell-body">{pt.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

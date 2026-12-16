import { useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { APP_VERSION, DOWNLOAD_URL, RELEASES_LIST_URL, RELEASE_URL, SOURCE_URL } from "../config";
import { useCopy } from "../i18n";

const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/Zonesmith.app";

const COPY = {
  en: {
    index: "04",
    eyebrow: "Install",
    heading: `Zonesmith ${APP_VERSION} for macOS.`,
    headingMuted: "Simple, native setup.",
    macTitle: "macOS Disk Image",
    macReq: "macOS 14.0 Sonoma or later · Universal (Apple Silicon & Intel) · Native Swift / SwiftUI / AppKit",
    macBtn: `Download Zonesmith-${APP_VERSION}-mac.dmg`,
    macNote:
      "Ad-hoc signed open-source release (no paid Apple Developer ID): confirm via System Settings → Privacy & Security → Open Anyway, or clear quarantine once in Terminal:",
    setupTitle: "Three-step setup",
    setupReq: "Built-in 4-step onboarding assistant · Build from source with Xcode Command Line Tools (./build.sh)",
    steps: [
      {
        num: "01",
        title: "Download the Disk Image",
        body: "Grab the universal Zonesmith DMG for Apple Silicon and Intel Macs (macOS 14 or later).",
      },
      {
        num: "02",
        title: "Drag to Applications",
        body: "Open the disk image, drag Zonesmith into your Applications folder, and launch it.",
      },
      {
        num: "03",
        title: "Guided Onboarding",
        body: "Follow the built-in 4-step assistant to grant Accessibility access, choose your layout style, and enable Launch at Login.",
      },
    ],
    releaseNotes: "GitHub Release",
    allReleases: "All Releases",
    source: "Source repository",
    copy: "Copy",
    copied: "Copied",
  },
  de: {
    index: "04",
    eyebrow: "Installation",
    heading: `Zonesmith ${APP_VERSION} für macOS.`,
    headingMuted: "Einfache, native Einrichtung.",
    macTitle: "macOS Disk-Image",
    macReq: "macOS 14.0 Sonoma oder neuer · Universal (Apple Silicon & Intel) · Natives Swift / SwiftUI / AppKit",
    macBtn: `Zonesmith-${APP_VERSION}-mac.dmg laden`,
    macNote:
      "Ad-hoc signiertes Open-Source-Release (ohne kostenpflichtige Apple Developer ID): über Systemeinstellungen → Datenschutz & Sicherheit → Dennoch öffnen bestätigen oder einmalig im Terminal ausführen:",
    setupTitle: "In drei Schritten startklar",
    setupReq: "Integrierter 4-Schritte-Assistent · Aus dem Quellcode baubar mit Xcode Command Line Tools (./build.sh)",
    steps: [
      {
        num: "01",
        title: "Disk-Image laden",
        body: "Lade die universelle Zonesmith-DMG für Apple Silicon und Intel Macs (ab macOS 14).",
      },
      {
        num: "02",
        title: "In Programme ziehen",
        body: "Öffne das Disk-Image, ziehe Zonesmith in den Programme-Ordner und starte die App.",
      },
      {
        num: "03",
        title: "Geführtes Onboarding",
        body: "Der integrierte 4-Schritte-Assistent hilft bei Bedienungshilfen, Layout-Stil und Autostart.",
      },
    ],
    releaseNotes: "GitHub Release",
    allReleases: "Alle Releases",
    source: "Quellcode-Repo",
    copy: "Kopieren",
    copied: "Kopiert",
  },
};

export function Install() {
  const c = useCopy(COPY);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <section id="install" className="section">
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

        <div className="hairline-grid cols-2">
          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">MACOS</span>
              <span className="index-num">v{APP_VERSION}</span>
            </div>
            <h3 className="install-title">{c.macTitle}</h3>
            <p className="cell-body">{c.macReq}</p>

            <a href={DOWNLOAD_URL} className="btn-primary install-btn">
              <Download size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.macBtn}</span>
            </a>

            <p className="install-note">{c.macNote}</p>

            <div className="cmd-box">
              <code className="mono">{QUARANTINE_CMD}</code>
              <button type="button" onClick={handleCopy} className="cmd-copy-btn">
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                    <span>{c.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>{c.copy}</span>
                  </>
                )}
              </button>
            </div>

            <div className="install-links mono">
              <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer">
                {c.releaseNotes} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={RELEASES_LIST_URL} target="_blank" rel="noopener noreferrer">
                {c.allReleases} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                {c.source} <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">SETUP</span>
              <span className="index-num">01–03</span>
            </div>
            <h3 className="install-title">{c.setupTitle}</h3>
            <p className="cell-body">{c.setupReq}</p>

            <ol className="numbered-list install-steps">
              {c.steps.map((step) => (
                <li key={step.num} className="numbered-row">
                  <span className="index-num">{step.num}</span>
                  <div>
                    <div className="row-title">{step.title}</div>
                    <p className="cell-body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}

import { ChevronDown } from "lucide-react";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "06",
    eyebrow: "FAQ",
    heading: "Common questions.",
    headingMuted: "Straight answers.",
    items: [
      {
        q: "Is Zonesmith really free and open source?",
        a: "Yes. Every feature — edge and corner snapping, FancyZones custom overlays, the visual layout editor, per-display memory, and global shortcuts — is free under the MIT license with zero paid tiers or subscriptions.",
      },
      {
        q: "Why does macOS Gatekeeper show a prompt on first launch?",
        a: "Release builds are ad-hoc signed without a paid Apple Developer ID or notarization. Open System Settings → Privacy & Security → Open Anyway once, or run xattr -dr com.apple.quarantine /Applications/Zonesmith.app in Terminal.",
      },
      {
        q: "Why does Zonesmith need Accessibility permission?",
        a: "macOS requires Accessibility access so Zonesmith can observe window drags and resize or reposition other apps' windows. Everything runs strictly on-device with zero telemetry.",
      },
      {
        q: "Can I keep my existing Magnet keyboard shortcuts?",
        a: "Yes. Standard Magnet shortcuts (⌃⌥←/→/↑/↓, ⌃⌥U/I/J/K, ⌃⌥D/F/G, ⌃⌥E/T, ⌃⌥C, ⌃⌥⏎, ⌃⌥⌫) work out of the box alongside FancyZones shortcuts (⌃⌥1–9, ⌃⌥[/], ⌃⌥⌘←/→, ⌃⌥⇧E).",
      },
      {
        q: "Does it support multiple displays and ultrawide monitors?",
        a: "Yes. Zonesmith assigns and remembers independent layouts for your MacBook screen and each external monitor automatically, and lets you move windows across displays with ⌃⌥⌘←/→.",
      },
      {
        q: "Can I hide the menu bar icon?",
        a: "Yes. You can hide the menu bar icon in Settings and reopen the Layout Editor and Settings anytime with ⌃⌥⇧E or by launching Zonesmith from Spotlight.",
      },
    ],
  },
  de: {
    index: "06",
    eyebrow: "FAQ",
    heading: "Häufige Fragen.",
    headingMuted: "Klare Antworten.",
    items: [
      {
        q: "Ist Zonesmith wirklich komplett kostenlos und Open Source?",
        a: "Ja. Jede Funktion — Rand- & Ecken-Snapping, eigene FancyZones-Overlays, der visuelle Layout-Editor, Pro-Display-Speicher und globale Shortcuts — steht unter der MIT-Lizenz ohne Abo oder Paywall bereit.",
      },
      {
        q: "Warum zeigt macOS beim ersten Start einen Gatekeeper-Hinweis?",
        a: "Die Releases sind ad-hoc signiert (ohne kostenpflichtige Apple Developer ID). Einmalig in Systemeinstellungen → Datenschutz & Sicherheit auf „Dennoch öffnen“ klicken oder im Terminal xattr -dr com.apple.quarantine /Applications/Zonesmith.app ausführen.",
      },
      {
        q: "Warum benötigt Zonesmith die Berechtigung für Bedienungshilfen?",
        a: "macOS verlangt diese Freigabe, damit Zonesmith Fenster-Drags erkennen und Fenster anderer Apps verschieben bzw. skalieren kann. Alles läuft rein lokal auf deinem Mac.",
      },
      {
        q: "Funktionieren meine gewohnten Magnet-Kurzbefehle weiter?",
        a: "Ja. Standard-Magnet-Shortcuts (⌃⌥←/→/↑/↓, ⌃⌥U/I/J/K, ⌃⌥D/F/G, ⌃⌥E/T, ⌃⌥C, ⌃⌥⏎, ⌃⌥⌫) funktionieren direkt zusammen mit den FancyZones-Shortcuts (⌃⌥1–9, ⌃⌥[/], ⌃⌥⌘←/→, ⌃⌥⇧E).",
      },
      {
        q: "Werden mehrere Monitore und Ultrawide-Displays unterstützt?",
        a: "Ja. Zonesmith speichert für das MacBook-Display und jeden externen Monitor ein eigenes Layout und verschiebt Fenster per ⌃⌥⌘←/→ zwischen Bildschirmen.",
      },
      {
        q: "Kann ich das Menüleisten-Symbol ausblenden?",
        a: "Ja. Das Icon lässt sich in den Einstellungen ausblenden; Einstellungen und Layout-Editor öffnest du jederzeit per ⌃⌥⇧E oder über Spotlight.",
      },
    ],
  },
};

export function Faq() {
  const c = useCopy(COPY);

  return (
    <section id="faq" className="section">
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

        <div className="faq-list">
          {c.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-summary">
                <span>{item.q}</span>
                <ChevronDown size={16} strokeWidth={1.6} className="faq-chevron" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

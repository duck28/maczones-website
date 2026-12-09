import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "02",
    eyebrow: "Shortcuts",
    heading: "Familiar shortcuts",
    headingMuted: "from day one.",
    lead: "Magnet muscle memory works out of the box — plus dedicated shortcuts for FancyZones cycling, direct zone 1–9 snapping, and multi-display movement.",
    standardTitle: "Standard Snapping (Magnet-style)",
    zonesTitle: "Custom Zones & Displays",
    standard: [
      { label: "Left / Right / Top / Bottom Half", keys: ["⌃", "⌥", "← → ↑ ↓"] },
      { label: "Quarters (Top-Left, Top-Right, Bottom-Left, Bottom-Right)", keys: ["⌃", "⌥", "U I J K"] },
      { label: "Thirds (Left, Center, Right)", keys: ["⌃", "⌥", "D F G"] },
      { label: "First / Last Two Thirds", keys: ["⌃", "⌥", "E / T"] },
      { label: "Center Window", keys: ["⌃", "⌥", "C"] },
      { label: "Maximize Window", keys: ["⌃", "⌥", "⏎"] },
      { label: "Restore Pre-Snap Frame (Undo)", keys: ["⌃", "⌥", "⌫"] },
    ],
    zones: [
      { label: "Snap directly to Zone 1 – 9", keys: ["⌃", "⌥", "1 … 9"] },
      { label: "Cycle Previous / Next Zone", keys: ["⌃", "⌥", "[ / ]"] },
      { label: "Move Window to Previous / Next Display", keys: ["⌃", "⌥", "⌘", "← / →"] },
      { label: "Drag to Custom Zones Overlay", keys: ["Hold ⇧ + Drag"] },
      { label: "Span Multiple Adjacent Zones", keys: ["Hold ⇧ + ⌥ + Drag"] },
      { label: "Open Layout Editor & Settings", keys: ["⌃", "⌥", "⇧", "E"] },
    ],
  },
  de: {
    index: "02",
    eyebrow: "Kurzbefehle",
    heading: "Vertraute Kurzbefehle",
    headingMuted: "ab Sekunde eins.",
    lead: "Gewohnte Magnet-Shortcuts funktionieren sofort – ergänzt durch eigene Tastenkürzel für Zonen 1–9, Zonen-Wechsel und Monitor-Wechsel.",
    standardTitle: "Standard-Snapping (Magnet-Stil)",
    zonesTitle: "Eigene Zonen & Displays",
    standard: [
      { label: "Linke / Rechte / Obere / Untere Hälfte", keys: ["⌃", "⌥", "← → ↑ ↓"] },
      { label: "Viertel (Oben-Links, Oben-Rechts, Unten-Links, Unten-Rechts)", keys: ["⌃", "⌥", "U I J K"] },
      { label: "Drittel (Links, Mitte, Rechts)", keys: ["⌃", "⌥", "D F G"] },
      { label: "Erste / Letzte zwei Drittel", keys: ["⌃", "⌥", "E / T"] },
      { label: "Fenster zentrieren", keys: ["⌃", "⌥", "C"] },
      { label: "Fenster maximieren", keys: ["⌃", "⌥", "⏎"] },
      { label: "Vorherige Grösse wiederherstellen", keys: ["⌃", "⌥", "⌫"] },
    ],
    zones: [
      { label: "Direkt in Zone 1 – 9 einrasten", keys: ["⌃", "⌥", "1 … 9"] },
      { label: "Vorherige / Nächste Zone", keys: ["⌃", "⌥", "[ / ]"] },
      { label: "Fenster auf vorheriges / nächstes Display", keys: ["⌃", "⌥", "⌘", "← / →"] },
      { label: "Zonen-Overlay beim Ziehen", keys: ["⇧ halten + Ziehen"] },
      { label: "Über mehrere Zonen spannen", keys: ["⇧ + ⌥ halten + Ziehen"] },
      { label: "Layout-Editor & Einstellungen öffnen", keys: ["⌃", "⌥", "⇧", "E"] },
    ],
  },
};

export function Shortcuts() {
  const c = useCopy(COPY);

  return (
    <section id="shortcuts" className="section">
      <div className="container">
        <header className="section-head">
          <div className="section-meta">
            <span className="index-num">{c.index}</span>
            <span className="eyebrow">{c.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {c.heading} <span className="muted">{c.headingMuted}</span>
          </h2>
          <p className="section-sub">{c.lead}</p>
        </header>

        <div className="hairline-grid cols-2">
          <div className="grouped-card">
            <div className="grouped-card-head">
              <span className="index-num">01</span>
              <span className="eyebrow">{c.standardTitle}</span>
            </div>
            <ul className="grouped-list">
              {c.standard.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="keycaps">
                    {row.keys.map((k) => (
                      <kbd key={k} className="kbd">
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grouped-card">
            <div className="grouped-card-head">
              <span className="index-num">02</span>
              <span className="eyebrow">{c.zonesTitle}</span>
            </div>
            <ul className="grouped-list">
              {c.zones.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="keycaps">
                    {row.keys.map((k) => (
                      <kbd key={k} className="kbd">
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

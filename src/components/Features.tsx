import {
  Grid2x2,
  Layers,
  Monitor,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    index: "01",
    eyebrow: "Features",
    heading: "Everything you need.",
    headingMuted: "Nothing in your way.",
    items: [
      {
        Icon: Grid2x2,
        title: "Edge & Corner Snapping",
        body: "Drag any window to the left or right edge for halves, the top edge to maximize, the four corners for quarters, or the bottom edge for thirds — no modifier key required.",
      },
      {
        Icon: Layers,
        title: "FancyZones Custom Overlays",
        body: "Hold Shift (⇧) while dragging to reveal your display's custom snap grid. Hold Shift + Option (⇧⌥) to span a window smoothly across multiple adjacent zones.",
      },
      {
        Icon: SlidersHorizontal,
        title: "Visual Layout Editor",
        body: "Start from 7 built-in presets or duplicate any layout to drag, resize with 5% grid snapping, and split zones horizontally or vertically in one click.",
      },
      {
        Icon: Monitor,
        title: "Per-Display Memory",
        body: "Assign independent layouts to your MacBook display and external ultrawide monitors. Zonesmith remembers each screen automatically.",
      },
      {
        Icon: Sparkles,
        title: "Native Vibrancy & Controls",
        body: "Choose System Glass, Minimal Outline, or Vivid Tinted overlays with custom corner radius, gaps, Launch at Login, and an option to hide the menu bar icon.",
      },
      {
        Icon: RefreshCw,
        title: "Automatic Updates & Privacy",
        body: "Checks GitHub Releases automatically when enabled, runs with zero analytics or accounts, and uses Apple's Accessibility API strictly on-device.",
      },
    ],
  },
  de: {
    index: "01",
    eyebrow: "Funktionen",
    heading: "Alles was du brauchst.",
    headingMuted: "Nichts was ablenkt.",
    items: [
      {
        Icon: Grid2x2,
        title: "Rand- & Ecken-Snapping",
        body: "Ziehe ein Fenster an den linken oder rechten Rand für Hälften, nach oben zum Maximieren, in die Ecken für Viertel oder nach unten für Drittel – ganz ohne Zusatztaste.",
      },
      {
        Icon: Layers,
        title: "FancyZones-Overlays",
        body: "Halte beim Ziehen Shift (⇧) gedrückt, um dein eigenes Zonen-Raster einzublenden. Mit Shift + Option (⇧⌥) spannst du Fenster über mehrere Zonen.",
      },
      {
        Icon: SlidersHorizontal,
        title: "Visueller Layout-Editor",
        body: "Starte mit 7 Vorlagen oder dupliziere ein Layout, um Zonen per Drag & Drop zu verschieben, am 5 %-Raster auszurichten und mit einem Klick zu teilen.",
      },
      {
        Icon: Monitor,
        title: "Pro-Display-Speicher",
        body: "Weise deinem MacBook-Display und externen Ultrawide-Monitoren unabhängige Layouts zu. Zonesmith merkt sich jedes Display automatisch.",
      },
      {
        Icon: Sparkles,
        title: "Native Optik & Steuerung",
        body: "Wähle zwischen System Glass, Minimal Outline oder Vivid Tinted mit anpassbarem Eckenradius, Abständen, Autostart und ausblendbarem Menüleisten-Icon.",
      },
      {
        Icon: RefreshCw,
        title: "Automatische Updates & Datenschutz",
        body: "Prüft auf Wunsch automatisch GitHub Releases, kommt ohne Konto oder Tracking aus und nutzt Apples Accessibility-API rein lokal.",
      },
    ],
  },
};

export function Features() {
  const c = useCopy(COPY);

  return (
    <section id="features" className="section">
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

        <div className="hairline-grid cols-3">
          {c.items.map(({ Icon, title, body }, idx) => (
            <article key={title} className="hairline-cell">
              <div className="cell-top">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <Icon size={16} strokeWidth={1.6} className="cell-icon" aria-hidden="true" />
              </div>
              <h3 className="cell-title">{title}</h3>
              <p className="cell-body">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

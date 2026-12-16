import type { Lang } from "./i18n";

export interface ChangelogRelease {
  version: string;
  date: string;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: ChangelogRelease[] = [
  {
    version: "1.3.0",
    date: "2026-12-16",
    summary: {
      en: "MacZones is now Zonesmith",
      de: "Aus MacZones wird Zonesmith",
    },
    items: {
      en: [
        "New name: MacZones is now called Zonesmith, because the old name was already used by another developer's earlier project. The website moved to zonesmith.rollando.dev.",
        "Your layouts, display assignments and settings carry over automatically the first time you open Zonesmith.",
        "MacZones 1.2.0 with update checks turned on is notified of this release automatically.",
      ],
      de: [
        "Neuer Name: MacZones heisst jetzt Zonesmith, weil der alte Name bereits von einem früheren Projekt eines anderen Entwicklers verwendet wird. Die Website ist nach zonesmith.rollando.dev umgezogen.",
        "Deine Layouts, Display-Zuordnungen und Einstellungen werden beim ersten Start von Zonesmith automatisch übernommen.",
        "MacZones 1.2.0 mit aktivierter Update-Prüfung wird automatisch über diese Version informiert.",
      ],
    },
  },
  {
    version: "1.2.0",
    date: "2026-12-12",
    summary: {
      en: "Overlay Styles on Screen & App-Wide Theming",
      de: "Overlay-Stile auf dem Bildschirm & durchgängiges Theming",
    },
    items: {
      en: [
        "The live drag-to-snap overlay now uses your chosen style (System Glass, Minimal Outline or Vivid Tinted), highlight accent, corner radius, zone labels and animation setting.",
        "The chosen style also themes the Layout Editor, onboarding and menu bar windows, and buttons and selections use your highlight accent.",
        "Instant preview: changing the style or accent briefly shows the real overlay on screen, plus a Preview on Screen button in Settings.",
        "Edge-snap previews and multi-zone span outlines now match the selected style and accent.",
      ],
      de: [
        "Das Live-Overlay beim Ziehen verwendet jetzt den gewählten Stil (System Glass, Minimal Outline oder Vivid Tinted), Akzentfarbe, Eckenradius, Zonen-Beschriftungen und Animationseinstellung.",
        "Der gewählte Stil gestaltet auch Layout-Editor, Onboarding und Menüleisten-Fenster; Schaltflächen und Auswahlen nutzen deine Akzentfarbe.",
        "Sofort-Vorschau: Beim Ändern von Stil oder Akzent erscheint kurz das echte Overlay auf dem Bildschirm, dazu eine Schaltfläche «Auf Bildschirm anzeigen» in den Einstellungen.",
        "Rand-Snapping-Vorschauen und Umrisse beim Spannen über mehrere Zonen passen jetzt zu Stil und Akzent.",
      ],
    },
  },
  {
    version: "1.1.0",
    date: "2026-12-08",
    summary: {
      en: "Onboarding Assistant, Automatic Updates & macOS HIG Overlay Styles",
      de: "Onboarding-Assistent, Automatische Updates & macOS-HIG-Overlay-Stile",
    },
    items: {
      en: [
        "First-Launch Onboarding Assistant: 4-step native macOS assistant guiding Accessibility setup with live status detection, starter layout & overlay style selection, Launch at Login, and auto-updates.",
        "Automatic Update Checker: periodically checks GitHub Releases (duck28/zonesmith-for-mac) when enabled, with one-click download and release notes banners in Settings and the menu bar.",
        "Three native overlay styles: System Glass (NSVisualEffectView vibrancy), Minimal Outline, and Vivid Tinted, with a live preview card in Settings.",
        "Custom highlight accent colors, corner radius (6–24 pt), separate zone number/label toggles, Reduce Motion–aware animations, and grouped macOS Form settings.",
      ],
      de: [
        "Onboarding-Assistent beim ersten Start: 4-Schritte-Assistent für Bedienungshilfen-Erkennung, Layout- & Overlay-Auswahl, Autostart und automatische Updates.",
        "Automatische Update-Prüfung: prüft auf Wunsch regelmässig GitHub Releases (duck28/zonesmith-for-mac) mit direktem Download und Release-Notes-Banner.",
        "Drei native Overlay-Stile: System Glass (NSVisualEffectView-Vibrancy), Minimal Outline und Vivid Tinted inklusive Live-Vorschau in den Einstellungen.",
        "Eigene Akzentfarben, Eckenradius (6–24 pt), separate Zonen-Nummern/Labels, Unterstützung für „Bewegung reduzieren“ sowie gruppierte macOS-Einstellungen.",
      ],
    },
  },
  {
    version: "1.0.0",
    date: "2026-12-08",
    summary: {
      en: "Initial Release: FancyZones Overlays, Edge Snapping & Global Shortcuts",
      de: "Erstveröffentlichung: FancyZones-Overlays, Rand-Snapping & Kurzbefehle",
    },
    items: {
      en: [
        "Edge & corner drag snapping: drag windows to screen edges for halves, thirds, or maximize, and corners for quarters — no modifier key required.",
        "FancyZones custom overlays: hold ⇧ while dragging to reveal per-display snap zones, or ⇧⌥ to span multiple adjacent zones.",
        "Visual Layout Editor with 7 built-in presets (Priority Grid, Columns 2 & 3, Main + Stack, Grid 2×2, Rows 2, Triple Stack), 5% grid snapping, and horizontal/vertical splitting.",
        "Full Magnet-compatible global shortcuts (⌃⌥←/→/↑/↓, ⌃⌥U/I/J/K, ⌃⌥D/F/G, ⌃⌥E/T, ⌃⌥C, ⌃⌥⏎, ⌃⌥⌫) plus direct FancyZones (⌃⌥1–9, ⌃⌥[/], ⌃⌥⌘←/→, ⌃⌥⇧E).",
        "Universal binary (Apple Silicon & Intel) with Launch at Login (SMAppService) and optional hidden menu bar icon.",
      ],
      de: [
        "Rand- & Ecken-Snapping: Fenster an Bildschirmränder für Hälften, Drittel oder Maximieren sowie in Ecken für Viertel ziehen — ohne Zusatztaste.",
        "FancyZones-Overlays: ⇧ beim Ziehen gedrückt halten für eigene Zonen pro Display, oder ⇧⌥ zum Spannen über mehrere angrenzende Zonen.",
        "Visueller Layout-Editor mit 7 Vorlagen (Priority Grid, Columns 2 & 3, Main + Stack, Grid 2×2, Rows 2, Triple Stack), 5 %-Raster und horizontaler/vertikaler Teilung.",
        "Magnet-kompatible globale Kurzbefehle (⌃⌥←/→/↑/↓, ⌃⌥U/I/J/K, ⌃⌥D/F/G, ⌃⌥E/T, ⌃⌥C, ⌃⌥⏎, ⌃⌥⌫) sowie direkte Zonen-Shortcuts (⌃⌥1–9, ⌃⌥[/], ⌃⌥⌘←/→, ⌃⌥⇧E).",
        "Universal Binary (Apple Silicon & Intel) mit Autostart (SMAppService) und optional ausblendbarem Menüleisten-Symbol.",
      ],
    },
  },
];

import type { Lang } from "./i18n";

export interface ChangelogRelease {
  version: string;
  date: string;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: ChangelogRelease[] = [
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

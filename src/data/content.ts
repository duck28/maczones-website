export type Lang = "en" | "de";

export const REPO_URL = "https://github.com/duck28/maczones-for-mac";
export const RELEASE_URL = "https://github.com/duck28/maczones-for-mac/releases/latest";
export const DMG_URL =
  "https://github.com/duck28/maczones-for-mac/releases/download/v1.1.0/MacZones-1.1.0-mac.dmg";

export const COPY = {
  en: {
    nav: {
      features: "Features",
      layouts: "Layouts",
      shortcuts: "Shortcuts",
      install: "Install",
      download: "Download",
    },
    hero: {
      eyebrow: "macOS 14+ · Universal (Apple Silicon & Intel) · Free & Open Source",
      title: "Window management,\nthe Mac way.",
      subtitle:
        "Custom PowerToys FancyZones layouts and Magnet-style edge snapping unified in one native Swift app. Fast, quiet, and built strictly for macOS.",
      downloadBtn: "Download for Mac",
      githubBtn: "View on GitHub",
      note: "MIT Licensed · Zero telemetry · 100% local",
    },
    stage: {
      styleLabel: "Overlay Style",
      accentLabel: "Accent",
      edgeSnapLabel: "Edge Snap",
      leftHalf: "Left Half",
      rightHalf: "Right Half",
      maximize: "Maximize",
      hint: "Click any zone or preset above to preview snapping",
      holdBadge: "⇧ Custom Zones",
      edgeBadge: "Edge Snap Preview",
    },
    features: {
      eyebrow: "Designed for macOS",
      title: "Everything you need.\nNothing in your way.",
      subtitle:
        "Built with SwiftUI, AppKit, and native macOS vibrancy materials so every overlay and panel feels right at home on your desktop.",
      items: [
        {
          id: "edges",
          title: "Edge & Corner Snapping",
          body: "Drag any window to the left or right edge for halves, the top edge to maximize, the four corners for quarters, or the bottom edge for thirds—no modifier key required.",
        },
        {
          id: "zones",
          title: "FancyZones Custom Overlays",
          body: "Hold Shift (⇧) while dragging to reveal your display's custom snap grid. Hold Shift + Option (⇧⌥) to span a window smoothly across multiple adjacent zones.",
        },
        {
          id: "editor",
          title: "Visual Layout Editor",
          body: "Start from 7 built-in presets or duplicate any layout to drag, resize with 5% grid snapping, and split zones horizontally or vertically in one click.",
        },
        {
          id: "displays",
          title: "Per-Display Memory",
          body: "Assign independent layouts to your MacBook display and external ultrawide monitors. MacZones remembers each screen automatically.",
        },
        {
          id: "native",
          title: "Native Vibrancy & Controls",
          body: "Choose System Glass, Minimal Outline, or Vivid Tinted overlays with custom corner radius, gaps, Launch at Login, and an option to hide the menu bar icon.",
        },
        {
          id: "updates",
          title: "Automatic Updates & Privacy",
          body: "Checks GitHub Releases automatically when enabled, runs with zero analytics or accounts, and uses Apple's Accessibility API strictly on-device.",
        },
      ],
    },
    shortcuts: {
      eyebrow: "Keyboard-First Control",
      title: "Familiar shortcuts from day one.",
      subtitle:
        "Magnet muscle memory works out of the box—plus dedicated shortcuts for FancyZones cycling, direct zone 1–9 snapping, and multi-display movement.",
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
    install: {
      eyebrow: "Get Started in Seconds",
      title: "Simple, native installation.",
      steps: [
        {
          num: "1",
          title: "Download the Disk Image",
          body: "Grab the universal MacZones DMG for Apple Silicon and Intel Macs (macOS 14 or later).",
        },
        {
          num: "2",
          title: "Drag to Applications",
          body: "Open the disk image, drag MacZones into your Applications folder, and launch it.",
        },
        {
          num: "3",
          title: "Guided Onboarding",
          body: "Follow the built-in 4-step assistant to grant Accessibility access, choose your layout style, and enable Launch at Login.",
        },
      ],
      gatekeeperTitle: "First launch note (ad-hoc signed release)",
      gatekeeperBody:
        "Because MacZones is free and open source without a paid Apple Developer ID, macOS may ask you to confirm on first launch via System Settings → Privacy & Security → Open Anyway, or with one Terminal command:",
      copied: "Copied",
      copy: "Copy",
    },
    footer: {
      madeBy: "Built by Roland Matuz in St. Gallen, Switzerland.",
      portfolio: "rollando.dev",
      github: "GitHub",
      releases: "Releases",
      license: "MIT License",
    },
  },
  de: {
    nav: {
      features: "Funktionen",
      layouts: "Layouts",
      shortcuts: "Kurzbefehle",
      install: "Installation",
      download: "Download",
    },
    hero: {
      eyebrow: "macOS 14+ · Universal (Apple Silicon & Intel) · Kostenlos & Open Source",
      title: "Fensterverwaltung,\ngemacht für den Mac.",
      subtitle:
        "Benutzerdefinierte PowerToys-FancyZones-Layouts und Magnet-Rand-Snapping vereint in einer nativen Swift-App. Schnell, ruhig und kompromisslos für macOS gebaut.",
      downloadBtn: "Für Mac laden",
      githubBtn: "Auf GitHub ansehen",
      note: "MIT-Lizenz · Keine Telemetrie · 100 % lokal",
    },
    stage: {
      styleLabel: "Overlay-Stil",
      accentLabel: "Akzent",
      edgeSnapLabel: "Rand-Snap",
      leftHalf: "Linke Hälfte",
      rightHalf: "Rechte Hälfte",
      maximize: "Maximieren",
      hint: "Klicke oben auf eine Zone oder ein Preset, um das Snapping live zu testen",
      holdBadge: "⇧ Eigene Zonen",
      edgeBadge: "Rand-Snap-Vorschau",
    },
    features: {
      eyebrow: "Entwickelt für macOS",
      title: "Alles was du brauchst.\nNichts was ablenkt.",
      subtitle:
        "Mit SwiftUI, AppKit und nativen macOS-Vibrancy-Materialien gestaltet, damit sich jedes Overlay wie ein Teil von macOS anfühlt.",
      items: [
        {
          id: "edges",
          title: "Rand- & Ecken-Snapping",
          body: "Ziehe ein Fenster an den linken oder rechten Rand für Hälften, nach oben zum Maximieren, in die Ecken für Viertel oder nach unten für Drittel – ganz ohne Zusatztaste.",
        },
        {
          id: "zones",
          title: "FancyZones-Overlays",
          body: "Halte beim Ziehen Shift (⇧) gedrückt, um dein eigenes Zonen-Raster einzublenden. Mit Shift + Option (⇧⌥) spannst du Fenster über mehrere Zonen.",
        },
        {
          id: "editor",
          title: "Visueller Layout-Editor",
          body: "Starte mit 7 Vorlagen oder dupliziere ein Layout, um Zonen per Drag & Drop zu verschieben, am 5 %-Raster auszurichten und mit einem Klick zu teilen.",
        },
        {
          id: "displays",
          title: "Pro-Display-Speicher",
          body: "Weise deinem MacBook-Display und externen Ultrawide-Monitoren unabhängige Layouts zu. MacZones merkt sich jedes Display automatisch.",
        },
        {
          id: "native",
          title: "Native Optik & Steuerung",
          body: "Wähle zwischen System Glass, Minimal Outline oder Vivid Tinted mit anpassbarem Eckenradius, Abständen, Autostart und ausblendbarem Menüleisten-Icon.",
        },
        {
          id: "updates",
          title: "Automatische Updates & Datenschutz",
          body: "Prüft auf Wunsch automatisch GitHub Releases, kommt ohne Konto oder Tracking aus und nutzt Apples Accessibility-API rein lokal.",
        },
      ],
    },
    shortcuts: {
      eyebrow: "Steuerung per Tastatur",
      title: "Vertraute Kurzbefehle ab Sekunde eins.",
      subtitle:
        "Gewohnte Magnet-Shortcuts funktionieren sofort – ergänzt durch eigene Tastenkürzel für Zonen 1–9, Zonen-Wechsel und Monitor-Wechsel.",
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
    install: {
      eyebrow: "In Sekunden startklar",
      title: "Einfache, native Installation.",
      steps: [
        {
          num: "1",
          title: "Disk-Image laden",
          body: "Lade die universelle MacZones-DMG für Apple Silicon und Intel Macs (ab macOS 14).",
        },
        {
          num: "2",
          title: "In Programme ziehen",
          body: "Öffne das Disk-Image, ziehe MacZones in den Programme-Ordner und starte die App.",
        },
        {
          num: "3",
          title: "Geführtes Onboarding",
          body: "Der integrierte 4-Schritte-Assistent hilft bei Bedienungshilfen, Layout-Stil und Autostart.",
        },
      ],
      gatekeeperTitle: "Hinweis beim ersten Start (Ad-hoc signiert)",
      gatekeeperBody:
        "Da MacZones kostenlos und Open Source ohne kostenpflichtige Apple Developer ID erscheint, fragt macOS beim ersten Start über Systemeinstellungen → Datenschutz & Sicherheit → Dennoch öffnen oder per Terminal:",
      copied: "Kopiert",
      copy: "Kopieren",
    },
    footer: {
      madeBy: "Entwickelt von Roland Matuz in St. Gallen, Schweiz.",
      portfolio: "rollando.dev",
      github: "GitHub",
      releases: "Releases",
      license: "MIT-Lizenz",
    },
  },
} as const;

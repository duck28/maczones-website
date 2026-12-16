import { renderToString } from "react-dom/server";
import { App, NotFoundApp } from "./App";
import { RELEASES } from "./changelog";
import { APP_VERSION, DOWNLOAD_URL, RELEASE_URL, SITE_URL, SOURCE_URL, SUPPORT_URL } from "./config";

export function renderHome(): string {
  return renderToString(<App />);
}

export function renderNotFound(): string {
  return renderToString(<NotFoundApp />);
}

export function generateMarkdown() {
  const llmsTxt = `# Zonesmith

> Zonesmith (${APP_VERSION}) is a free, open-source native macOS window manager combining PowerToys FancyZones custom layouts with Magnet-style edge snapping and global keyboard shortcuts under the MIT license.

- Author: [Roland Matuz](https://rollando.ch/) · [Apps](https://rollando.dev/)
- Canonical URL: ${SITE_URL}/
- macOS Download (DMG, Universal): ${DOWNLOAD_URL}
- Release Notes: ${RELEASE_URL}
- Source (Swift / SwiftUI / AppKit): ${SOURCE_URL}
- Full AI Reference: ${SITE_URL}/llms-full.txt
- Markdown Edition: ${SITE_URL}/index.md
`;

  const changelogMd = RELEASES.map(
    (rel) =>
      `### v${rel.version} (${rel.date}) — ${rel.summary.en}\n\n${rel.items.en.map((i) => `- ${i}`).join("\n")}`,
  ).join("\n\n");

  const indexMd = `# Zonesmith ${APP_VERSION}

**Native window management for macOS — FancyZones custom layouts + Magnet-style edge snapping.**

Built in Swift, SwiftUI, and AppKit for macOS 14+ (Universal binary for Apple Silicon and Intel) with zero accounts, zero telemetry, and 100% local Accessibility execution under the MIT license.

## Download & Install

- **macOS (14.0 Sonoma+, Universal Apple Silicon & Intel):** [Zonesmith-${APP_VERSION}-mac.dmg](${DOWNLOAD_URL})
- **Gatekeeper note (ad-hoc signed release):** Confirm in **System Settings → Privacy & Security → Open Anyway**, or run \`xattr -dr com.apple.quarantine /Applications/Zonesmith.app\`.
- **Build from source:** Requires macOS 14+ and Xcode Command Line Tools; run \`./build.sh\`.

## Core Features

1. **Edge & Corner Snapping** — Drag windows to the left/right edges for halves, top edge to maximize, corners for quarters, or bottom edge for thirds without modifier keys.
2. **FancyZones Custom Overlays** — Hold \`⇧\` while dragging to reveal per-display snap zones, or \`⇧⌥\` to span multiple adjacent zones.
3. **Visual Layout Editor** — 7 built-in presets (Priority Grid, Columns 2 & 3, Main + Stack, Grid 2×2, Rows 2, Triple Stack) plus drag/resize with 5% grid snapping and horizontal/vertical splitting.
4. **Per-Display Memory** — Assign and remember independent layouts for MacBook and external ultrawide displays automatically.
5. **Native Vibrancy & Controls** — Choose System Glass, Minimal Outline, or Vivid Tinted overlays with custom accent colors, corner radius (6–24 pt), Launch at Login, and optional hidden menu bar icon.
6. **Automatic Updates & Privacy** — Optional GitHub Releases update check with zero analytics, accounts, or off-device Accessibility data.

## Keyboard Shortcuts

### Standard Snapping (Magnet-style)
- Left / Right / Top / Bottom Half: \`⌃⌥← → ↑ ↓\`
- Quarters (Top-Left, Top-Right, Bottom-Left, Bottom-Right): \`⌃⌥U I J K\`
- Thirds (Left, Center, Right): \`⌃⌥D F G\`
- First / Last Two Thirds: \`⌃⌥E / T\`
- Center / Maximize: \`⌃⌥C\` / \`⌃⌥⏎\`
- Restore Pre-Snap Frame (Undo): \`⌃⌥⌫\`

### Custom Zones & Displays
- Snap directly to Zone 1 – 9: \`⌃⌥1 … 9\`
- Cycle Previous / Next Zone: \`⌃⌥[ / ]\`
- Move Window to Previous / Next Display: \`⌃⌥⌘← / →\`
- Drag to Custom Zones Overlay: \`Hold ⇧ + Drag\`
- Span Multiple Adjacent Zones: \`Hold ⇧ + ⌥ + Drag\`
- Open Layout Editor & Settings: \`⌃⌥⇧E\`

## Changelog

${changelogMd}

## Source & Links

- Website: ${SITE_URL}/
- GitHub Repository: ${SOURCE_URL}
- Releases: ${RELEASE_URL}
- Support: ${SUPPORT_URL}
- Developer: https://rollando.ch/ · https://rollando.dev/
`;

  return {
    llmsTxt,
    llmsFullTxt: indexMd,
    indexMd,
  };
}

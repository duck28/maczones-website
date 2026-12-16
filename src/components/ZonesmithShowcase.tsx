import { useEffect, useState } from "react";
import { LayoutGrid } from "lucide-react";
import { useLanguage } from "../i18n";
import { usePreviewMotion } from "./usePreviewMotion";

type ZoneDef = {
  id: number;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type LayoutPreset = {
  id: string;
  label: string;
  zones: ZoneDef[];
};

const PRESETS: LayoutPreset[] = [
  {
    id: "priority",
    label: "Priority Grid",
    zones: [
      { id: 1, name: "Left", x: 0, y: 0, w: 25, h: 100 },
      { id: 2, name: "Center", x: 25, y: 0, w: 50, h: 100 },
      { id: 3, name: "Right", x: 75, y: 0, w: 25, h: 100 },
    ],
  },
  {
    id: "stack",
    label: "Main + Stack",
    zones: [
      { id: 1, name: "Main", x: 0, y: 0, w: 62, h: 100 },
      { id: 2, name: "Top", x: 62, y: 0, w: 38, h: 50 },
      { id: 3, name: "Bottom", x: 62, y: 50, w: 38, h: 50 },
    ],
  },
  {
    id: "grid",
    label: "Grid 2×2",
    zones: [
      { id: 1, name: "Top Left", x: 0, y: 0, w: 50, h: 50 },
      { id: 2, name: "Top Right", x: 50, y: 0, w: 50, h: 50 },
      { id: 3, name: "Bottom Left", x: 0, y: 50, w: 50, h: 50 },
      { id: 4, name: "Bottom Right", x: 50, y: 50, w: 50, h: 50 },
    ],
  },
];

const COPY = {
  en: {
    aria: "Interactive Zonesmith window snapping preview",
    holdHint: "Hold ⇧ to snap to zones · Drag edges for halves",
    activeWindow: "Workspace",
    snappedTo: "Snapped to Zone",
  },
  de: {
    aria: "Interaktive Zonesmith Vorschau für Fenster-Zonen",
    holdHint: "⇧ gedrückt halten für Zonen · Ränder für Hälften",
    activeWindow: "Workspace",
    snappedTo: "Eingerastet in Zone",
  },
};

export function ZonesmithShowcase() {
  const { lang } = useLanguage();
  const t = COPY[lang] || COPY.en;
  const reducedMotion = usePreviewMotion();

  const [presetIndex, setPresetIndex] = useState(0);
  const [activeZoneIndex, setActiveZoneIndex] = useState(1);

  const preset = PRESETS[presetIndex] ?? PRESETS[0]!;
  const safeIndex = Math.min(activeZoneIndex, preset.zones.length - 1);
  const activeZone = preset.zones[safeIndex] ?? preset.zones[0]!;

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setActiveZoneIndex((prev) => (prev + 1) % preset.zones.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [preset.zones.length, reducedMotion]);

  const gapPx = 5;

  return (
    <div className="zonesmith-preview" role="img" aria-label={t.aria}>
      <div className="mz-screen">
        {/* macOS Menu Bar */}
        <div className="mz-menubar">
          <div className="mz-menubar-left">
            <span className="mz-brand">
              <LayoutGrid size={13} />
              Zonesmith
            </span>
            <span className="mz-badge">⇧ Drag Overlay</span>
          </div>

          <div className="mz-presets" role="tablist" aria-label="Zone layouts">
            {PRESETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={idx === presetIndex ? "active" : ""}
                onClick={() => {
                  setPresetIndex(idx);
                  setActiveZoneIndex(0);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Canvas with Live Zones + Snapping Window */}
        <div className="mz-desktop">
          <div className="mz-canvas">
            {preset.zones.map((zone, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={`${preset.id}-${zone.id}`}
                  type="button"
                  className={`mz-zone ${isActive ? "active" : ""}`}
                  onClick={() => setActiveZoneIndex(idx)}
                  style={{
                    left: `calc(${zone.x}% + ${gapPx}px)`,
                    top: `calc(${zone.y}% + ${gapPx}px)`,
                    width: `calc(${zone.w}% - ${gapPx * 2}px)`,
                    height: `calc(${zone.h}% - ${gapPx * 2}px)`,
                  }}
                >
                  <span className="mz-zone-num">{zone.id}</span>
                  <span className="mz-zone-name">{zone.name}</span>
                </button>
              );
            })}

            {/* Animated snapped macOS window */}
            <div
              className="mz-snapped-window"
              style={{
                left: `calc(${activeZone.x}% + ${gapPx + 6}px)`,
                top: `calc(${activeZone.y}% + ${gapPx + 6}px)`,
                width: `calc(${activeZone.w}% - ${(gapPx + 6) * 2}px)`,
                height: `calc(${activeZone.h}% - ${(gapPx + 6) * 2}px)`,
              }}
            >
              <div className="mz-win-bar">
                <div className="mz-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="mz-win-title">
                  {t.activeWindow} · {activeZone.name}
                </span>
              </div>
              <div className="mz-win-body">
                <div className="mz-skeleton accent" />
                <div className="mz-skeleton wide" />
                <div className="mz-skeleton mid" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Shortcut Bar */}
        <div className="mz-footer">
          <span>{t.holdHint}</span>
          <div className="mz-keys">
            <span className="mz-kbd">⌃⌥←/→</span>
            <span className="mz-kbd">⌃⌥{activeZone.id}</span>
            <span className="mz-kbd">⇧⌥ Span</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { LayoutGrid, Maximize2, PanelLeft, PanelRight } from "lucide-react";
import type { Lang } from "../data/content";
import { COPY } from "../data/content";

type OverlayStyle = "systemGlass" | "minimalOutline" | "vividTinted";

type AccentOption = {
  id: string;
  label: string;
  color: string;
  soft: string;
};

const ACCENTS: AccentOption[] = [
  { id: "blue", label: "Blue", color: "#0a84ff", soft: "rgba(10, 132, 255, 0.28)" },
  { id: "indigo", label: "Indigo", color: "#5e5ce6", soft: "rgba(94, 92, 230, 0.28)" },
  { id: "teal", label: "Teal", color: "#40c8e0", soft: "rgba(64, 200, 224, 0.28)" },
  { id: "orange", label: "Orange", color: "#ff9f0a", soft: "rgba(255, 159, 10, 0.28)" },
  { id: "graphite", label: "Graphite", color: "#8e8e93", soft: "rgba(142, 142, 147, 0.28)" },
];

type ZoneDef = {
  id: number;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

type Preset = {
  id: string;
  label: string;
  zones: ZoneDef[];
};

const PRESETS: Preset[] = [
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
  {
    id: "columns",
    label: "Columns (3)",
    zones: [
      { id: 1, name: "Left", x: 0, y: 0, w: 33.33, h: 100 },
      { id: 2, name: "Middle", x: 33.33, y: 0, w: 33.34, h: 100 },
      { id: 3, name: "Right", x: 66.67, y: 0, w: 33.33, h: 100 },
    ],
  },
];

type EdgeSnapMode = null | "left" | "right" | "max";

export function InteractiveStage({ lang }: { lang: Lang }) {
  const t = COPY[lang].stage;
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeZoneIdx, setActiveZoneIdx] = useState(1);
  const [style, setStyle] = useState<OverlayStyle>("systemGlass");
  const [accentIdx, setAccentIdx] = useState(0);
  const [edgeMode, setEdgeMode] = useState<EdgeSnapMode>(null);

  const preset = PRESETS[presetIdx];
  const accent = ACCENTS[accentIdx];
  const safeIdx = Math.min(activeZoneIdx, preset.zones.length - 1);
  const activeZone = preset.zones[safeIdx];

  const windowBox =
    edgeMode === "left"
      ? { x: 0, y: 0, w: 50, h: 100, label: t.leftHalf }
      : edgeMode === "right"
        ? { x: 50, y: 0, w: 50, h: 100, label: t.rightHalf }
        : edgeMode === "max"
          ? { x: 0, y: 0, w: 100, h: 100, label: t.maximize }
          : { x: activeZone.x, y: activeZone.y, w: activeZone.w, h: activeZone.h, label: `Zone ${activeZone.id} · ${activeZone.name}` };

  return (
    <div id="layouts" className="stage-shell">
      {/* macOS Display Bezel */}
      <div className="stage-monitor">
        {/* Authentic macOS Menu Bar */}
        <div className="stage-menubar">
          <div className="stage-menubar-left">
            <span className="stage-apple-dot" aria-hidden="true" />
            <strong>MacZones</strong>
            <span className="stage-menu-pill" style={{ borderColor: accent.color, color: accent.color }}>
              {edgeMode ? t.edgeBadge : t.holdBadge}
            </span>
          </div>

          <div className="stage-presets" role="tablist" aria-label="Zone layouts">
            {PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={!edgeMode && idx === presetIdx ? "active" : ""}
                onClick={() => {
                  setEdgeMode(null);
                  setPresetIdx(idx);
                  setActiveZoneIdx(0);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="stage-menubar-right">
            <LayoutGrid size={14} />
            <span>9:41</span>
          </div>
        </div>

        {/* Desktop Wallpaper & Interactive Zones */}
        <div className="stage-desktop">
          <div className="stage-canvas">
            {!edgeMode &&
              preset.zones.map((z, idx) => {
                const isActive = idx === safeIdx;
                return (
                  <button
                    key={`${preset.id}-${z.id}`}
                    type="button"
                    className={`stage-zone style-${style} ${isActive ? "active" : ""}`}
                    onClick={() => setActiveZoneIdx(idx)}
                    style={{
                      left: `calc(${z.x}% + 6px)`,
                      top: `calc(${z.y}% + 6px)`,
                      width: `calc(${z.w}% - 12px)`,
                      height: `calc(${z.h}% - 12px)`,
                      ["--zone-accent" as string]: accent.color,
                      ["--zone-accent-soft" as string]: accent.soft,
                    }}
                  >
                    <span className="stage-zone-pill">
                      <strong>{z.id}</strong>
                      <span>{z.name}</span>
                    </span>
                  </button>
                );
              })}

            {edgeMode && (
              <div
                className={`stage-edge-ghost style-${style}`}
                style={{
                  left: `calc(${windowBox.x}% + 6px)`,
                  top: `calc(${windowBox.y}% + 6px)`,
                  width: `calc(${windowBox.w}% - 12px)`,
                  height: `calc(${windowBox.h}% - 12px)`,
                  ["--zone-accent" as string]: accent.color,
                  ["--zone-accent-soft" as string]: accent.soft,
                }}
              />
            )}

            {/* Snapped macOS Window */}
            <div
              className="stage-window"
              style={{
                left: `calc(${windowBox.x}% + 12px)`,
                top: `calc(${windowBox.y}% + 12px)`,
                width: `calc(${windowBox.w}% - 24px)`,
                height: `calc(${windowBox.h}% - 24px)`,
              }}
            >
              <div className="stage-window-bar">
                <div className="stage-traffic" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="stage-window-title">{windowBox.label}</span>
                <span className="stage-window-spacer" />
              </div>
              <div className="stage-window-content">
                <div className="stage-line accent" style={{ background: accent.color }} />
                <div className="stage-line lg" />
                <div className="stage-line md" />
                <div className="stage-line sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HIG Control Strip Below Stage */}
      <div className="stage-controls">
        <div className="stage-control-group">
          <span className="stage-control-label">{t.styleLabel}</span>
          <div className="hig-segmented">
            {(
              [
                ["systemGlass", "System Glass"],
                ["minimalOutline", "Minimal Outline"],
                ["vividTinted", "Vivid Tinted"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={style === id ? "active" : ""}
                onClick={() => setStyle(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="stage-control-group">
          <span className="stage-control-label">{t.accentLabel}</span>
          <div className="accent-swatches">
            {ACCENTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`swatch ${idx === accentIdx ? "active" : ""}`}
                style={{ background: item.color }}
                aria-label={item.label}
                title={item.label}
                onClick={() => setAccentIdx(idx)}
              />
            ))}
          </div>
        </div>

        <div className="stage-control-group">
          <span className="stage-control-label">{t.edgeSnapLabel}</span>
          <div className="hig-segmented">
            <button
              type="button"
              className={edgeMode === "left" ? "active" : ""}
              onClick={() => setEdgeMode(edgeMode === "left" ? null : "left")}
            >
              <PanelLeft size={13} />
              <span>{t.leftHalf}</span>
            </button>
            <button
              type="button"
              className={edgeMode === "right" ? "active" : ""}
              onClick={() => setEdgeMode(edgeMode === "right" ? null : "right")}
            >
              <PanelRight size={13} />
              <span>{t.rightHalf}</span>
            </button>
            <button
              type="button"
              className={edgeMode === "max" ? "active" : ""}
              onClick={() => setEdgeMode(edgeMode === "max" ? null : "max")}
            >
              <Maximize2 size={12} />
              <span>{t.maximize}</span>
            </button>
          </div>
        </div>
      </div>

      <p className="stage-caption">{t.hint}</p>
    </div>
  );
}

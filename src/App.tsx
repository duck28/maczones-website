import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Grid2x2,
  Layers,
  Monitor,
  Moon,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from "lucide-react";
import { COPY, DMG_URL, RELEASE_URL, REPO_URL, type Lang } from "./data/content";
import { InteractiveStage } from "./components/InteractiveStage";

const FEATURE_ICONS = [Grid2x2, Layers, SlidersHorizontal, Monitor, Sparkles, RefreshCw];
const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/MacZones.app";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [copied, setCopied] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="page">
      {/* Apple HIG Translucent Sticky Navigation */}
      <header className="nav-wrap">
        <nav className="nav-inner">
          <a href="#" className="nav-brand">
            <img src="/maczones-icon.png" alt="MacZones" className="nav-icon" />
            <span>MacZones</span>
          </a>

          <div className="nav-links">
            <a href="#features">{t.nav.features}</a>
            <a href="#layouts">{t.nav.layouts}</a>
            <a href="#shortcuts">{t.nav.shortcuts}</a>
            <a href="#install">{t.nav.install}</a>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-toggle"
              onClick={() => setLang(lang === "en" ? "de" : "en")}
              aria-label="Toggle language"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              className="icon-toggle"
              onClick={() => setDark(!dark)}
              aria-label="Toggle appearance"
            >
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <a href={DMG_URL} className="nav-cta">
              {t.nav.download}
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-header">
              <img src="/maczones-icon.png" alt="MacZones app icon" className="hero-icon" />
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="hero-title">{t.hero.title}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-ctas">
                <a href={DMG_URL} className="btn-primary">
                  <Download size={16} strokeWidth={2.2} />
                  <span>{t.hero.downloadBtn}</span>
                </a>
                <a href={REPO_URL} target="_blank" rel="noreferrer" className="btn-secondary">
                  <Github size={16} />
                  <span>{t.hero.githubBtn}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <p className="hero-note">{t.hero.note}</p>
            </div>

            <InteractiveStage lang={lang} />
          </div>
        </section>

        {/* Apple-style Bento Feature Grid */}
        <section id="features" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{t.features.eyebrow}</p>
              <h2 className="section-title">{t.features.title}</h2>
              <p className="section-subtitle">{t.features.subtitle}</p>
            </div>

            <div className="bento-grid">
              {t.features.items.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <article key={item.id} className="bento-card">
                    <div className="bento-icon">
                      <Icon size={20} strokeWidth={1.9} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* macOS System Settings–Inspired Shortcuts Section */}
        <section id="shortcuts" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{t.shortcuts.eyebrow}</p>
              <h2 className="section-title">{t.shortcuts.title}</h2>
              <p className="section-subtitle">{t.shortcuts.subtitle}</p>
            </div>

            <div className="shortcuts-grid">
              <div className="grouped-card">
                <div className="grouped-card-head">{t.shortcuts.standardTitle}</div>
                <ul className="grouped-list">
                  {t.shortcuts.standard.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <span className="keycaps">
                        {row.keys.map((k) => (
                          <kbd key={k}>{k}</kbd>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grouped-card">
                <div className="grouped-card-head">{t.shortcuts.zonesTitle}</div>
                <ul className="grouped-list">
                  {t.shortcuts.zones.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <span className="keycaps">
                        {row.keys.map((k) => (
                          <kbd key={k}>{k}</kbd>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 3-Step Install Section */}
        <section id="install" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{t.install.eyebrow}</p>
              <h2 className="section-title">{t.install.title}</h2>
            </div>

            <div className="steps-grid">
              {t.install.steps.map((step) => (
                <div key={step.num} className="step-card">
                  <span className="step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>

            <div className="gatekeeper-note">
              <h4>{t.install.gatekeeperTitle}</h4>
              <p>{t.install.gatekeeperBody}</p>
              <div className="code-row">
                <code>{QUARANTINE_CMD}</code>
                <button type="button" onClick={handleCopy} className="copy-btn">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? t.install.copied : t.install.copy}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Apple Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p>{t.footer.madeBy}</p>
          <div className="footer-links">
            <a href="https://rollando.dev" target="_blank" rel="noreferrer">
              {t.footer.portfolio}
            </a>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              {t.footer.github}
            </a>
            <a href={RELEASE_URL} target="_blank" rel="noreferrer">
              {t.footer.releases}
            </a>
            <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
              {t.footer.license}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

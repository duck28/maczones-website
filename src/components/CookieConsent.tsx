import { useEffect, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useCopy } from "../i18n";
import {
  applyConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  readStoredConsent,
  saveStoredConsent,
  type ConsentPreferences,
} from "../lib/gtm";

const emptySubscribe = () => () => {};

const COPY = {
  en: {
    eyebrow: "Privacy & Cookies",
    title: "Cookies & Website Analytics",
    body: "The desktop app collects zero telemetry. On this website, essential storage remembers your theme, language, and consent choice; optional Google Analytics 4 (via Google Tag Manager) only loads if you opt in.",
    privacyLink: "Privacy Policy",
    acceptAll: "Accept all",
    necessaryOnly: "Necessary only",
    customize: "Customize",
    save: "Save preferences",
    close: "Close",
    alwaysActive: "Always active",
    enabled: "Enabled",
    disabled: "Disabled",
    necessaryTitle: "Necessary",
    necessaryDesc: "Stores your theme, language, and cookie consent choice locally in your browser.",
    analyticsTitle: "Analytics (Google Analytics 4)",
    analyticsDesc: "Loaded via Google Tag Manager (GTM-W796X2WD) to measure visits and download clicks on this website.",
    marketingTitle: "Marketing",
    marketingDesc: "Optional campaign attribution tags, disabled unless you opt in.",
  },
  de: {
    eyebrow: "Datenschutz & Cookies",
    title: "Cookies & Website-Analyse",
    body: "Die Desktop-App erhebt keinerlei Telemetrie. Auf dieser Website speichert notwendiger Speicher Theme, Sprache und Einwilligung; optionales Google Analytics 4 (über Google Tag Manager) wird erst nach Ihrer Einwilligung geladen.",
    privacyLink: "Datenschutzerklärung",
    acceptAll: "Alle akzeptieren",
    necessaryOnly: "Nur notwendige",
    customize: "Anpassen",
    save: "Auswahl speichern",
    close: "Schliessen",
    alwaysActive: "Immer aktiv",
    enabled: "Aktiviert",
    disabled: "Deaktiviert",
    necessaryTitle: "Notwendig",
    necessaryDesc: "Speichert Theme, Sprache und Cookie-Einstellungen lokal im Browser.",
    analyticsTitle: "Analyse (Google Analytics 4)",
    analyticsDesc: "Wird über Google Tag Manager (GTM-W796X2WD) geladen, um Besuche und Download-Klicks auf dieser Website zu messen.",
    marketingTitle: "Marketing",
    marketingDesc: "Optionale Kampagnen-Tags, standardmässig deaktiviert.",
  },
};

export default function CookieConsent() {
  const c = useCopy(COPY);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [dismissed, setDismissed] = useState(false);
  const [hasConsent, setHasConsent] = useState(() => Boolean(readStoredConsent()));
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<ConsentPreferences>(
    () =>
      readStoredConsent() ?? {
        necessary: true,
        analytics: false,
        marketing: false,
      },
  );

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      applyConsent(stored);
    }

    const onOpenSettings = () => {
      const current = readStoredConsent();
      if (current) setConsent(current);
      setDismissed(false);
      setShowSettings(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
  }, []);

  const showBanner = isClient && !dismissed && !hasConsent && !showSettings;

  const commit = (next: ConsentPreferences) => {
    saveStoredConsent(next);
    setHasConsent(true);
    setDismissed(true);
    setShowSettings(false);
    applyConsent(next);
  };

  if (!isClient || (!showBanner && !showSettings)) return null;

  return (
    <>
      {showBanner && (
        <aside className="cookie-banner" aria-label={c.title} data-nosnippet="">
          <div className="cookie-banner-inner">
            <div className="cookie-banner-copy">
              <p className="eyebrow">{c.eyebrow}</p>
              <p className="cookie-banner-text">
                {c.body}{" "}
                <a
                  href="https://rollando.ch/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {c.privacyLink}
                </a>
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button
                type="button"
                className="btn-primary cookie-btn-sm"
                onClick={() => commit({ necessary: true, analytics: true, marketing: true })}
              >
                {c.acceptAll}
              </button>
              <button
                type="button"
                className="btn-secondary cookie-btn-sm"
                onClick={() => commit({ necessary: true, analytics: false, marketing: false })}
              >
                {c.necessaryOnly}
              </button>
              <button
                type="button"
                className="cookie-customize-btn mono"
                onClick={() => setShowSettings(true)}
              >
                {c.customize}
              </button>
            </div>
          </div>
        </aside>
      )}

      {showSettings && (
        <div
          className="cookie-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={c.title}
          data-nosnippet=""
        >
          <div className="cookie-modal">
            <div className="cookie-modal-head">
              <div>
                <p className="eyebrow">{c.eyebrow}</p>
                <h2 className="cookie-modal-title">{c.title}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowSettings(false)}
                aria-label={c.close}
              >
                <X size={16} />
              </button>
            </div>

            <p className="cookie-banner-text">
              {c.body}{" "}
              <a
                href="https://rollando.ch/legal/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {c.privacyLink}
              </a>
            </p>

            <div className="cookie-modal-list">
              <div className="cookie-row">
                <div>
                  <p className="cookie-row-title">{c.necessaryTitle}</p>
                  <p className="cookie-row-desc">{c.necessaryDesc}</p>
                </div>
                <span className="cookie-row-badge mono">{c.alwaysActive}</span>
              </div>

              <div className="cookie-row">
                <div>
                  <p className="cookie-row-title">{c.analyticsTitle}</p>
                  <p className="cookie-row-desc">{c.analyticsDesc}</p>
                </div>
                <button
                  type="button"
                  aria-pressed={consent.analytics}
                  className={`cookie-toggle mono ${consent.analytics ? "is-on" : ""}`}
                  onClick={() => setConsent((prev) => ({ ...prev, analytics: !prev.analytics }))}
                >
                  {consent.analytics ? c.enabled : c.disabled}
                </button>
              </div>

              <div className="cookie-row">
                <div>
                  <p className="cookie-row-title">{c.marketingTitle}</p>
                  <p className="cookie-row-desc">{c.marketingDesc}</p>
                </div>
                <button
                  type="button"
                  aria-pressed={consent.marketing}
                  className={`cookie-toggle mono ${consent.marketing ? "is-on" : ""}`}
                  onClick={() => setConsent((prev) => ({ ...prev, marketing: !prev.marketing }))}
                >
                  {consent.marketing ? c.enabled : c.disabled}
                </button>
              </div>
            </div>

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="btn-primary cookie-btn-sm"
                onClick={() => commit(consent)}
              >
                {c.save}
              </button>
              <button
                type="button"
                className="btn-secondary cookie-btn-sm"
                onClick={() => commit({ necessary: true, analytics: true, marketing: true })}
              >
                {c.acceptAll}
              </button>
              <button
                type="button"
                className="cookie-customize-btn mono"
                onClick={() => commit({ necessary: true, analytics: false, marketing: false })}
              >
                {c.necessaryOnly}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

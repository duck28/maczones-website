export const GTM_ID = "GTM-W796X2WD";
export const CONSENT_STORAGE_KEY = "cookie-consent";
export const CONSENT_DATE_KEY = "cookie-consent-date";
export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

export interface ConsentPreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let consentInitialized = false;
let gtmLoaded = false;
let clickListenerAttached = false;

function ensureGtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      window.dataLayer?.push(arguments);
    };
  }
  if (!consentInitialized) {
    consentInitialized = true;
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500,
    });
  }
}

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function saveStoredConsent(consent: ConsentPreferences): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
    window.localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
  } catch {
    // Ignore storage errors
  }
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

function appendGtmIframe(id: string) {
  if (typeof document === "undefined") return;
  if (document.querySelector("iframe[data-gtm]")) return;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.googletagmanager.com/ns.html?id=${id}`;
  iframe.height = "0";
  iframe.width = "0";
  iframe.style.display = "none";
  iframe.style.visibility = "hidden";
  iframe.setAttribute("aria-hidden", "true");
  iframe.dataset.gtm = id;
  document.body?.appendChild(iframe);
}

function attachDelegatedClickTracking() {
  if (clickListenerAttached || typeof document === "undefined") return;
  clickListenerAttached = true;

  document.addEventListener(
    "click",
    (event) => {
      if (!gtmLoaded) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const copyBtn = target.closest(".cmd-copy-btn");
      if (copyBtn) {
        window.dataLayer?.push({ event: "copy_install_cmd" });
        return;
      }

      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;

      if (href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.dataLayer?.push({ event: "contact_click", link_url: href });
        return;
      }

      if (/\.(dmg|exe|msi|pkg|zip)(\?|$)/i.test(href) || /\/releases\/download\//i.test(href)) {
        const fileName = href.split("/").pop()?.split("?")[0] ?? href;
        const platform = /mac|dmg|pkg|arm64/i.test(href)
          ? "macos"
          : /win|exe|msi|x64/i.test(href)
            ? "windows"
            : "other";
        window.dataLayer?.push({
          event: "app_download",
          link_url: href,
          file_name: fileName,
          platform,
        });
        return;
      }

      try {
        const parsed = new URL(href, window.location.origin);
        if (parsed.hostname && parsed.hostname !== window.location.hostname) {
          window.dataLayer?.push({
            event: "outbound_click",
            link_url: parsed.href,
            link_host: parsed.hostname,
          });
        }
      } catch {
        // Ignore malformed URLs
      }
    },
    { passive: true },
  );
}

export function loadGtm(id = GTM_ID): void {
  if (gtmLoaded || typeof window === "undefined" || typeof document === "undefined") return;
  ensureGtag();
  gtmLoaded = true;
  window.dataLayer?.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  script.dataset.gtm = id;
  document.head.appendChild(script);

  appendGtmIframe(id);
  attachDelegatedClickTracking();
}

export function applyConsent(consent: ConsentPreferences): void {
  if (typeof window === "undefined") return;
  ensureGtag();
  window.gtag?.("consent", "update", {
    analytics_storage: consent.analytics ? "granted" : "denied",
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
  });
  if (consent.analytics || consent.marketing) {
    loadGtm(GTM_ID);
  }
}

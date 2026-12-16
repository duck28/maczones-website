import type { Lang } from "./i18n";

export const APP_VERSION = "1.3.0";
export const APP_RELEASE_SERIES = "1.3";
export const SITE_URL = "https://zonesmith.rollando.dev";
export const SUPPORT_URL = "https://buymeacoffee.com/rollando";

export const SOURCE_URL = "https://github.com/duck28/zonesmith-for-mac";
export const RELEASE_URL = `https://github.com/duck28/zonesmith-for-mac/releases/tag/v${APP_VERSION}`;
export const RELEASES_LIST_URL = "https://github.com/duck28/zonesmith-for-mac/releases";
export const DOWNLOAD_URL = `https://github.com/duck28/zonesmith-for-mac/releases/download/v${APP_VERSION}/Zonesmith-${APP_VERSION}-mac.dmg`;

export const REQUIREMENTS: Record<Lang, string> = {
  en: `v${APP_VERSION} · macOS 14+ (Universal, Apple Silicon & Intel) · Free, MIT Open Source`,
  de: `v${APP_VERSION} · macOS 14+ (Universal, Apple Silicon & Intel) · Kostenlos, MIT Open Source`,
};

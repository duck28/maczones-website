import CookieConsent from "./components/CookieConsent";
import { useSiteMotion } from "./motion";
import { Changelog } from "./components/Changelog";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Install } from "./components/Install";
import { Nav } from "./components/Nav";
import { Privacy } from "./components/Privacy";
import { Shortcuts } from "./components/Shortcuts";
import { Support } from "./components/Support";
import { LanguageProvider, useCopy } from "./i18n";
import { ThemeProvider } from "./theme";

export function App() {
  useSiteMotion();
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="site-shell">
          <Nav />
          <main>
            <Hero />
            <Features />
            <Shortcuts />
            <Privacy />
            <Install />
            <Changelog />
            <Faq />
            <Support />
          </main>
          <Footer />
          <CookieConsent />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

const NOT_FOUND_COPY = {
  en: {
    code: "404",
    title: "Page not found.",
    body: "The requested URL could not be found on zonesmith.rollando.dev.",
    back: "Back to Zonesmith home",
  },
  de: {
    code: "404",
    title: "Seite nicht gefunden.",
    body: "Die angeforderte URL existiert auf zonesmith.rollando.dev nicht.",
    back: "Zurück zu Zonesmith",
  },
};

function NotFoundBody() {
  const c = useCopy(NOT_FOUND_COPY);
  return (
    <div className="site-shell">
      <Nav />
      <main className="not-found">
        <div className="container">
          <p className="index-num">{c.code}</p>
          <h1 className="hero-title">{c.title}</h1>
          <p className="lead">{c.body}</p>
          <a href="/" className="btn-primary">
            {c.back}
          </a>
        </div>
      </main>
      <Footer />
          <CookieConsent />
    </div>
  );
}

export function NotFoundApp() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <NotFoundBody />
      </LanguageProvider>
    </ThemeProvider>
  );
}

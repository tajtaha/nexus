import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";

const NAVIGATION: { href: string; key: string }[] = [
  { href: "/", key: "nav.home" },
  { href: "/knowledge", key: "nav.knowledge" },
  { href: "/labs", key: "nav.labs" },
  { href: "/explore", key: "nav.explore" },
  { href: "/discover", key: "nav.discover" },
  { href: "/learning", key: "nav.learning" },
  { href: "/about", key: "nav.about" },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleLang = () => setLang(lang === "en" ? "fa" : "en");

  return (
    <div className="flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:underline focus:text-accent-600 dark:focus:text-accent-400"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-20 border-b border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-950">
        <div className="container-nexus flex h-16 items-center justify-between">
          <Link to="/" className="text-heading text-xl font-display font-bold tracking-tight text-ink-900 dark:text-ink-100">
            NEXUS
          </Link>
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAVIGATION.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-accent-600 dark:text-accent-400"
                      : "text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400"
                  }`
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              aria-label={t("theme.toggle")}
              onClick={toggleTheme}
              className="w-8 h-8 shrink-0 rounded-lg border border-ink-200 bg-white text-ink-600 flex items-center justify-center hover:bg-accent-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              aria-label={t("lang.toggle")}
              onClick={toggleLang}
              className="w-8 h-8 shrink-0 rounded-lg border border-ink-200 bg-white text-ink-600 flex items-center justify-center text-xs font-semibold hover:bg-accent-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              {lang === "en" ? "fa" : "en"}
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="md:hidden w-8 h-8 shrink-0 rounded-lg border border-ink-200 bg-white text-ink-600 flex items-center justify-center hover:bg-accent-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 flex flex-col bg-white dark:bg-ink-950" onClick={() => setMobileOpen(false)}>
          <div className="container-nexus flex h-16 items-center justify-between">
            <Link to="/" className="text-heading text-xl font-display font-bold tracking-tight text-ink-900 dark:text-ink-100">
              NEXUS
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-8 h-8 rounded-lg border border-ink-200 bg-white text-ink-600 flex items-center justify-center dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col gap-1 py-6 overflow-y-auto" aria-label="Mobile menu">
            {NAVIGATION.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400"
                      : "text-ink-600 dark:text-ink-400 hover:bg-accent-50 dark:hover:bg-accent-900/20 dark:hover:text-accent-400"
                  }`
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
            <div className="mt-6 pt-6 border-t border-ink-100 dark:border-ink-800 flex gap-3 px-4">
              <button
                onClick={toggleTheme}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-ink-200 bg-white text-ink-600 text-sm font-semibold dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 hover:bg-accent-50 dark:hover:bg-accent-900/30 transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
                {t("theme.toggle")}
              </button>
              <button
                onClick={toggleLang}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-ink-200 bg-white text-ink-600 text-sm font-semibold dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100 hover:bg-accent-50 dark:hover:bg-accent-900/30 transition-colors"
              >
                {t("lang.toggle")}
              </button>
            </div>
          </nav>
        </div>
      )}

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-950">
        <div className="container-nexus py-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-ink-400 dark:text-ink-500">
            © {CURRENT_YEAR} NEXUS.
          </p>
          <div className="flex items-center gap-5 text-sm text-ink-400 dark:text-ink-500">
            <NavLink to="/about" className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
              About
            </NavLink>
            <span aria-hidden="true">·</span>
            <button aria-label={t("theme.toggle")} onClick={toggleTheme} className="text-inherit hover:text-accent-600 dark:hover:text-accent-400">
              {t("theme.toggle")}
            </button>
            <button aria-label={t("lang.toggle")} onClick={toggleLang} className="text-inherit hover:text-accent-600 dark:hover:text-accent-400">
              {t("lang.toggle")}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
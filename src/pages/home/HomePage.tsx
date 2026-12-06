import { Link } from "react-router-dom";
import {
  Atom,
  BookOpen,
  Code,
  Dna,
  FlaskConical,
  GraduationCap,
  Microscope,
  Telescope,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DISCOVER_ARTICLES } from "@/data/discover";
import heroImage from "@/assets/hero.png";

const CURRENT_YEAR = new Date().getFullYear();

const DISCIPLINES = [
  {
    id: "physics",
    icon: Atom,
    titleKey: "home.disciplines.physics.title",
    descKey: "home.disciplines.physics.desc",
    href: "/knowledge",
  },
  {
    id: "chemistry",
    icon: FlaskConical,
    titleKey: "home.disciplines.chemistry.title",
    descKey: "home.disciplines.chemistry.desc",
    href: "/knowledge",
  },
  {
    id: "mathematics",
    icon: GraduationCap,
    titleKey: "home.disciplines.mathematics.title",
    descKey: "home.disciplines.mathematics.desc",
    href: "/knowledge",
  },
  {
    id: "astronomy",
    icon: Telescope,
    titleKey: "home.disciplines.astronomy.title",
    descKey: "home.disciplines.astronomy.desc",
    href: "/knowledge",
  },
  {
    id: "biology",
    icon: Dna,
    titleKey: "home.disciplines.biology.title",
    descKey: "home.disciplines.biology.desc",
    href: "/knowledge",
  },
  {
    id: "computer-science",
    icon: Code,
    titleKey: "home.disciplines.computer-science.title",
    descKey: "home.disciplines.computer-science.desc",
    href: "/knowledge",
  },
];

const PREVIEW_ITEMS = [
  {
    icon: BookOpen,
    titleKey: "home.preview.explanations.title",
    descKey: "home.preview.explanations.desc",
  },
  {
    icon: Microscope,
    titleKey: "home.preview.visualizations.title",
    descKey: "home.preview.visualizations.desc",
  },
  {
    icon: FlaskConical,
    titleKey: "home.preview.experiments.title",
    descKey: "home.preview.experiments.desc",
  },
  {
    icon: Code,
    titleKey: "home.preview.challenges.title",
    descKey: "home.preview.challenges.desc",
  },
];

const LABS = [
  {
    titleKey: "home.labs.projectile.title",
    descKey: "home.labs.projectile.desc",
    href: "/labs",
  },
  {
    titleKey: "home.labs.electric.title",
    descKey: "home.labs.electric.desc",
    href: "/labs",
  },
  {
    titleKey: "home.labs.wave.title",
    descKey: "home.labs.wave.desc",
    href: "/labs",
  },
  {
    titleKey: "home.labs.ph.title",
    descKey: "home.labs.ph.desc",
    href: "/labs",
  },
];

const DISCOVER_QUESTIONS = [
  { key: "home.discover.q1", href: "/discover" },
  { key: "home.discover.q2", href: "/discover" },
  { key: "home.discover.q3", href: "/discover" },
  { key: "home.discover.q4", href: "/discover" },
];

const LATEST_DISCOVERIES = DISCOVER_ARTICLES.slice(0, 4);

export default function HomePage() {
  const { t } = useI18n();
  return (
    <section className="py-20 lg:py-32">
      <div className="container-nexus">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-heading text-4xl md:text-6xl font-display text-ink-900 dark:text-ink-100 mb-4 leading-tight">
              {t("home.hero.title")}
            </h1>
            <p className="text-lg text-accent-600 dark:text-accent-400 font-semibold mb-6 uppercase tracking-wider text-sm">
              {t("home.hero.tagline")}
            </p>
            <p className="text-lg text-ink-500 dark:text-ink-400 mb-8 max-w-xl">
              {t("home.hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/knowledge" className="btn-primary">
                {t("home.hero.cta.primary")}
              </Link>
              <Link to="/labs" className="btn-secondary">
                {t("home.hero.cta.secondary")}
              </Link>
            </div>
          </div>
          <figure className="flex justify-center">
            <img
              src={heroImage}
              alt="NEXUS"
              className="max-w-full h-auto rounded-2xl shadow-glow"
            />
          </figure>
        </div>

        {/* Featured Disciplines */}
        <section className="mt-20 lg:mt-24">
          <h2 className="text-heading text-2xl lg:text-3xl font-display text-ink-900 dark:text-ink-100 mb-10">
            {t("home.disciplines.title")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((d) => {
              const Icon = d.icon;
              return (
                <Link
                  key={d.id}
                  to={d.href}
                  className="card p-6 hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
                    {t(d.titleKey)}
                  </h3>
                  <p className="text-sm text-ink-500 dark:text-ink-400">
                    {t(d.descKey)}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Interactive Learning Preview */}
        <section className="mt-20 lg:mt-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100 lg:text-3xl">
              {t("home.preview.title")}
            </h2>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
            >
              {t("home.explore.cta")}
              <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PREVIEW_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="card p-6">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-sm text-ink-500 dark:text-ink-400">
                    {t(item.descKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Virtual Labs */}
        <section className="mt-20 lg:mt-24">
          <h2 className="text-heading text-2xl lg:text-3xl font-display text-ink-900 dark:text-ink-100 mb-10">
            {t("home.labs.title")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LABS.map((lab, i) => (
              <Link
                key={i}
                to={lab.href}
                className="card p-6 hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 flex items-center justify-center mb-4">
                  <FlaskConical className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
                  {t(lab.titleKey)}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  {t(lab.descKey)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Discover */}
        <section className="mt-20 lg:mt-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-heading text-2xl font-display text-ink-900 dark:text-ink-100 lg:text-3xl">
              {t("home.discover.title")}
            </h2>
            <Link
              to="/discover"
              className="inline-flex items-center gap-1 text-sm font-semibold text-accent-600 transition-colors hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300"
            >
              {t("home.discover.cta")}
              <ArrowRight className="h-4 w-4 flip-rtl" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DISCOVER_QUESTIONS.map((q, i) => (
              <Link
                key={i}
                to={q.href}
                className="card p-6 text-left hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
              >
                <p className="text-sm text-ink-500 dark:text-ink-400 font-medium">
                  {t(q.key)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Discoveries */}
        <section className="mt-20 lg:mt-24">
          <div className="flex items-center gap-2 mb-8">
            <span className="inline-flex items-center gap-1 rounded-full border border-accent-200 bg-accent-50 px-2 py-0.5 text-[10px] font-semibold text-accent-700 dark:border-accent-500/30 dark:bg-accent-900/10 dark:text-accent-300 uppercase">
              {t("home.latest.sample")}
            </span>
          </div>
          <h2 className="text-heading text-2xl lg:text-3xl font-display text-ink-900 dark:text-ink-100 mb-10">
            {t("home.latest.title")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LATEST_DISCOVERIES.map((d) => (
              <Link
                key={d.id}
                to={`/discover/${d.slug}`}
                className="card p-6 hover:border-accent-300 dark:hover:border-accent-500 transition-colors"
              >
                <h3 className="text-heading text-base font-display text-ink-900 dark:text-ink-100 mb-2">
                  {d.title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  {d.standfirst}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-accent-600 dark:text-accent-400">
                  <ArrowRight className="w-3 h-3 flip-rtl" aria-hidden="true" />
                  <span>{t("common.readMore")}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 lg:mt-32 border-t border-ink-100 dark:border-ink-800 pt-12 pb-8">
          <div className="grid lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <h3 className="text-heading text-xl font-display text-ink-900 dark:text-ink-100 mb-3">
                {t("home.footer.title")}
              </h3>
              <p className="text-sm text-ink-500 dark:text-ink-400 max-w-sm">
                {t("home.footer.desc")}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-4">
                {t("home.footer.platform")}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/knowledge" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.knowledge")}
                  </Link>
                </li>
                <li>
                  <Link to="/labs" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.labs")}
                  </Link>
                </li>
                <li>
                  <Link to="/explore" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.explore")}
                  </Link>
                </li>
                <li>
                  <Link to="/discover" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.discover")}
                  </Link>
                </li>
                <li>
                  <Link to="/learning" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.learning")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400 mb-4">
                {t("home.footer.legal")}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/about" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.about")}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.contact")}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.privacy")}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-sm text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                    {t("home.footer.terms")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-ink-100 dark:border-ink-800 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-ink-500 dark:text-ink-400">
            <p>© {CURRENT_YEAR} NEXUS.</p>
            <div className="flex gap-4">
              <button
                aria-label={t("theme.toggle")}
                className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                {t("theme.toggle")}
              </button>
              <button
                aria-label={t("lang.toggle")}
                className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                {t("lang.toggle")}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider, useI18n } from "@/lib/i18n";
import Layout from "@/components/Layout";
import HomePage from "@/pages/home/HomePage";
import KnowledgeHubPage from "@/pages/knowledge/KnowledgeHubPage";
import TopicDetailPage from "@/pages/knowledge/TopicDetailPage";
import PlaceholderPage from "@/pages/PlaceholderPage";

const placeholderTitles: Record<string, { en: string; fa: string }> = {
  "/labs": { en: "Virtual Labs", fa: "آزمایشگاه مجازی" },
  "/explore": { en: "Explore", fa: "کاوش" },
  "/discover": { en: "Discover", fa: "اکتشاف" },
  "/learning": { en: "Learning Center", fa: "مرکز یادگیری" },
  "/search": { en: "Search Results", fa: "نتایج جستجو" },
  "/about": { en: "About", fa: "درباره ما" },
  "/contact": { en: "Contact", fa: "تماس با ما" },
  "/privacy": { en: "Privacy Policy", fa: "سیاست حریم خصوصی" },
  "/terms": { en: "Terms of Service", fa: "شرایط استفاده" },
};

function AppRoutes() {
  const { lang } = useI18n();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/knowledge" element={<KnowledgeHubPage />} />
        <Route path="/knowledge/:slug" element={<TopicDetailPage />} />
        {Object.entries(placeholderTitles).map(([path, titles]) => (
          <Route
            key={path}
            path={path}
            element={<PlaceholderPage title={titles[lang]} />}
          />
        ))}
        <Route
          path="*"
          element={
            <PlaceholderPage
              title={lang === "en" ? "Page not found" : "صفحه یافت نشد"}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </I18nProvider>
    </ThemeProvider>
  );
}

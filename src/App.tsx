import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/lib/theme";
import { I18nProvider, useI18n } from "@/lib/i18n";
import Layout from "@/components/Layout";
import HomePage from "@/pages/home/HomePage";
import KnowledgeHubPage from "@/pages/knowledge/KnowledgeHubPage";
import TopicDetailPage from "@/pages/knowledge/TopicDetailPage";
import LabsPage from "@/pages/labs/LabsPage";
import ProjectileMotionPage from "@/pages/labs/projectile-motion";
import ElectricFieldsPage from "@/pages/labs/electric-fields";
import WaveInterferencePage from "@/pages/labs/wave-interference";
import PhExplorerPage from "@/pages/labs/ph-explorer";
import ExplorePage from "@/pages/explore/ExplorePage";
import VisualizationDetailPage from "@/pages/explore/VisualizationDetailPage";
import DiscoverPage from "@/pages/discover/DiscoverPage";
import ArticlePage from "@/pages/discover/ArticlePage";
import LearningPage from "@/pages/learning/LearningPage";
import AboutPage from "@/pages/about/AboutPage";
import SearchPage from "@/pages/search/SearchPage";
import ContactPage from "@/pages/contact/ContactPage";
import PrivacyPage from "@/pages/privacy/PrivacyPage";
import TermsPage from "@/pages/terms/TermsPage";
import PlaceholderPage from "@/pages/PlaceholderPage";

function AppRoutes() {
  const { lang } = useI18n();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/knowledge" element={<KnowledgeHubPage />} />
        <Route path="/knowledge/:slug" element={<TopicDetailPage />} />
        <Route path="/labs" element={<LabsPage />} />
        <Route path="/labs/projectile-motion" element={<ProjectileMotionPage />} />
        <Route path="/labs/electric-fields" element={<ElectricFieldsPage />} />
        <Route path="/labs/wave-interference" element={<WaveInterferencePage />} />
        <Route path="/labs/ph-explorer" element={<PhExplorerPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/explore/:slug" element={<VisualizationDetailPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/discover/:slug" element={<ArticlePage />} />
        <Route path="/learning" element={<LearningPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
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

import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import HomePage from "./pages/HomePage";
import PlacePage from "./pages/PlacePage";
import FindHomestayPage from "./pages/FindHomestayPage";
import FindGuidePage from "./pages/FindGuidePage";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";
import JoinGuidePage from "./pages/JoinGuidePage";
import HomestayPage from "./pages/HomestayPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import Layout from "./components/Layout";
import { usePageSEO } from "./utils/seo";
import { syncLiveUsdRate } from "./utils/currency";

const GA_MEASUREMENT_ID = "G-7428L7S8B0";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    if (typeof window.gtag === "function") {
      window.gtag("config", GA_MEASUREMENT_ID, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  usePageSEO({
    title: "404 - Page Not Found | DOURISM",
    description: "The spiritual destination or page you are looking for could not be found.",
    canonicalPath: "/",
    noIndex: true,
  });

  return (
    <Layout>
      <main className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="glass-panel rounded-3xl p-10 space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/65">
            404 Error
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Page Not Found</h1>
          <p className="text-sm sm:text-base opacity-85 max-w-md mx-auto">
            The pilgrimage route or page you are looking for does not exist or has moved.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/85 hover:bg-white font-semibold text-sm transition shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Return to DOURISM Home
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export default function App() {
  useEffect(() => {
    syncLiveUsdRate();
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/place/:placeId" element={<PlacePage />} />
        <Route path="/homestays" element={<FindHomestayPage />} />
        <Route path="/guides" element={<FindGuidePage />} />
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/join-guide" element={<JoinGuidePage />} />
        <Route path="/list-homestay" element={<HomestayPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
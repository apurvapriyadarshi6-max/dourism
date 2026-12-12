import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, ShieldCheck, Mail } from "lucide-react";
import Layout, { COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "Terms & Conditions • DOURISM",
    description:
      "Terms and conditions for using DOURISM spiritual travel guides, yatra packages in INR & USD, local guide applications, and homestay listings.",
    keywords:
      "DOURISM terms and conditions, dourism.com terms, yatra package terms, homestay and guide partnership terms",
    canonicalPath: "/terms",
    ogImage: "https://www.dourism.com/images/logo.png",
  });

  return (
    <Layout>
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-6">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            Updated: Dec 2026
          </span>
        </div>

        {/* Main Terms Card */}
        <article className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6 text-xs sm:text-base leading-relaxed">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
              <FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Platform Guidelines
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              Terms & Conditions
            </h1>
            <p className="opacity-90">
              Welcome to <strong>DOURISM</strong> (
              <strong>https://www.dourism.com</strong>). By browsing our travel guides, submitting a package inquiry, or applying as a partner, you agree to the following terms:
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                1. Informational Travel Content
              </h2>
              <p className="opacity-90">
                Temple darshan timings, aarti schedules, and seasonal recommendations published on our blog are curated for pilgrim convenience. Because festival days and local administration rules may alter timings, travelers are advised to reconfirm schedules prior to arrival.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                2. Custom Packages & Dual Pricing (INR & USD)
              </h2>
              <p className="opacity-90">
                Starting prices listed on destination pages and estimator summaries are indicative estimates in Indian Rupees (INR) with approximate US Dollar (USD) conversions based on current exchange rates. Final package quotes depend on travel dates, group size, accommodation category, and transport requirements confirmed over email or WhatsApp.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                3. Local Guides & Homestay Partners
              </h2>
              <p className="opacity-90">
                Submitting a guide or homestay registration form expresses interest in partnering with DOURISM. All listings undergo basic verification before being recommended to domestic or international travelers.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                4. Intellectual Property
              </h2>
              <p className="opacity-90">
                All original articles, branding, logos, and custom designs on dourism.com belong to DOURISM and may not be reproduced without written permission. For queries, email{" "}
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="underline font-semibold break-all"
                >
                  {COMPANY_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>

          {/* Quick Bottom Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              to="/privacy-policy"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Privacy Policy</span>
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>Contact Desk</span>
            </Link>
          </div>
        </article>
      </main>
    </Layout>
  );
}
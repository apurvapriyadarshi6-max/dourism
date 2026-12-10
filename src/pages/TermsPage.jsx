import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout, { COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "Terms & Conditions • DOURISM",
    description:
      "Terms and conditions for using DOURISM spiritual travel guides, yatra packages, local guide applications, and homestay listings.",
    canonicalPath: "/terms",
  });

  return (
    <Layout>
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/85 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <article className="glass-panel rounded-3xl p-6 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed">
          <h1 className="text-3xl font-bold">Terms & Conditions</h1>
          <p className="text-xs opacity-75">Last Updated: December 2026</p>

          <p>
            Welcome to <strong>DOURISM</strong> (https://dourism.com). By browsing our travel guides, submitting a package inquiry, or applying as a partner, you agree to the following terms:
          </p>

          <h2 className="text-xl font-bold pt-2">1. Informational Travel Content</h2>
          <p>
            Temple darshan timings, aarti schedules, and seasonal recommendations published on our blog are curated for pilgrim convenience. Because festival days and local administration rules may alter timings, travelers are advised to reconfirm schedules prior to arrival.
          </p>

          <h2 className="text-xl font-bold pt-2">2. Custom Packages & Pricing</h2>
          <p>
            Starting prices listed on destination pages are indicative per-person estimates. Final package quotes depend on travel dates, group size, accommodation category, and transport requirements confirmed over email or WhatsApp.
          </p>

          <h2 className="text-xl font-bold pt-2">3. Local Guides & Homestay Partners</h2>
          <p>
            Submitting a guide or homestay registration form expresses interest in partnering with DOURISM. All listings undergo basic verification before being recommended to travelers.
          </p>

          <h2 className="text-xl font-bold pt-2">4. Intellectual Property</h2>
          <p>
            All original articles, branding, logos, and custom designs on dourism.com belong to DOURISM and may not be reproduced without written permission. For queries, email{" "}
            <a href={`mailto:${COMPANY_EMAIL}`} className="underline font-semibold">
              {COMPANY_EMAIL}
            </a>
            .
          </p>
        </article>
      </main>
    </Layout>
  );
}
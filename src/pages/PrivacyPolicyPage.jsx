import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Mail, FileText } from "lucide-react";
import Layout, { COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "Privacy Policy • DOURISM (dourism.com)",
    description:
      "Read the Privacy Policy for DOURISM regarding visitor inquiries, cookies, Google Analytics, Google AdSense advertising, and data protection.",
    keywords:
      "DOURISM privacy policy, dourism.com privacy, Google AdSense cookies policy, traveler inquiry data protection",
    canonicalPath: "/privacy-policy",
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

        {/* Main Policy Card */}
        <article className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6 text-xs sm:text-base leading-relaxed">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Visitor Data & Transparency
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              Privacy Policy
            </h1>
            <p className="opacity-90">
              At <strong>DOURISM</strong> (accessible at{" "}
              <strong>https://www.dourism.com</strong>), protecting the privacy of our visitors, pilgrims, homestay hosts, and local guides is a top priority. This Privacy Policy outlines the types of information collected and how it is used.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                1. Information You Voluntarily Provide
              </h2>
              <p className="opacity-90">
                When you submit a travel package inquiry, apply as a local guide, or register a homestay property through our forms or direct email/WhatsApp links, you voluntarily share details such as your name, phone/WhatsApp number, city, and travel preferences. We use this information solely to respond to your request and coordinate your yatra or partnership.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                2. Log Files, Analytics & Preferences
              </h2>
              <p className="opacity-90">
                Like standard websites, dourism.com uses Google Analytics and server/hosting logs (such as browser type, device type, approximate region, referring pages, and timestamps) to improve mobile responsiveness, site speed, and user experience. Browser storage or cookies may also be used to remember language selection and currency display preferences.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-2">
              <h2 className="text-sm sm:text-xl font-bold">
                3. Cookies & Google AdSense
              </h2>
              <p className="opacity-90">
                DOURISM may display advertisements served by Google AdSense and third-party ad networks. Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user&apos;s prior visits to dourism.com or other websites on the internet.
              </p>
              <p className="opacity-90">
                Visitors may opt out of personalized advertising by visiting{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-semibold"
                >
                  Google Ads Settings
                </a>
                .
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-1.5">
              <h2 className="text-sm sm:text-xl font-bold">
                4. Third-Party Links
              </h2>
              <p className="opacity-90">
                Our website contains links to external services such as WhatsApp, email clients, and translation tools to facilitate direct communication and accessibility. We encourage users to review the privacy policies of any external platforms they interact with.
              </p>
            </section>

            <section className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-2">
              <h2 className="text-sm sm:text-xl font-bold">5. Contact Us</h2>
              <p className="opacity-90">
                If you have any questions about this Privacy Policy or wish to request deletion of your shared inquiry details, contact us at{" "}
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
            <a
              href={`mailto:${COMPANY_EMAIL}`}
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>Email Privacy Desk</span>
            </a>
            <Link
              to="/terms"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Terms & Conditions</span>
            </Link>
          </div>
        </article>
      </main>
    </Layout>
  );
}
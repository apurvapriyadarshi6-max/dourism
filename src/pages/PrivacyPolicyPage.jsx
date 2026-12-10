import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout, { COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "Privacy Policy • DOURISM (dourism.com)",
    description:
      "Read the Privacy Policy for DOURISM regarding visitor inquiries, cookies, Google AdSense advertising, and data protection.",
    canonicalPath: "/privacy-policy",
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
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-xs opacity-75">Last Updated: December 2026</p>

          <p>
            At <strong>DOURISM</strong> (accessible at <strong>https://dourism.com</strong>), protecting the privacy of our visitors, pilgrims, homestay hosts, and local guides is a top priority. This Privacy Policy outlines the types of information collected and how it is used.
          </p>

          <h2 className="text-xl font-bold pt-2">1. Information You Voluntarily Provide</h2>
          <p>
            When you submit a travel package inquiry, apply as a local guide, or register a homestay property through our forms, you voluntarily share details such as your name, phone/WhatsApp number, city, and travel preferences. We use this information solely to respond to your request and coordinate your yatra or partnership.
          </p>

          <h2 className="text-xl font-bold pt-2">2. Log Files & Analytics</h2>
          <p>
            Like standard websites, dourism.com uses hosting analytics and server logs (such as browser type, device type, referring pages, and timestamps) to improve mobile responsiveness, site speed, and user experience.
          </p>

          <h2 className="text-xl font-bold pt-2">3. Cookies & Google AdSense</h2>
          <p>
            DOURISM may display advertisements served by Google AdSense and third-party ad networks. Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user's prior visits to dourism.com or other websites on the internet.
          </p>
          <p>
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

          <h2 className="text-xl font-bold pt-2">4. Third-Party Links</h2>
          <p>
            Our website contains links to external services such as WhatsApp and email clients to facilitate direct communication. We encourage users to review the privacy policies of any external platforms they interact with.
          </p>

          <h2 className="text-xl font-bold pt-2">5. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy or wish to request deletion of your shared inquiry details, contact us at{" "}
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
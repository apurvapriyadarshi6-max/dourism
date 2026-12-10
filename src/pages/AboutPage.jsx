import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Home, ShieldCheck, Mail, Phone } from "lucide-react";
import Layout, { COMPANY_EMAIL, DISPLAY_PHONE } from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "About Us • DOURISM Spiritual Tourism & Homestay Network",
    description:
      "Learn about DOURISM's mission to connect pilgrims and cultural travelers with verified local guides and family homestays across Bihar and Uttar Pradesh.",
    canonicalPath: "/about",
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

        <section className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold">About DOURISM</h1>
          <p className="text-sm sm:text-base leading-relaxed opacity-90">
            <strong>DOURISM</strong> is a dedicated spiritual and cultural tourism initiative focused on the sacred heritage heartland of <strong>Bihar and Uttar Pradesh</strong>. Founded by <strong>Apurva Priyadarshi</strong> in Gaya, Bihar, DOURISM was built to solve a real challenge faced by pilgrims and families: finding trustworthy local guides, transparent darshan coordination, and clean, welcoming family homestays without middleman confusion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="glass-panel-strong rounded-2xl p-5 space-y-2">
              <Compass className="w-6 h-6" />
              <h2 className="font-bold text-base">Local Storytellers</h2>
              <p className="text-xs opacity-85 leading-relaxed">
                We empower knowledgeable local youths and heritage guides to share authentic history across Bodh Gaya, Gaya Ji, Rajgir, Kashi, Ayodhya, Prayagraj, and Vrindavan.
              </p>
            </div>

            <div className="glass-panel-strong rounded-2xl p-5 space-y-2">
              <Home className="w-6 h-6" />
              <h2 className="font-bold text-base">Verified Homestays</h2>
              <p className="text-xs opacity-85 leading-relaxed">
                We partner with local families near major temples and railway stations so travelers—especially senior citizens—enjoy a peaceful, home-like stay.
              </p>
            </div>

            <div className="glass-panel-strong rounded-2xl p-5 space-y-2">
              <ShieldCheck className="w-6 h-6" />
              <h2 className="font-bold text-base">Transparent Guidance</h2>
              <p className="text-xs opacity-85 leading-relaxed">
                Every itinerary, ritual schedule, and package estimate is communicated clearly with direct human support via WhatsApp and email.
              </p>
            </div>
          </div>

          <div className="glass-panel-strong rounded-2xl p-5 space-y-2 text-sm">
            <h2 className="font-bold text-base">Official Contact Details</h2>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email: {COMPANY_EMAIL}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> Phone / WhatsApp: {DISPLAY_PHONE}
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
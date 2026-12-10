import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Compass,
  Home,
  ShieldCheck,
  Mail,
  Phone,
  BookOpen,
} from "lucide-react";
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
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            Bihar & UP Network
          </span>
        </div>

        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              About DOURISM
            </h1>
            <p className="text-xs sm:text-base leading-relaxed opacity-90">
              <strong>DOURISM</strong> is a dedicated spiritual and cultural tourism initiative focused on the sacred heritage heartland of{" "}
              <strong>Bihar and Uttar Pradesh</strong>. Founded by{" "}
              <strong>Apurva Priyadarshi</strong> in Gaya, Bihar, DOURISM was built to solve a real challenge faced by pilgrims and families: finding trustworthy local guides, transparent darshan coordination, and clean, welcoming family homestays without middleman confusion.
            </p>
          </div>

          {/* 2-Column Compact Grid on Mobile, 3-Column on Desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 pt-1">
            <div className="glass-panel-strong rounded-xl sm:rounded-2xl p-3 sm:p-5 space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-2 md:block md:space-y-2">
                <Compass className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
                <h2 className="font-bold text-xs sm:text-base leading-snug">
                  Local Storytellers
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs opacity-85 leading-relaxed">
                Knowledgeable local youths and heritage guides sharing authentic history across Bodh Gaya, Gaya Ji, Rajgir, Kashi, Ayodhya, Prayagraj, and Vrindavan.
              </p>
            </div>

            <div className="glass-panel-strong rounded-xl sm:rounded-2xl p-3 sm:p-5 space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-2 md:block md:space-y-2">
                <Home className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
                <h2 className="font-bold text-xs sm:text-base leading-snug">
                  Verified Homestays
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs opacity-85 leading-relaxed">
                Partnering with local families near major temples and railway stations so travelers—especially senior citizens—enjoy a peaceful, home-like stay.
              </p>
            </div>

            <div className="col-span-2 md:col-span-1 glass-panel-strong rounded-xl sm:rounded-2xl p-3 sm:p-5 space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-2 md:block md:space-y-2">
                <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
                <h2 className="font-bold text-xs sm:text-base leading-snug">
                  Transparent Guidance
                </h2>
              </div>
              <p className="text-[11px] sm:text-xs opacity-85 leading-relaxed">
                Every itinerary, ritual schedule, and package estimate is communicated clearly with direct human support via WhatsApp and email.
              </p>
            </div>
          </div>

          {/* Official Contact Details */}
          <div className="glass-panel-strong rounded-xl sm:rounded-2xl p-3.5 sm:p-5 space-y-2 text-xs sm:text-sm">
            <h2 className="font-bold text-sm sm:text-base">
              Official Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="flex items-center gap-2 hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" /> {COMPANY_EMAIL}
              </a>
              <a
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" /> {DISPLAY_PHONE}
              </a>
            </div>
          </div>

          {/* Quick Internal Links for Mobile Navigation & SEO */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <Link
              to="/homestays"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Homestays</span>
            </Link>
            <Link
              to="/guides"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>Guides</span>
            </Link>
            <Link
              to="/blog"
              className="px-3 py-2.5 rounded-xl bg-white/85 hover:bg-white transition text-center font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Blog</span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Compass } from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";
import {
  formatDualPrice,
  parseINR,
  useLiveUsdRate,
} from "../utils/currency";

export default function JoinGuidePage() {
  const usdRate = useLiveUsdRate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [languages, setLanguages] = useState("");
  const [availability, setAvailability] = useState("Part-Time / Weekends");
  const [expectedFee, setExpectedFee] = useState("");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "Join as a Verified Local Guide in Bihar & UP • DOURISM",
    description:
      "Apply to become a part-time or full-time local spiritual & heritage guide with DOURISM in Bodh Gaya, Gaya Ji, Rajgir, Varanasi, Ayodhya, Prayagraj, and Mathura.",
    canonicalPath: "/join-guide",
  });

  const formattedFee = useMemo(() => {
    const numeric = parseINR(expectedFee);
    if (!numeric) return expectedFee;
    return formatDualPrice(numeric, { compact: true, rate: usdRate });
  }, [expectedFee, usdRate]);

  const buildMessage = () =>
    `Namaste DOURISM!\nI want to join as a Local / Part-Time Guide.\n\nName: ${name}\nPhone: ${phone}\nCity & State: ${city}\nLanguages Spoken: ${languages}\nAvailability: ${availability}${
      expectedFee ? `\nExpected Half/Full-Day Fee: ${formattedFee}` : ""
    }\nLocal Knowledge & Experience: ${experience}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Local Guide Application - ${name || "Applicant"}`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessage())}`;
  };

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        buildMessage()
      )}`,
      "_blank"
    );
  };

  return (
    <Layout backgroundImage="/images/varansai.png">
      <main className="max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            Flexible Shifts
          </span>
        </div>

        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
              <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> DOURISM Partner Program
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              Join as a Local / Part-Time Guide
            </h1>
            <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
              Know the sacred history, temples, and hidden stories of Bodh Gaya, Gaya Ji, Rajgir, Varanasi, Ayodhya, Prayagraj, or Mathura? Apply below to guide Indian & international pilgrims part-time or full-time.
            </p>
          </div>

          <form onSubmit={sendMail} className="space-y-2.5 sm:space-y-4">
            {/* Side-by-side Full Name & Phone on Mobile */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />
            </div>

            {/* Side-by-side City & Languages on Mobile */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <input
                type="text"
                required
                placeholder="City & State (Gaya, Bihar) *"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />
              <input
                type="text"
                placeholder="Languages (Hindi, English...)"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />
            </div>

            {/* Side-by-side Availability & Expected Fee on Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 items-start">
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none font-medium"
              >
                <option value="Part-Time / Weekends">Availability: Part-Time / Weekends</option>
                <option value="Full-Time">Availability: Full-Time</option>
                <option value="Festival & Peak Seasons Only">Availability: Festival & Peak Seasons Only</option>
              </select>

              <div className="space-y-1">
                <input
                  type="text"
                  placeholder="Expected Fee (e.g. ₹800/half-day)"
                  value={expectedFee}
                  onChange={(e) => setExpectedFee(e.target.value)}
                  className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
                />
                {parseINR(expectedFee) > 0 && (
                  <p className="text-[10px] sm:text-xs font-semibold opacity-80 px-1">
                    International rate: {formattedFee}
                  </p>
                )}
              </div>
            </div>

            <textarea
              rows="3"
              required
              placeholder="Tell us which temples/places you know well and any prior guiding experience..."
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full glass-panel-strong rounded-xl p-3.5 sm:p-4 text-xs sm:text-base outline-none"
            />

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4 pt-1 sm:pt-2">
              <button
                type="submit"
                className="py-2.5 sm:py-3.5 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-white/90 hover:bg-white transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-sm sm:flex-1"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Apply via Mail</span>
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="py-2.5 sm:py-3.5 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-[#8AE4D0]/90 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:flex-1"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>WhatsApp</span>
              </button>
            </div>
          </form>
        </section>
      </main>
    </Layout>
  );
}
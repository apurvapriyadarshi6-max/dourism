import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Compass } from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";

export default function JoinGuidePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [languages, setLanguages] = useState("");
  const [availability, setAvailability] = useState("Part-Time / Weekends");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const buildMessage = () =>
    `Namaste DOURISM!\nI want to join as a Local / Part-Time Guide.\n\nName: ${name}\nPhone: ${phone}\nCity & State: ${city}\nLanguages Spoken: ${languages}\nAvailability: ${availability}\nLocal Knowledge & Experience: ${experience}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Local Guide Application - ${name || "Applicant"}`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`,
      "_blank"
    );
  };

  return (
    <Layout backgroundImage="/images/varansai.png">
      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/85 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <section className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/65">
              <Compass className="w-3.5 h-3.5" /> DOURISM Partner Program
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Join as a Local / Part-Time Guide
            </h1>
            <p className="text-sm opacity-85 leading-relaxed">
              Know the sacred history, temples, and hidden stories of Bodh Gaya, Gaya Ji, Rajgir, Varanasi, Ayodhya, Prayagraj, or Mathura? Apply below to guide pilgrims part-time or full-time.
            </p>
          </div>

          <form onSubmit={sendMail} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your City & State (e.g. Gaya, Bihar) *"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
              <input
                type="text"
                placeholder="Languages Spoken (e.g. Hindi, English, Bhojpuri)"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
            </div>

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none font-medium"
            >
              <option value="Part-Time / Weekends">Availability: Part-Time / Weekends</option>
              <option value="Full-Time">Availability: Full-Time</option>
              <option value="Festival & Peak Seasons Only">Availability: Festival & Peak Seasons Only</option>
            </select>

            <textarea
              rows="4"
              required
              placeholder="Tell us which temples/places you know well and any prior guiding experience..."
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full glass-panel-strong rounded-xl p-4 outline-none"
            />

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="submit"
                className="flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-semibold bg-white/90 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4" /> Send Application via Mail
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-semibold bg-[#8AE4D0]/90 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Send via WhatsApp
              </button>
            </div>
          </form>
        </section>
      </main>
    </Layout>
  );
}
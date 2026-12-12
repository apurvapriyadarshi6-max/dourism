import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import Layout, {
  WHATSAPP_NUMBER,
  DISPLAY_PHONE,
  COMPANY_EMAIL,
} from "../components/Layout";
import { usePageSEO } from "../utils/seo";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const contactSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact DOURISM",
      url: "https://www.dourism.com/contact",
      mainEntity: {
        "@type": "TravelAgency",
        name: "DOURISM",
        url: "https://www.dourism.com",
        telephone: `+${WHATSAPP_NUMBER}`,
        email: COMPANY_EMAIL,
      },
    }),
    []
  );

  usePageSEO({
    title: "Contact Us • DOURISM Bihar & UP Spiritual Tours",
    description:
      "Get in touch with DOURISM via WhatsApp, phone, or email for custom spiritual yatra packages, local guides, and family homestays across Bihar and Uttar Pradesh.",
    keywords:
      "contact DOURISM, dourism.com contact, Bihar UP yatra inquiry, WhatsApp travel desk DOURISM",
    canonicalPath: "/contact",
    ogImage: "https://www.dourism.com/images/logo.png",
    schema: contactSchema,
  });

  const buildMessage = () =>
    `Namaste DOURISM!\n\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nMessage: ${message}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Contact Inquiry - ${name || "Visitor"}`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessage())}`;
  };

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        buildMessage()
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Layout backgroundImage="/images/ram mandir.png">
      <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            24×7 Yatra Desk
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6">
          {/* Direct Contact Info Card (Compact 2-Col Pills on Mobile) */}
          <section className="md:col-span-2 glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col justify-between space-y-4 sm:space-y-6">
            <div className="space-y-1.5 sm:space-y-3">
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                Contact DOURISM
              </h1>
              <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
                Have questions about Bihar & Uttar Pradesh spiritual tours, custom family yatras, or group bookings? Reach out anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold">
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="glass-panel-strong p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-3 hover:bg-white/90 transition min-w-0"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-xs opacity-70 font-normal">
                    Email Us
                  </div>
                  <div className="break-all">{COMPANY_EMAIL}</div>
                </div>
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="glass-panel-strong p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-2 sm:gap-3 hover:bg-white/90 transition min-w-0"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-xs opacity-70 font-normal">
                    Call / WhatsApp
                  </div>
                  <div className="truncate">{DISPLAY_PHONE}</div>
                </div>
              </a>
            </div>
          </section>

          {/* Inquiry Form Card */}
          <section className="md:col-span-3 glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-8 space-y-3 sm:space-y-4">
            <h2 className="text-lg sm:text-2xl font-bold">Send Us a Message</h2>

            <form onSubmit={sendMail} className="space-y-2.5 sm:space-y-4">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />

              {/* Side-by-side Phone & City on Mobile to save vertical height */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
                />
                <input
                  type="text"
                  placeholder="Your City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
                />
              </div>

              <textarea
                rows="3"
                required
                placeholder="Write your travel inquiry or message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full glass-panel-strong rounded-xl p-3.5 sm:p-4 text-xs sm:text-base outline-none"
              />

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 pt-1">
                <button
                  type="submit"
                  className="py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-semibold text-xs sm:text-sm bg-white/90 hover:bg-white transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-sm sm:flex-1"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Send via Mail</span>
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-semibold text-xs sm:text-sm bg-[#8AE4D0]/90 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:flex-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>Send WhatsApp</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </Layout>
  );
}
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Phone } from "lucide-react";
import Layout, {
  WHATSAPP_NUMBER,
  DISPLAY_PHONE,
  COMPANY_EMAIL,
} from "../components/Layout";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const buildMessage = () =>
    `Namaste DOURISM!\n\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nMessage: ${message}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Contact Inquiry - ${name || "Visitor"}`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`,
      "_blank"
    );
  };

  return (
    <Layout backgroundImage="/images/ram mandir.png">
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 glass-panel-strong px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/85 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Direct Contact Info Card */}
          <section className="md:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl font-bold">Contact DOURISM</h1>
              <p className="text-sm opacity-85 leading-relaxed">
                Have questions about Bihar & Uttar Pradesh spiritual tours, custom family yatras, or group bookings? Reach out anytime.
              </p>
            </div>

            <div className="space-y-4 text-sm font-semibold">
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="glass-panel-strong p-4 rounded-2xl flex items-center gap-3 hover:bg-white/90 transition"
              >
                <Mail className="w-5 h-5 shrink-0" />
                <div>
                  <div className="text-xs opacity-70 font-normal">Email Us</div>
                  <div>{COMPANY_EMAIL}</div>
                </div>
              </a>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="glass-panel-strong p-4 rounded-2xl flex items-center gap-3 hover:bg-white/90 transition"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <div>
                  <div className="text-xs opacity-70 font-normal">Call / WhatsApp</div>
                  <div>{DISPLAY_PHONE}</div>
                </div>
              </a>
            </div>
          </section>

          {/* Inquiry Form Card */}
          <section className="md:col-span-3 glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold">Send Us a Message</h2>

            <form onSubmit={sendMail} className="space-y-4">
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
                placeholder="Your Phone / WhatsApp Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
              <input
                type="text"
                placeholder="Your City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
              <textarea
                rows="4"
                required
                placeholder="Write your travel inquiry or message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full glass-panel-strong rounded-xl p-4 outline-none"
              />

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 min-w-[170px] py-3 px-4 rounded-xl font-semibold text-sm bg-white/90 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Mail className="w-4 h-4" /> Send via Mail
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="flex-1 min-w-[170px] py-3 px-4 rounded-xl font-semibold text-sm bg-[#8AE4D0]/90 hover:bg-[#8AE4D0] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" /> Send via WhatsApp
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </Layout>
  );
}
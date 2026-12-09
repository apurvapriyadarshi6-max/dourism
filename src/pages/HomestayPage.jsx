import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Home } from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";

export default function HomestayPage() {
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [rooms, setRooms] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const buildMessage = () =>
    `Namaste DOURISM!\nI want to rent my home as a Homestay.\n\nOwner Name: ${ownerName}\nPhone: ${phone}\nProperty Location / City: ${location}\nAvailable Rooms: ${rooms}\nExpected Per-Night Tariff: ${expectedPrice}\nAmenities & Distance from Temple/Station: ${details}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Homestay Partner Request - ${location || "Property"}`;
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const sendWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`,
      "_blank"
    );
  };

  return (
    <Layout backgroundImage="/images/bodhgaya 2.jpg">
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
              <Home className="w-3.5 h-3.5" /> DOURISM Homestay Host
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Rent Your Home as a Homestay
            </h1>
            <p className="text-sm opacity-85 leading-relaxed">
              Have clean spare rooms or a family home near sacred destinations in Bihar or Uttar Pradesh? Partner with DOURISM to host verified spiritual travelers.
            </p>
          </div>

          <form onSubmit={sendMail} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Property Owner Name *"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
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

            <input
              type="text"
              required
              placeholder="Property City & Locality (e.g. Near Vishnupad, Gaya) *"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Number of Rooms Available (e.g. 3 Rooms)"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
              <input
                type="text"
                placeholder="Expected Price per Night (e.g. ₹1,200/night)"
                value={expectedPrice}
                onChange={(e) => setExpectedPrice(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-4 py-3 outline-none"
              />
            </div>

            <textarea
              rows="4"
              required
              placeholder="Describe facilities (AC/Non-AC, attached washroom, home-cooked meals, parking, distance from temple/station)..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full glass-panel-strong rounded-xl p-4 outline-none"
            />

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="submit"
                className="flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-semibold bg-white/90 hover:bg-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4" /> Submit Property via Mail
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="flex-1 min-w-[200px] py-3.5 px-5 rounded-xl font-semibold bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Submit via WhatsApp
              </button>
            </div>
          </form>
        </section>
      </main>
    </Layout>
  );
}
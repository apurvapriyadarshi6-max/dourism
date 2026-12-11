import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MessageCircle, Home } from "lucide-react";
import Layout, { WHATSAPP_NUMBER, COMPANY_EMAIL } from "../components/Layout";
import { usePageSEO } from "../utils/seo";
import {
  formatDualPrice,
  parseINR,
  useLiveUsdRate,
} from "../utils/currency";

export default function HomestayPage() {
  const usdRate = useLiveUsdRate();
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [rooms, setRooms] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  usePageSEO({
    title: "List Your Home as a Pilgrim Homestay in Bihar & UP • DOURISM",
    description:
      "Partner with DOURISM to rent your spare rooms or family home near sacred temples in Bihar and Uttar Pradesh to verified spiritual travelers with zero listing fee.",
    canonicalPath: "/list-homestay",
  });

  const formattedTariff = useMemo(() => {
    const numeric = parseINR(expectedPrice);
    if (!numeric) return expectedPrice;
    return formatDualPrice(numeric, { compact: true, rate: usdRate });
  }, [expectedPrice, usdRate]);

  const buildMessage = () =>
    `Namaste DOURISM!\nI want to rent my home as a Homestay.\n\nOwner Name: ${ownerName}\nPhone: ${phone}\nProperty Location / City: ${location}\nAvailable Rooms: ${rooms}\nExpected Per-Night Tariff: ${formattedTariff || expectedPrice}\nAmenities & Distance from Temple/Station: ${details}`;

  const sendMail = (e) => {
    e.preventDefault();
    const subject = `DOURISM Homestay Partner Request - ${location || "Property"}`;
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
    <Layout backgroundImage="/images/bodhgaya 2.jpg">
      <main className="max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-10 space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 glass-panel-strong px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm hover:bg-white/85 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Back to Home
          </Link>
          <span className="text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full glass-panel">
            Zero Listing Fee
          </span>
        </div>

        <section className="glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-10 space-y-4 sm:space-y-6">
          <div className="space-y-1.5 sm:space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/65">
              <Home className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> DOURISM Homestay Host
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              Rent Your Home as a Homestay
            </h1>
            <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
              Have clean spare rooms or a family home near sacred destinations in Bihar or Uttar Pradesh? Partner with DOURISM to host verified Indian & international spiritual travelers.
            </p>
          </div>

          <form onSubmit={sendMail} className="space-y-2.5 sm:space-y-4">
            {/* Side-by-side Owner Name & Phone on Mobile */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              <input
                type="text"
                required
                placeholder="Owner Name *"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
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

            <input
              type="text"
              required
              placeholder="City & Locality (e.g. Near Vishnupad, Gaya) *"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
            />

            {/* Side-by-side Rooms & Expected Tariff on Mobile */}
            <div className="grid grid-cols-2 gap-2 sm:gap-4 items-start">
              <input
                type="text"
                placeholder="Rooms (e.g. 3 Rooms)"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
              />
              <div className="space-y-1">
                <input
                  type="text"
                  placeholder="Tariff (e.g. ₹1,200/night)"
                  value={expectedPrice}
                  onChange={(e) => setExpectedPrice(e.target.value)}
                  className="w-full glass-panel-strong rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-base outline-none"
                />
                {parseINR(expectedPrice) > 0 && (
                  <p className="text-[10px] sm:text-xs font-semibold opacity-80 px-1">
                    International rate: {formattedTariff} / night
                  </p>
                )}
              </div>
            </div>

            <textarea
              rows="3"
              required
              placeholder="Facilities (AC/Non-AC, attached bath, satvik meals, parking, distance from temple/station)..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full glass-panel-strong rounded-xl p-3.5 sm:p-4 text-xs sm:text-base outline-none"
            />

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4 pt-1 sm:pt-2">
              <button
                type="submit"
                className="py-2.5 sm:py-3.5 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-white/90 hover:bg-white transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer shadow-sm sm:flex-1"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Submit Mail</span>
              </button>
              <button
                type="button"
                onClick={sendWhatsApp}
                className="py-2.5 sm:py-3.5 px-3 sm:px-5 rounded-xl font-semibold text-xs sm:text-base bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer sm:flex-1"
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
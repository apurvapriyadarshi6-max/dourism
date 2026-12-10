import { useState, useMemo } from "react";
import { DESTINATIONS } from "../data/destinations";
import { WHATSAPP_NUMBER } from "./Layout";
import {
  Calculator,
  Check,
  Users,
  Home,
  Calendar,
  MapPin,
  MessageCircle,
  Sparkles,
  RotateCcw,
} from "lucide-react";

const STAY_TIERS = [
  {
    id: "homestay",
    label: "Family Homestay",
    sub: "Clean home stay • Ideal for families",
    multiplier: 1.0,
    badge: "Most Loved",
  },
  {
    id: "comfort",
    label: "Comfort Hotel (3★)",
    sub: "AC rooms • Near temple corridor",
    multiplier: 1.35,
    badge: null,
  },
  {
    id: "premium",
    label: "Premium Heritage",
    sub: "Boutique stay • Priority VIP assistance",
    multiplier: 1.8,
    badge: null,
  },
];

// Recommended base days per destination
const DESTINATION_DAYS = {
  "bodh-gaya": 1.5,
  "gaya-ji": 1,
  "rajgir-nalanda": 1,
  "vaishali-kesaria": 1,
  varanasi: 2,
  ayodhya: 1.5,
  prayagraj: 1,
  "mathura-vrindavan": 2,
};

export default function YatraEstimator() {
  const [selectedIds, setSelectedIds] = useState(["varanasi", "ayodhya"]);
  const [travelers, setTravelers] = useState(4);
  const [stayTierId, setStayTierId] = useState("homestay");
  const [includeCab, setIncludeCab] = useState(true);
  const [includeGuide, setIncludeGuide] = useState(true);

  const toggleDestination = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedPlaces = useMemo(
    () => DESTINATIONS.filter((d) => selectedIds.includes(d.id)),
    [selectedIds]
  );

  const activeStay = useMemo(
    () => STAY_TIERS.find((t) => t.id === stayTierId) || STAY_TIERS[0],
    [stayTierId]
  );

  const estimate = useMemo(() => {
    if (selectedPlaces.length === 0) {
      return {
        days: 0,
        nights: 0,
        perPerson: 0,
        total: 0,
        groupDiscountPercent: 0,
        hasInterstate: false,
      };
    }

    // 1. Parse starting package price from each selected destination
    const basePerPersonSum = selectedPlaces.reduce((sum, place) => {
      const numericPrice = Number(
        String(place.packages?.[0]?.price || "2500").replace(/[^\d]/g, "")
      );
      return sum + (numericPrice || 2500);
    }, 0);

    // 2. Calculate recommended days (plus 1 transit buffer if combining Bihar + UP)
    const statesCovered = new Set(selectedPlaces.map((p) => p.state));
    const hasInterstate = statesCovered.size > 1;
    const rawDays = selectedPlaces.reduce(
      (sum, place) => sum + (DESTINATION_DAYS[place.id] || 1.5),
      0
    );
    const days = Math.max(1, Math.ceil(rawDays + (hasInterstate ? 0.5 : 0)));
    const nights = Math.max(0, days - 1);

    // 3. Apply stay multiplier + optional private cab / guide adjustments
    let adjustedPerPerson = basePerPersonSum * activeStay.multiplier;

    if (!includeCab) {
      adjustedPerPerson *= 0.78; // Sightseeing-only without dedicated inter-city cab
    }
    if (!includeGuide) {
      adjustedPerPerson *= 0.88; // Self-guided option
    }

    // 4. Group size efficiency (shared cab & family room savings for 4+ travelers)
    let groupDiscountPercent = 0;
    if (travelers >= 6) groupDiscountPercent = 12;
    else if (travelers >= 4) groupDiscountPercent = 7;

    const discountedPerPerson = Math.round(
      (adjustedPerPerson * (1 - groupDiscountPercent / 100)) / 50
    ) * 50;

    const total = discountedPerPerson * travelers;

    return {
      days,
      nights,
      perPerson: discountedPerPerson,
      total,
      groupDiscountPercent,
      hasInterstate,
    };
  }, [selectedPlaces, activeStay, includeCab, includeGuide, travelers]);

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSendWhatsAppQuote = () => {
    if (selectedPlaces.length === 0) return;

    const placeNames = selectedPlaces.map((p) => p.name).join(" → ");
    const message = [
      "Namaste DOURISM! 🙏",
      "I used the Yatra Cost Estimator on dourism.com. Please share a custom quote:",
      "",
      `• Destinations: ${placeNames}`,
      `• Duration: ${estimate.days} Days / ${estimate.nights} Nights`,
      `• Travelers: ${travelers} ${travelers === 1 ? "Person" : "People"}`,
      `• Stay Preference: ${activeStay.label}`,
      `• Private AC Cab: ${includeCab ? "Yes" : "No"}`,
      `• Verified Local Guide: ${includeGuide ? "Yes" : "No"}`,
      `• Estimated Budget: ~${formatINR(estimate.perPerson)} / person (Total ~${formatINR(estimate.total)})`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section
      id="yatra-estimator"
      className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/60">
            <Calculator className="w-3.5 h-3.5" /> Instant Yatra Planner
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Custom Yatra Cost & Day Estimator
          </h2>
          <p className="text-xs sm:text-sm opacity-85">
            Select one or multiple sacred destinations across Bihar & UP to get an instant duration and budget estimate.
          </p>
        </div>

        {selectedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl glass-panel-strong hover:bg-white/80 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Selection
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Multi-Select Destinations */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> 1. Choose Sacred Destinations
              </label>
              <span className="text-xs font-semibold opacity-75">
                {selectedIds.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DESTINATIONS.map((place) => {
                const isSelected = selectedIds.includes(place.id);
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => toggleDestination(place.id)}
                    className={`p-3.5 rounded-2xl text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? "bg-white shadow-sm ring-2 ring-[#4A4A4A]/30"
                        : "glass-panel-strong hover:bg-white/75 opacity-90"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">
                        {place.name}
                      </div>
                      <div className="text-[11px] opacity-75">
                        {place.state} • {place.packages?.[0]?.price}
                      </div>
                    </div>

                    <span
                      className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center transition ${
                        isSelected
                          ? "bg-[#9EE5B5] text-[#222222]"
                          : "bg-white/60 text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Group Size */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="traveler-slider"
                className="text-sm font-bold flex items-center gap-1.5"
              >
                <Users className="w-4 h-4" /> 2. Number of Pilgrims
              </label>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/75">
                {travelers} {travelers === 1 ? "Pilgrim" : "Pilgrims"}
                {estimate.groupDiscountPercent > 0 &&
                  ` (${estimate.groupDiscountPercent}% Group Savings)`}
              </span>
            </div>

            <div className="glass-panel-strong rounded-2xl p-4 space-y-2">
              <input
                id="traveler-slider"
                type="range"
                min="1"
                max="15"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full accent-[#4A4A4A] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-medium opacity-70">
                <span>1 (Solo)</span>
                <span>4 (Family)</span>
                <span>8 (Joint Family)</span>
                <span>15 (Group Yatra)</span>
              </div>
            </div>
          </div>

          {/* Step 3: Stay Preference & Add-ons */}
          <div className="space-y-2.5">
            <label className="text-sm font-bold flex items-center gap-1.5">
              <Home className="w-4 h-4" /> 3. Stay Comfort & Inclusions
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {STAY_TIERS.map((tier) => {
                const isSelected = stayTierId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setStayTierId(tier.id)}
                    className={`p-3.5 rounded-2xl text-left transition flex flex-col justify-between space-y-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-white shadow-sm ring-2 ring-[#4A4A4A]/30"
                        : "glass-panel-strong hover:bg-white/75 opacity-90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold">{tier.label}</span>
                      {tier.badge && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#9EE5B5]/70">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] opacity-75 leading-snug">
                      {tier.sub}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Cab & Guide Toggles */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIncludeCab((v) => !v)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 cursor-pointer ${
                  includeCab
                    ? "bg-white shadow-sm"
                    : "glass-panel-strong opacity-75"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center ${
                    includeCab ? "bg-[#9EE5B5]" : "bg-white/60"
                  }`}
                >
                  {includeCab && <Check className="w-3 h-3" />}
                </span>
                Private AC Cab Included
              </button>

              <button
                type="button"
                onClick={() => setIncludeGuide((v) => !v)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 cursor-pointer ${
                  includeGuide
                    ? "bg-white shadow-sm"
                    : "glass-panel-strong opacity-75"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center ${
                    includeGuide ? "bg-[#9EE5B5]" : "bg-white/60"
                  }`}
                >
                  {includeGuide && <Check className="w-3 h-3" />}
                </span>
                Verified Local Guide Included
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Estimate Card (5 Cols) */}
        <div className="lg:col-span-5 glass-panel-strong rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Live Yatra Summary
            </span>
            {estimate.hasInterstate && (
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#8AE4D0]/70">
                Bihar + UP Circuit
              </span>
            )}
          </div>

          {selectedPlaces.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-base font-bold">No destinations selected yet</p>
              <p className="text-xs opacity-80">
                Tap one or more sacred places on the left to calculate days and estimated package cost.
              </p>
            </div>
          ) : (
            <>
              {/* Route Pills */}
              <div className="flex flex-wrap gap-1.5">
                {selectedPlaces.map((place) => (
                  <span
                    key={place.id}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80"
                  >
                    {place.name}
                  </span>
                ))}
              </div>

              {/* Duration & Price Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-white/70 p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold opacity-75 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Recommended Duration
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold">
                    {estimate.days} {estimate.days === 1 ? "Day" : "Days"}
                  </div>
                  <div className="text-[11px] opacity-75">
                    {estimate.nights}{" "}
                    {estimate.nights === 1 ? "Night" : "Nights"} Stay
                  </div>
                </div>

                <div className="rounded-2xl bg-white/70 p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold opacity-75">
                    Per Person Estimate
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold">
                    {formatINR(estimate.perPerson)}
                  </div>
                  <div className="text-[11px] opacity-75">
                    {activeStay.label}
                  </div>
                </div>
              </div>

              {/* Total Group Estimate */}
              <div className="rounded-2xl bg-white/85 p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold opacity-75">
                    Estimated Total ({travelers}{" "}
                    {travelers === 1 ? "Traveler" : "Travelers"})
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold">
                    {formatINR(estimate.total)}
                  </div>
                </div>
                {estimate.groupDiscountPercent > 0 && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#9EE5B5]">
                    Saved {estimate.groupDiscountPercent}%
                  </span>
                )}
              </div>

              <p className="text-[11px] opacity-75 leading-relaxed">
                *Indicative package estimate including accommodation, local temple coordination, and selected add-ons. Final fare depends on exact travel dates and pickup city.
              </p>

              <button
                type="button"
                onClick={handleSendWhatsAppQuote}
                className="w-full py-3.5 px-5 rounded-xl font-bold text-sm bg-[#9EE5B5]/90 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" /> Get Exact Quote on WhatsApp
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
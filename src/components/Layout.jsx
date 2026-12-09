import { Link } from "react-router-dom";
import { Mail, Phone, Compass, Home, MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "919234949178";
export const DISPLAY_PHONE = "+91 92349 49178";
export const COMPANY_EMAIL = "apurva.explore@gmail.com";

export function SacredMandalaSVG({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="75" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="28" stroke="currentColor" strokeWidth="1.5" />

      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 30} 200 200)`}>
          <path
            d="M200 12 C218 48 218 82 200 118 C182 82 182 48 200 12 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="200" cy="25" r="3" fill="currentColor" />
        </g>
      ))}

      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45} 200 200)`}>
          <path
            d="M200 82 C222 115 222 145 200 172 C178 145 178 115 200 82 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>
      ))}
    </svg>
  );
}

export default function Layout({ children, backgroundImage = null }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-[#4A4A4A]">
      {/* Fixed Sacred Mandala Watermarks */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <SacredMandalaSVG className="w-[540px] h-[540px] text-white/45 absolute -top-32 -left-32 animate-mandala" />
        <SacredMandalaSVG className="w-[620px] h-[620px] text-white/35 absolute -bottom-40 -right-40 animate-mandala-reverse" />
      </div>

      {/* Dynamic Page Background + Pastel Translucent Veil */}
      {backgroundImage && (
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url("${backgroundImage}")` }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,232,243,0.72), rgba(194,245,249,0.76), rgba(158,229,181,0.72), rgba(245,247,220,0.82))",
              backdropFilter: "blur(6px)",
            }}
          />
          <SacredMandalaSVG className="w-[460px] h-[460px] text-white/30 absolute top-12 right-8 animate-mandala pointer-events-none" />
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-30 glass-panel px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="DOURISM Logo"
            className="h-12 w-auto object-contain rounded-lg"
          />
          <span className="text-2xl font-bold tracking-widest text-[#4A4A4A]">
            DOURISM
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hidden sm:inline-block text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full bg-white/55 hover:bg-white/80 transition"
          >
            Destinations
          </Link>
          <Link
            to="/contact"
            className="text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full bg-white/80 hover:bg-white transition"
          >
            Contact Us
          </Link>
        </div>
      </header>

      {/* Active Route Content */}
      <div className="flex-grow">{children}</div>

      {/* Footer with Links to Separate Form Pages */}
      <footer className="mt-16 glass-panel border-t border-white/70">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/images/logo.png"
                alt="DOURISM Logo"
                className="h-9 w-auto object-contain rounded-md"
              />
              <span className="text-xl font-bold tracking-widest">DOURISM</span>
            </Link>
            <p className="text-sm opacity-85 leading-relaxed">
              Curating soulful spiritual journeys across Bihar and Uttar Pradesh with trusted local hospitality.
            </p>
            <div className="space-y-1.5 pt-1 text-sm font-medium">
              <a href={`mailto:${COMPANY_EMAIL}`} className="flex items-center gap-2 hover:underline">
                <Mail className="w-4 h-4" /> {COMPANY_EMAIL}
              </a>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center gap-2 hover:underline">
                <Phone className="w-4 h-4" /> {DISPLAY_PHONE}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold uppercase tracking-wider">Partner With Us</h3>
            <p className="text-xs opacity-80">
              Earn by sharing your local heritage or welcoming travelers to your home.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <Link
                to="/join-guide"
                className="glass-panel-strong px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition"
              >
                <Compass className="w-4 h-4 shrink-0" />
                Join as a Local / Part-Time Guide
              </Link>

              <Link
                to="/list-homestay"
                className="glass-panel-strong px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition"
              >
                <Home className="w-4 h-4 shrink-0" />
                Rent Your Home as a Homestay
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold uppercase tracking-wider">Need Assistance?</h3>
            <p className="text-xs opacity-80">
              Reach our travel desk directly via Mail, WhatsApp, or our dedicated contact page.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <Link
                to="/contact"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/85 hover:bg-white transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Mail className="w-4 h-4" /> Contact Us Page
              </Link>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Namaste DOURISM! I have a travel inquiry.")}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#9EE5B5]/85 hover:bg-[#9EE5B5] transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp ({DISPLAY_PHONE})
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/50 py-4 text-center text-xs opacity-75">
          © {new Date().getFullYear()} DOURISM • Bihar & Uttar Pradesh Spiritual Tourism
        </div>
      </footer>
    </div>
  );
}
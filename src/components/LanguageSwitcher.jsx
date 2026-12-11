import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "zh-CN", label: "中文 (Chinese)" },
  { code: "fr", label: "Français (French)" },
  { code: "ja", label: "日本語 (Japanese)" },
  { code: "th", label: "ไทย (Thai)" },
  { code: "ko", label: "한국어 (Korean)" },
  { code: "de", label: "Deutsch (German)" },
  { code: "es", label: "Español (Spanish)" },
];

export default function LanguageSwitcher() {
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    // Check existing googtrans cookie
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
    if (match && match[1]) {
      setSelectedLang(match[1]);
    }

    // Initialize Google Translate hidden element once
    window.googleTranslateElementInit = () => {
      if (
        window.google &&
        window.google.translate &&
        !document.getElementById("google_translate_element")?.hasChildNodes()
      ) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: LANGUAGES.map((l) => l.code).join(","),
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  const handleLanguageChange = (langCode) => {
    setSelectedLang(langCode);

    // Update Google Translate cookie
    if (langCode === "en") {
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname}`;
    } else {
      document.cookie = `googtrans=/en/${langCode}; path=/`;
      document.cookie = `googtrans=/en/${langCode}; path=/; domain=.${window.location.hostname}`;
    }

    // Trigger hidden Google select element if mounted
    const googleSelect = document.querySelector(".goog-te-combo");
    if (googleSelect) {
      googleSelect.value = langCode === "en" ? "" : langCode;
      googleSelect.dispatchEvent(new Event("change"));
      if (langCode === "en") {
        window.location.reload();
      }
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="relative inline-flex items-center">
      {/* Hidden Google Translate mount point */}
      <div id="google_translate_element" className="hidden" aria-hidden="true" />

      <div className="glass-panel-strong rounded-xl px-2 py-1.5 sm:px-2.5 sm:py-1.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold">
        <Globe className="w-3.5 h-3.5 opacity-75 shrink-0" />
        <select
          aria-label="Change Language"
          value={selectedLang}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-transparent outline-none cursor-pointer font-semibold pr-0.5 max-w-[78px] sm:max-w-none"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code} className="text-[#222222] bg-white">
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
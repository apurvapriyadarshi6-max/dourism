import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "zh-CN", label: "中文" },
  { code: "fr", label: "Français" },
  { code: "ja", label: "日本語" },
  { code: "th", label: "ไทย" },
  { code: "ko", label: "한국어" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
];

function getSavedLanguage() {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  if (match && match[1]) {
    const code = decodeURIComponent(match[1]);
    return LANGUAGES.some((l) => l.code === code) ? code : "en";
  }
  return "en";
}

function setGoogleTranslateCookie(langCode) {
  const hostname = window.location.hostname;
  const rootDomain = hostname.replace(/^www\./, "");
  const expiry = "Thu, 01 Jan 1970 00:00:00 UTC";

  // Clear all possible variations of googtrans cookie first
  document.cookie = `googtrans=; expires=${expiry}; path=/;`;
  document.cookie = `googtrans=; expires=${expiry}; path=/; domain=${hostname};`;
  document.cookie = `googtrans=; expires=${expiry}; path=/; domain=.${hostname};`;
  document.cookie = `googtrans=; expires=${expiry}; path=/; domain=.${rootDomain};`;

  if (langCode && langCode !== "en") {
    const value = `/en/${langCode}`;
    document.cookie = `googtrans=${value}; path=/;`;
    document.cookie = `googtrans=${value}; path=/; domain=${hostname};`;
    document.cookie = `googtrans=${value}; path=/; domain=.${rootDomain};`;
  }
}

export default function LanguageSwitcher() {
  const [selectedLang, setSelectedLang] = useState(getSavedLanguage);

  useEffect(() => {
    const current = getSavedLanguage();
    setSelectedLang(current);

    window.googleTranslateElementInit = () => {
      if (
        window.google?.translate &&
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
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate) {
      window.googleTranslateElementInit();
    }
  }, []);

  const handleLanguageChange = (e) => {
    const nextLang = e.target.value;
    setSelectedLang(nextLang);
    setGoogleTranslateCookie(nextLang);
    // Clean reload ensures Google Translate applies the new language or resets to English 100% reliably
    window.location.reload();
  };

  return (
    <div className="relative inline-flex items-center notranslate" translate="no">
      {/* Hidden Google Translate mount point */}
      <div id="google_translate_element" className="hidden" aria-hidden="true" />

      <div className="glass-panel-strong rounded-xl px-2 py-1.5 sm:px-2.5 sm:py-1.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold">
        <Globe className="w-3.5 h-3.5 opacity-75 shrink-0" />
        <select
          aria-label="Change Language"
          value={selectedLang}
          onChange={handleLanguageChange}
          className="notranslate bg-transparent outline-none cursor-pointer font-semibold pr-0.5 max-w-[74px] sm:max-w-none"
        >
          {LANGUAGES.map((lang) => (
            <option
              key={lang.code}
              value={lang.code}
              className="notranslate text-[#222222] bg-white"
            >
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
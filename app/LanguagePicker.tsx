"use client";

import { useEffect, useRef, useState } from "react";

// English plus the languages families are most likely to need.
const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "es", label: "Español", short: "ES" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "zh-CN", label: "中文", short: "中文" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "pt", label: "Português", short: "PT" },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

function readLang(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  return match ? decodeURIComponent(match[1]) : "en";
}

function writeLang(code: string) {
  const host = window.location.hostname;
  const domains = ["", host, "." + host.replace(/^www\./, "")];
  for (const d of domains) {
    const domainPart = d ? `; domain=${d}` : "";
    if (code === "en") {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    } else {
      document.cookie = `googtrans=/en/${code}; path=/${domainPart}`;
    }
  }
}

// Google Translate rewrites text on the page, which can upset React when it
// later updates that text. These small guards stop that from crashing the page.
function guardDomForTranslation() {
  const proto = Node.prototype as any;
  if (proto.__wdGuarded) return;
  proto.__wdGuarded = true;
  const removeChild = proto.removeChild;
  proto.removeChild = function (child: Node) {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child);
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function (newNode: Node, ref: Node | null) {
    if (ref && ref.parentNode !== this) return newNode;
    return insertBefore.call(this, newNode, ref);
  };
}

function loadTranslator() {
  if (document.getElementById("google-translate-script")) return;
  guardDomForTranslation();
  window.googleTranslateElementInit = () => {
    new window.google.translate.TranslateElement(
      { pageLanguage: "en", autoDisplay: false },
      "google_translate_element"
    );
  };
  const s = document.createElement("script");
  s.id = "google-translate-script";
  s.src =
    "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export default function LanguagePicker({
  compact = false,
  showFullName = true,
}: {
  compact?: boolean;
  showFullName?: boolean;
}) {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = readLang();
    setLang(current);
    // Only load Google's translator when someone has chosen another language,
    // so the site stays fast for English visitors.
    if (current !== "en") loadTranslator();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === lang) return;
    writeLang(code);
    window.location.reload();
  };

  const current = languages.find((l) => l.code === lang) ?? languages[0];

  return (
    <div ref={box} className="notranslate relative" translate="no">
      {!compact && (
        <>
          <div id="google_translate_element" className="hidden" />
          {/* Hide Google Translate's own grey bar and pop-ups */}
          <style
            dangerouslySetInnerHTML={{
              __html: `iframe.skiptranslate,.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip,.goog-te-gadget{display:none!important}body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}`,
            }}
          />
        </>
      )}
      <button
        type="button"
        aria-label="Choose language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8B35B]/40 bg-white font-semibold text-[#12284C] shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition hover:border-[#D8B35B] ${
          compact ? "h-10 min-w-10 px-2.5 text-xs" : "h-11 px-4 text-sm"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={compact ? "h-4 w-4" : "h-[18px] w-[18px]"}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9M12 3c-2.5 2.7-3.8 5.7-3.8 9s1.3 6.3 3.8 9" />
        </svg>
        <span>{compact || !showFullName ? current.short : current.label}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className="absolute right-0 top-full z-[60] mt-2 w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl"
        >
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                onClick={() => choose(l.code)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition hover:bg-[#F3E7C6]/60 ${
                  l.code === lang
                    ? "font-semibold text-[#12284C]"
                    : "text-slate-700"
                }`}
              >
                <span>{l.label}</span>
                {l.code === lang && <span className="text-[#C9A04A]">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

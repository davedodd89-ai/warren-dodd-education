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

// Small drawn flags (emoji flags don't show on Windows computers).
function Flag({ code, className = "" }: { code: string; className?: string }) {
  const cls = `inline-block shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10 ${className}`;
  switch (code) {
    case "en":
      return (
        <svg viewBox="0 0 60 30" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2.5" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case "es":
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="3" height="2" fill="#AA151B" />
          <rect y="0.5" width="3" height="1" fill="#F1BF00" />
        </svg>
      );
    case "fr":
      return (
        <svg viewBox="0 0 3 2" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="1" height="2" fill="#002654" />
          <rect x="1" width="1" height="2" fill="#fff" />
          <rect x="2" width="1" height="2" fill="#CE1126" />
        </svg>
      );
    case "zh-CN":
      return (
        <svg viewBox="0 0 30 20" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="30" height="20" fill="#DE2910" />
          <polygon
            fill="#FFDE00"
            points="5,2 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07"
          />
          <circle cx="10" cy="2" r="0.7" fill="#FFDE00" />
          <circle cx="12" cy="4" r="0.7" fill="#FFDE00" />
          <circle cx="12" cy="7" r="0.7" fill="#FFDE00" />
          <circle cx="10" cy="9" r="0.7" fill="#FFDE00" />
        </svg>
      );
    case "de":
      return (
        <svg viewBox="0 0 5 3" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="5" height="1" fill="#000" />
          <rect y="1" width="5" height="1" fill="#DD0000" />
          <rect y="2" width="5" height="1" fill="#FFCE00" />
        </svg>
      );
    case "pt":
      return (
        <svg viewBox="0 0 20 14" className={cls} aria-hidden="true" preserveAspectRatio="none">
          <rect width="20" height="14" fill="#009C3B" />
          <polygon points="10,1.7 18.3,7 10,12.3 1.7,7" fill="#FFDF00" />
          <circle cx="10" cy="7" r="3.4" fill="#002776" />
        </svg>
      );
    default:
      return null;
  }
}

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

function isTranslatedTo(code: string) {
  const html = document.documentElement;
  const translated =
    html.classList.contains("translated-ltr") ||
    html.classList.contains("translated-rtl");
  return translated && html.lang.toLowerCase().startsWith(code.slice(0, 2).toLowerCase());
}

// Tell Google's translator directly which language to use, rather than relying
// only on the saved cookie. Safari (Mac, iPhone, iPad) often ignores the cookie.
function applyLanguage(code: string) {
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (isTranslatedTo(code) || tries > 60) {
      window.clearInterval(timer);
      return;
    }
    const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
    if (combo && combo.options.length > 1) {
      if (combo.value !== code) combo.value = code;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }, 400);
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
    if (current !== "en") {
      loadTranslator();
      applyLanguage(current);
    }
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
    if (code === "en") {
      window.location.reload();
      return;
    }
    setLang(code);
    loadTranslator();
    applyLanguage(code);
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
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D8B35B]/40 bg-white font-semibold text-[#12284C] shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition hover:border-[#D8B35B] ${
          compact ? "h-10 min-w-10 px-2.5 text-xs" : "h-11 px-4 text-sm"
        }`}
      >
        <Flag code={current.code} className={compact ? "h-3.5 w-5" : "h-4 w-6"} />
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
                <span className="flex items-center gap-3">
                  <Flag code={l.code} className="h-4 w-6" />
                  {l.label}
                </span>
                {l.code === lang && <span className="text-[#C9A04A]">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

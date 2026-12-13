// Fayl manzili: components/layout/Footer.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

const EXTRA_REGIONS = [
  "Pastdarg'om",
  "Toyloq",
  "Urgut",
  "Narpay",
  "Oqdaryo",
  "Payariq",
  "Paxtachi",
  "Qo'shrabot",
  "Kattaqo'rg'on",
  "Nurobod",
  "Chelak",
  "Samarqand shahri",
];

export default function Footer() {
  const [showMoreRegions, setShowMoreRegions] = useState(false);
  const [lang, setLang] = useState("UZ");

  return (
    <footer className="bg-white border-t border-gray-100 mt-8">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* E'lonlar boshqa hududlarda */}
        <div className="pb-8 border-b border-gray-100">
          <h3 className="text-[17px] font-bold text-gray-900 mb-5">
            E&apos;lonlar boshqa hududlarda
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-6 text-[14px] text-gray-700">
            <Link href="/?city=Samarqand" className="hover:text-[#c8007d] transition">
              Samarqand viloyati
            </Link>
            <Link href="/?city=Oqtosh" className="hover:text-[#c8007d] transition">
              Oqtosh
            </Link>
            <Link href="/?city=Bulung'ur" className="hover:text-[#c8007d] transition">
              Bulung&apos;ur
            </Link>
            <Link href="/?city=Jomboy" className="hover:text-[#c8007d] transition">
              Jomboy
            </Link>

            <Link href="/?city=Juma" className="hover:text-[#c8007d] transition">
              Juma
            </Link>
            <Link href="/?city=Ziadin" className="hover:text-[#c8007d] transition">
              Ziadin
            </Link>
            <Link href="/?city=Ishtixon" className="hover:text-[#c8007d] transition">
              Ishtixon
            </Link>

            <button
              type="button"
              onClick={() => setShowMoreRegions((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-left text-gray-800 hover:text-[#c8007d] font-medium cursor-pointer transition w-fit"
            >
              <span>Yana 12</span>
              {showMoreRegions ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          {showMoreRegions && (
            <div className="mt-4 pt-4 border-t border-dashed border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-6 text-sm text-gray-600">
              {EXTRA_REGIONS.map((region) => (
                <Link
                  key={region}
                  href={`/?city=${encodeURIComponent(region)}`}
                  className="hover:text-[#c8007d] transition"
                >
                  {region}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Pastki asosiy qism */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Chap tomon: Havolalar, til va ijtimoiy tarmoqlar */}
          <div className="space-y-5">
            <nav className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] text-gray-700">
              <Link href="/about" className="hover:text-[#c8007d] transition">
                Biz haqimizda
              </Link>
              <Link href="/help" className="hover:text-[#c8007d] transition">
                Yordam markazi
              </Link>
              <Link href="/regions" className="hover:text-[#c8007d] transition">
                Barcha hududlar
              </Link>
              <Link href="/rules" className="hover:text-[#c8007d] transition">
                Platforma qoidalari
              </Link>
              <Link href="/blog" className="hover:text-[#c8007d] transition">
                Blog
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-7">
              <Link
                href="/services"
                className="text-[14px] text-gray-700 hover:text-[#c8007d] transition"
              >
                Xizmatlar
              </Link>

              {/* RU | UZ */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold ml-2">
                <button
                  type="button"
                  onClick={() => setLang("RU")}
                  className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded cursor-pointer transition ${
                    lang === "RU" ? "text-gray-900" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <span className="inline-block w-4 h-3 rounded-[2px] overflow-hidden border border-gray-200 leading-none">
                    <span className="block h-1 bg-white" />
                    <span className="block h-1 bg-blue-600" />
                    <span className="block h-1 bg-red-600" />
                  </span>
                  <span>RU</span>
                </button>

                <span className="text-gray-300">|</span>

                <button
                  type="button"
                  onClick={() => setLang("UZ")}
                  className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded cursor-pointer transition ${
                    lang === "UZ" ? "text-[#c8007d]" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  <span className="inline-block w-4 h-3 rounded-[2px] overflow-hidden border border-gray-200 leading-none">
                    <span className="block h-1 bg-sky-500" />
                    <span className="block h-[2px] bg-red-500" />
                    <span className="block h-[4px] bg-white" />
                    <span className="block h-[2px] bg-red-500" />
                    <span className="block h-1 bg-emerald-600" />
                  </span>
                  <span>UZ</span>
                </button>
              </div>
            </div>

            {/* Ijtimoiy tarmoq doira tugmalari */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="#telegram"
                aria-label="Telegram"
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.5 3.5L2.5 10.8c-1.3.5-1.3 1.2-.2 1.6l4.9 1.5 11.3-7.1c.5-.3 1-.1.6.2l-9.1 8.2-.3 4.9c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.8-1.5-1.4z" />
                </svg>
              </a>

              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* O'ng tomon: QR-kod + Mobil ilovani yuklab oling */}
          <div className="flex items-center gap-4">
            <div className="bg-white p-1.5 rounded-lg border border-gray-200 shrink-0">
              <svg
                viewBox="0 0 100 100"
                className="w-20 h-20 text-gray-950 fill-current"
                aria-label="QR kod"
              >
                <path d="M8,8 h28 v28 h-28 z M14,14 v16 h16 v-16 z M19,19 h6 v6 h-6 z" />
                <path d="M64,8 h28 v28 h-28 z M70,14 v16 h16 v-16 z M75,19 h6 v6 h-6 z" />
                <path d="M8,64 h28 v28 h-28 z M14,70 v16 h16 v-16 z M19,75 h6 v6 h-6 z" />
                <rect x="42" y="8" width="6" height="6" />
                <rect x="52" y="14" width="6" height="10" />
                <rect x="42" y="28" width="12" height="6" />
                <rect x="8" y="42" width="12" height="6" />
                <rect x="26" y="42" width="10" height="10" />
                <rect x="42" y="44" width="12" height="10" />
                <rect x="60" y="42" width="12" height="6" />
                <rect x="78" y="42" width="14" height="10" />
                <rect x="42" y="62" width="6" height="14" />
                <rect x="52" y="60" width="12" height="6" />
                <rect x="70" y="62" width="22" height="6" />
                <rect x="54" y="74" width="14" height="18" />
                <rect x="74" y="76" width="18" height="16" />
              </svg>
            </div>

            <div>
              <p className="text-[14px] font-bold text-gray-900">
                Mobil ilovani yuklab oling
              </p>

              <div className="flex flex-wrap items-center gap-2.5 mt-2.5">
                <a
                  href="#app-store"
                  className="bg-[#c8007d] hover:bg-[#ad006b] text-white rounded-lg px-3.5 py-2 flex items-center gap-2 transition"
                >
                  <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24">
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  <div className="leading-none text-left">
                    <span className="block text-[9px] text-pink-100 mb-0.5">Yuklab oling</span>
                    <span className="block text-[13px] font-semibold">App Store</span>
                  </div>
                </a>

                <a
                  href="#google-play"
                  className="bg-[#c8007d] hover:bg-[#ad006b] text-white rounded-lg px-3.5 py-2 flex items-center gap-2 transition"
                >
                  <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24">
                    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.61-1.43V3.244c0-.54.22-1.04.61-1.43zm11.24 11.24l2.74 2.74-11.91 6.79 9.17-9.53zm3.82-2.18l2.5 1.42c.92.52.92 1.88 0 2.4l-2.5 1.42-3.04-2.62 3.04-2.6zm-1.08-1.91l-2.74 2.74-9.17-9.53 11.91 6.79z" />
                  </svg>
                  <div className="leading-none text-left">
                    <span className="block text-[9px] text-pink-100 mb-0.5">Mavjud</span>
                    <span className="block text-[13px] font-semibold">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
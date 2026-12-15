"use client";

import { useState, useRef, useEffect } from "react";
import { Navigation, ChevronDown } from "lucide-react";
import { useLocation, UZBEKISTAN_REGIONS } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";

export default function TopBar() {
  const locationContext = useLocation() || {};
  const selectedCity = locationContext.selectedCity || "Samarqand";
  const setSelectedCity = locationContext.setSelectedCity || (() => {});
  const currentCityLabel = locationContext.currentCityLabel || selectedCity;
  const regions = Array.isArray(locationContext.regions)
    ? locationContext.regions
    : UZBEKISTAN_REGIONS;

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const changeLanguage = langContext.changeLanguage || (() => {});

  const [regionOpen, setRegionOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setRegionOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="bg-[#c8007d] text-white relative z-50">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-11 flex items-center justify-between">
        <a
          href="/"
          className="text-[22px] font-extrabold tracking-tight lowercase leading-none select-none"
        >
          birbir
        </a>

        <div className="flex items-center gap-5 text-xs sm:text-[13px] font-medium">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setRegionOpen((prev) => !prev);
                setLangOpen(false);
              }}
              className="flex items-center gap-1.5 text-white/95 hover:text-white transition cursor-pointer py-1"
            >
              <Navigation className="w-3.5 h-3.5 fill-white text-white shrink-0" />
              <span>{currentCityLabel}</span>
            </button>

            {regionOpen && (
              <div className="absolute right-0 mt-1.5 w-52 max-h-72 overflow-y-auto bg-white text-gray-900 rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                {regions.map((item) => {
                  const label = lang === "ru" ? item.ru : item.uz;
                  const active = selectedCity === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => {
                        setSelectedCity(item.value);
                        setRegionOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium transition cursor-pointer flex items-center justify-between ${
                        active
                          ? "bg-pink-50 text-[#c8007d] font-bold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{label}</span>
                      {active && <span>✓</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev);
                setRegionOpen(false);
              }}
              className="flex items-center gap-1.5 text-white hover:opacity-90 transition cursor-pointer py-1"
            >
              <span className="inline-flex flex-col w-4 h-3 rounded-[2px] overflow-hidden border border-white/30 shrink-0">
                <span className="h-1 bg-[#0099B5] w-full" />
                <span className="h-1 bg-white w-full" />
                <span className="h-1 bg-[#1EB53A] w-full" />
              </span>
              <span className="uppercase font-semibold">{lang}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-90" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-1.5 w-36 bg-white text-gray-900 rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    changeLanguage("uz");
                    setLangOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between cursor-pointer ${
                    lang === "uz"
                      ? "bg-pink-50 text-[#c8007d]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>🇺🇿 O‘zbekcha</span>
                  {lang === "uz" && <span>✓</span>}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    changeLanguage("ru");
                    setLangOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between cursor-pointer ${
                    lang === "ru"
                      ? "bg-pink-50 text-[#c8007d]"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>🇷🇺 Русский</span>
                  {lang === "ru" && <span>✓</span>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import { Navigation, Check } from "lucide-react";
import { useLocation } from "@/context/LocationContext";
import { locations } from "@/data/locations";
import Modal from "@/components/ui/Modal";

export default function TopBar() {
  const { city, setCity, lang, setLang } = useLocation();
  const [isCityOpen, setIsCityOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-[#c8007d] text-white text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">
          <span className="hidden sm:inline text-white/90">
            O&apos;zbekistondagi bepul e&apos;lonlar taxtasi
          </span>

          <div className="flex items-center gap-5 ml-auto">
            <button
              type="button"
              onClick={() => setIsCityOpen(true)}
              className="flex items-center gap-1.5 font-medium hover:text-white/85 cursor-pointer transition"
            >
              <Navigation className="w-3.5 h-3.5 fill-current" />
              <span>{city}</span>
            </button>

            <div className="flex items-center bg-black/15 rounded-md p-0.5">
              <button
                type="button"
                onClick={() => setLang("UZ")}
                className={`px-2 py-0.5 rounded text-xs font-medium cursor-pointer transition ${
                  lang === "UZ"
                    ? "bg-white text-[#c8007d] shadow-xs"
                    : "text-white/90 hover:text-white"
                }`}
              >
                UZ
              </button>
              <button
                type="button"
                onClick={() => setLang("RU")}
                className={`px-2 py-0.5 rounded text-xs font-medium cursor-pointer transition ${
                  lang === "RU"
                    ? "bg-white text-[#c8007d] shadow-xs"
                    : "text-white/90 hover:text-white"
                }`}
              >
                RU
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isCityOpen}
        onClose={() => setIsCityOpen(false)}
        title="Hududni tanlang"
      >
        <div className="grid grid-cols-2 gap-2">
          {locations.map((loc) => {
            const isSelected = city === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => {
                  setCity(loc);
                  setIsCityOpen(false);
                }}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm cursor-pointer transition border ${
                  isSelected
                    ? "bg-[#fff0f8] border-[#c8007d] text-[#c8007d] font-semibold"
                    : "border-gray-100 hover:bg-gray-50 text-gray-700"
                }`}
              >
                <span>{loc}</span>
                {isSelected && <Check className="w-4 h-4 text-[#c8007d]" />}
              </button>
            );
          })}
        </div>
      </Modal>
    </>
  );
}
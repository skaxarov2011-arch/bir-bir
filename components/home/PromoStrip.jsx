// Fayl manzili: components/home/PromoStrip.jsx
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { promoCards } from "@/data/promoCards";

export default function PromoStrip() {
  const rowRef = useRef(null);
  const [failedIds, setFailedIds] = useState([]);

  const handleScroll = (direction) => {
    if (!rowRef.current) return;
    const distance = direction === "left" ? -420 : 420;
    rowRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 mt-7">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">
          Foydali va qulay
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Chapga surish"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#c8007d] text-gray-600 hover:text-[#c8007d] flex items-center justify-center cursor-pointer transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="O'ngga surish"
            className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:border-[#c8007d] text-gray-600 hover:text-[#c8007d] flex items-center justify-center cursor-pointer transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex gap-3.5 overflow-x-auto no-scrollbar scroll-smooth pb-1"
      >
        {promoCards.map((card) => {
          const imgFailed = failedIds.includes(card.id);
          return (
            <Link
              key={card.id}
              href={card.href}
              className={`group relative shrink-0 w-40 sm:w-44 h-28 rounded-2xl overflow-hidden bg-gradient-to-br ${card.gradient} p-3 flex flex-col justify-between shadow-xs hover:shadow-md transition`}
            >
              {/* Yuqoridagi bayroqcha bezagi */}
              <div className="flex justify-between gap-1 opacity-85 pointer-events-none">
                {Array.from({ length: 7 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-2 rounded-b-full ${
                      idx % 2 === 0 ? "bg-amber-300" : "bg-rose-300"
                    }`}
                  />
                ))}
              </div>

              {!imgFailed && card.image && (
                <img
                  src={card.image}
                  alt={card.title}
                  onError={() =>
                    setFailedIds((prev) => [...prev, card.id])
                  }
                  className="absolute right-0 bottom-0 w-20 h-20 object-cover rounded-tl-2xl opacity-75 group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                />
              )}

              <span className="relative z-10 text-xs sm:text-sm font-bold text-white leading-snug drop-shadow-xs pr-6">
                {card.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
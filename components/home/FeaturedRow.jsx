// Fayl manzili: components/home/FeaturedRow.jsx
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ListingCard from "@/components/listing/ListingCard";

export default function FeaturedRow({ title, href = "/category/barcha", items = [] }) {
  const rowRef = useRef(null);

  if (!items || items.length === 0) return null;

  const handleScroll = (direction) => {
    if (!rowRef.current) return;
    const distance = direction === "left" ? -520 : 520;
    rowRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 mt-9">
      <div className="flex items-center justify-between mb-4">
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-lg sm:text-xl font-bold text-gray-900 hover:text-[#c8007d] transition"
        >
          <span>{title}</span>
          <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-[#c8007d] group-hover:translate-x-0.5 transition-transform" />
        </Link>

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
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-1"
      >
        {items.map((listing) => (
          <div
            key={listing.id}
            className="shrink-0 w-[210px] sm:w-[225px] md:w-[235px]"
          >
            <ListingCard listing={listing} />
          </div>
        ))}
      </div>
    </section>
  );
}
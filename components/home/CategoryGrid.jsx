"use client";

import Link from "next/link";
import {
  Car,
  Baby,
  Smartphone,
  Shirt,
  Armchair,
  Sparkles,
  WashingMachine,
  Gem,
  Hammer,
  Home,
  LayoutGrid,
} from "lucide-react";

const iconMap = {
  avtomobillar: Car,
  "bolalar-uchun": Baby,
  smartfonlar: Smartphone,
  "ayollar-kiyimi": Shirt,
  "mebel-va-interyer": Armchair,
  "erkaklar-kiyimi": Shirt,
  "gozallik-va-salomatlik": Sparkles,
  "maishiy-texnika": WashingMachine,
  "zargarlik-buyumlari": Gem,
  "qurilish-va-tamirlash": Hammer,
  ijara: Home,
  barcha: LayoutGrid,
};

export default function CategoryGrid({ categories = [] }) {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {categories.map((cat) => {
          const Icon = iconMap[cat.slug] || LayoutGrid;
          return (
            <Link
              key={cat.id}
              href={cat.slug === "barcha" ? "/" : `/category/${cat.slug}`}
              className="group flex items-center justify-between gap-2.5 rounded-2xl px-4 py-3.5 bg-[#f6f6f7] hover:bg-[#fff0f8] border border-transparent hover:border-[#f5c2e0] text-gray-800 transition min-h-[72px]"
            >
              <span className="text-sm font-semibold leading-snug line-clamp-2 group-hover:text-[#c8007d] transition">
                {cat.name}
              </span>

              <div className="w-11 h-11 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-[#c8007d]" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
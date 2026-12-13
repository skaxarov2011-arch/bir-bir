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
  ChevronRight,
} from "lucide-react";
import { categories } from "@/data/categories";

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

export default function CatalogMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="bg-white border-b border-gray-200 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
        {categories
          .filter((cat) => cat.slug !== "barcha")
          .map((cat) => {
            const Icon = iconMap[cat.slug] || LayoutGrid;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                onClick={onClose}
                className="group flex items-center justify-between p-3 rounded-xl hover:bg-[#fff0f8] text-sm text-gray-800 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gray-100 group-hover:bg-white flex items-center justify-center shrink-0 transition">
                    <Icon className="w-5 h-5 text-[#c8007d]" />
                  </div>
                  <span className="font-medium group-hover:text-[#c8007d] transition">
                    {cat.name}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#c8007d] transition" />
              </Link>
            );
          })}
      </div>
    </div>
  );
}
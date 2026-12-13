// Fayl manzili: components/layout/Navbar.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Search,
  Heart,
  Megaphone,
  MessageCircle,
  User,
  PlusCircle,
  X,
} from "lucide-react";
import CatalogMenu from "@/components/layout/CatalogMenu";
import { useFavorites } from "@/context/FavoritesContext";

export default function Navbar({ searchQuery = "", onSearchChange }) {
  const [catalogOpen, setCatalogOpen] = useState(false);
  const { favorites } = useFavorites();

  const favCount = Array.isArray(favorites) ? favorites.length : 0;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
        {/* Logotip */}
        <Link
          href="/"
          className="text-2xl sm:text-[28px] font-extrabold text-[#c8007d] tracking-tight shrink-0"
        >
          birbir
        </Link>

        {/* Katalog tugmasi */}
        <button
          type="button"
          onClick={() => setCatalogOpen((prev) => !prev)}
          className="bg-[#c8007d] hover:bg-[#ad006b] text-white font-medium text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 shrink-0 cursor-pointer transition"
        >
          {catalogOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <LayoutGrid className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">Katalog</span>
        </button>

        {/* Qidiruv maydoni */}
        <div className="flex-1 flex items-center bg-[#f4f4f5] rounded-xl overflow-hidden border border-transparent focus-within:border-[#c8007d] focus-within:bg-white transition">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Mahsulot yoki xizmat qidirish..."
            className="w-full bg-transparent px-3.5 py-2.5 text-sm text-gray-800 outline-none"
          />
          <div className="bg-[#c8007d] text-white px-4 py-2.5 flex items-center justify-center">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* O'ng taraf ikonkalari */}
        <nav className="hidden md:flex items-center gap-4 text-xs text-gray-700 shrink-0">
          <Link
            href="/favorites"
            className="relative flex flex-col items-center gap-1 hover:text-[#c8007d] transition"
          >
            <Heart className="w-5 h-5" />
            <span>Sevimlilar</span>
            {favCount > 0 && (
              <span className="absolute -top-1 right-1 bg-[#c8007d] text-white text-[10px] font-bold px-1.5 rounded-full">
                {favCount}
              </span>
            )}
          </Link>

          <Link
            href="/my-ads"
            className="flex flex-col items-center gap-1 hover:text-[#c8007d] transition"
          >
            <Megaphone className="w-5 h-5" />
            <span>E&apos;lonlar</span>
          </Link>

          <Link
            href="/messages"
            className="flex flex-col items-center gap-1 hover:text-[#c8007d] transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Xabarlar</span>
          </Link>

          <Link
            href="/login"
            className="flex flex-col items-center gap-1 hover:text-[#c8007d] transition"
          >
            <User className="w-5 h-5" />
            <span>Kirish</span>
          </Link>
        </nav>

        {/* Sotish tugmasi */}
        <Link
          href="/post-ad"
          className="bg-[#1f1f1f] hover:bg-black text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0 transition"
        >
          <span>Sotish</span>
          <PlusCircle className="w-4 h-4" />
        </Link>
      </div>

      {/* Katalog ochiluvchi menyu */}
      <CatalogMenu isOpen={catalogOpen} onClose={() => setCatalogOpen(false)} />
    </header>
  );
}
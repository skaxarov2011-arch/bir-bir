// Fayl manzili: app/favorites/page.js
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import ListingCard from "@/components/listing/ListingCard";
import { useListings } from "@/context/ListingsContext";

export default function FavoritesPage() {
  const { listings, favorites } = useListings();
  const [searchQuery, setSearchQuery] = useState("");

  const favoriteListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter((item) => {
      const isFav = favorites.includes(String(item.id));
      const matchesQuery =
        !q || String(item.title || "").toLowerCase().includes(q);
      return isFav && matchesQuery;
    });
  }, [listings, favorites, searchQuery]);

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col pb-14 md:pb-0">
      <TopBar />
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6 pb-14">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#c8007d] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bosh sahifaga qaytish</span>
          </Link>
        </div>

        <div className="flex items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Sevimli e&apos;lonlar
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              {favoriteListings.length} ta saqlangan e&apos;lon
            </p>
          </div>
        </div>

        {favoriteListings.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#c8007d] flex items-center justify-center mx-auto mb-3">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-gray-900">
              Hozircha sevimli e&apos;lonlar yo&apos;q
            </h2>
            <p className="text-sm text-gray-500 mt-1.5">
              Yoqqan e&apos;lon kartochkasidagi yurakcha belgisini bosing — u shu yerda saqlanadi.
            </p>
            <Link
              href="/"
              className="inline-block mt-5 bg-[#c8007d] hover:bg-[#a90069] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition"
            >
              E&apos;lonlarni ko&apos;rish
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {favoriteListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
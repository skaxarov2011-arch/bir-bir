// Fayl manzili: app/page.js
"use client";

import { useMemo, useState } from "react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import CategoryGrid from "@/components/home/CategoryGrid";
import PromoStrip from "@/components/home/PromoStrip";
import FeaturedRow from "@/components/home/FeaturedRow";
import TrustPromoGrid from "@/components/home/TrustPromoGrid";
import ListingCard from "@/components/listing/ListingCard";
import { categories } from "@/data/categories";
import { useLocation } from "@/context/LocationContext";
import { useListings } from "@/context/ListingsContext";

const INITIAL_BOTTOM_COUNT = 10;
const LOAD_MORE_STEP = 10;

export default function HomePage() {
  const { city } = useLocation();
  const { listings } = useListings();
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyThisCity, setOnlyThisCity] = useState(false);
  const [visibleBottomCount, setVisibleBottomCount] = useState(INITIAL_BOTTOM_COUNT);

  const baseListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return listings.filter((item) => {
      const matchesQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q);

      const matchesCity =
        !onlyThisCity ||
        !item.city ||
        item.city.toLowerCase() === city.toLowerCase();

      return matchesQuery && matchesCity;
    });
  }, [listings, searchQuery, onlyThisCity, city]);

  // 1-qator: Yangi e'lonlar (5 ta noyob rasm)
  const firstRowListings = useMemo(() => {
    return baseListings
      .filter((item) => String(item.id).startsWith("yangi-"))
      .slice(0, 5);
  }, [baseListings]);

  // 2-qator: Shahringizdagi smartfonlar (5 ta boshqa noyob rasm)
  const smartphoneListings = useMemo(() => {
    return baseListings
      .filter((item) => String(item.id).startsWith("smart-"))
      .slice(0, 5);
  }, [baseListings]);

  // QR-koddan keyingi 30 ta noyob rasmli e'lon
  const allBottomListings = useMemo(() => {
    return baseListings
      .filter((item) => String(item.id).startsWith("past-"))
      .slice(0, 30);
  }, [baseListings]);

  const visibleBottomListings = useMemo(() => {
    return allBottomListings.slice(0, visibleBottomCount);
  }, [allBottomListings, visibleBottomCount]);

  const hasMoreBottom = visibleBottomCount < allBottomListings.length;

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col pb-14 md:pb-0">
      <TopBar />
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setVisibleBottomCount(INITIAL_BOTTOM_COUNT);
        }}
      />

      <main className="flex-1 pb-6">
        <div className="max-w-7xl mx-auto px-4 pt-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {city}da sotib olish va sotish uchun e&apos;lonlar
          </h1>

          <button
            type="button"
            onClick={() => {
              setOnlyThisCity((prev) => !prev);
              setVisibleBottomCount(INITIAL_BOTTOM_COUNT);
            }}
            className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full border cursor-pointer transition ${
              onlyThisCity
                ? "bg-[#c8007d] text-white border-[#c8007d] font-medium"
                : "bg-white text-gray-700 border-gray-200 hover:border-[#c8007d]"
            }`}
          >
            {onlyThisCity ? `Faqat ${city} (yoqilgan)` : `Faqat ${city} bo'yicha`}
          </button>
        </div>

        {/* Kategoriyalar */}
        <CategoryGrid categories={categories} />

        {/* 1. Bir qator rasmlar: Yangi e'lonlar */}
        <FeaturedRow
          title="Yangi e'lonlar"
          href="/category/barcha"
          items={firstRowListings}
        />

        {/* 2. Foydali va qulay */}
        <PromoStrip />

        {/* 3. Yana bir qator rasmlar: Shahringizdagi smartfonlar */}
        <FeaturedRow
          title="Shahringizdagi smartfonlar"
          href="/category/smartfonlar"
          items={smartphoneListings}
        />

        {/* 4. QR-kod va afzalliklar */}
        <TrustPromoGrid />

        {/* 5. Undan keyingi 6 qatorlik blok + Yana ko'rsatish tugmasi */}
        <section className="max-w-7xl mx-auto px-4 mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Tavsiya etilgan e&apos;lonlar
            </h2>
            <span className="text-xs sm:text-sm text-gray-500">
              {visibleBottomListings.length} / {allBottomListings.length} ta e&apos;lon
            </span>
          </div>

          {visibleBottomListings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
              Qidiruv bo&apos;yicha e&apos;lon topilmadi.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {visibleBottomListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>

              {hasMoreBottom && (
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleBottomCount((prev) =>
                        Math.min(prev + LOAD_MORE_STEP, allBottomListings.length)
                      )
                    }
                    className="w-full bg-[#f3f3f5] hover:bg-[#e9e9ec] text-gray-800 font-medium text-sm py-3 px-6 rounded-lg transition cursor-pointer"
                  >
                    Yana ko&apos;rsatish
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
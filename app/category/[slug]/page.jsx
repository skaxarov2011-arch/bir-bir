// Fayl manzili: app/category/[slug]/page.jsx
"use client";

import { Suspense, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import ListingCard from "@/components/listing/ListingCard";
import { categories } from "@/data/categories";
import { useListings } from "@/context/ListingsContext";
import { useLocation } from "@/context/LocationContext";

function CategoryPageContent() {
  const params = useParams();
  const slug = String(params?.slug || "barcha").toLowerCase();
  const { listings } = useListings();
  const { city } = useLocation();

  const [searchQuery, setSearchQuery] = useState("");
  const [onlyThisCity, setOnlyThisCity] = useState(false);

  const activeCategory = useMemo(() => {
    if (slug === "barcha") {
      return { slug: "barcha", name: "Barcha e'lonlar" };
    }
    return (
      categories.find((c) => String(c.slug).toLowerCase() === slug) || {
        slug,
        name: slug.replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase()),
      }
    );
  }, [slug]);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return listings.filter((item) => {
      const itemSlug = String(item.categorySlug || item.category || "").toLowerCase();
      const title = String(item.title || "").toLowerCase();

      const matchesCategory =
        slug === "barcha" ||
        itemSlug === slug ||
        itemSlug.includes(slug) ||
        (slug === "smartfonlar" &&
          (itemSlug.includes("smartfon") ||
            itemSlug.includes("telefon") ||
            title.includes("iphone") ||
            title.includes("samsung") ||
            title.includes("honor") ||
            title.includes("redmi") ||
            title.includes("pixel")));

      const matchesQuery =
        !q ||
        title.includes(q) ||
        String(item.city || "").toLowerCase().includes(q);

      const matchesCity =
        !onlyThisCity ||
        !item.city ||
        String(item.city).toLowerCase() === String(city).toLowerCase();

      return matchesCategory && matchesQuery && matchesCity;
    });
  }, [listings, slug, searchQuery, onlyThisCity, city]);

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

        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {activeCategory.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              {filteredListings.length} ta e&apos;lon topildi
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOnlyThisCity((prev) => !prev)}
            className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full border cursor-pointer transition ${
              onlyThisCity
                ? "bg-[#c8007d] text-white border-[#c8007d] font-medium"
                : "bg-white text-gray-700 border-gray-200 hover:border-[#c8007d]"
            }`}
          >
            {onlyThisCity ? `Faqat ${city} (yoqilgan)` : `Faqat ${city} bo'yicha`}
          </button>
        </div>

        {Array.isArray(categories) && categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
            <Link
              href="/category/barcha"
              className={`shrink-0 text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition ${
                slug === "barcha"
                  ? "bg-[#c8007d] text-white border-[#c8007d] font-medium"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#c8007d]"
              }`}
            >
              Barchasi
            </Link>
            {categories.map((cat) => {
              const isCurrent = String(cat.slug).toLowerCase() === slug;
              return (
                <Link
                  key={cat.slug || cat.id || cat.name}
                  href={`/category/${cat.slug}`}
                  className={`shrink-0 text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition ${
                    isCurrent
                      ? "bg-[#c8007d] text-white border-[#c8007d] font-medium"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#c8007d]"
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
          </div>
        )}

        {filteredListings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
            Bu kategoriyada hozircha mos e&apos;lon topilmadi.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredListings.map((listing) => (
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

export default function CategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fafafa] flex items-center justify-center text-sm text-gray-500">
          Yuklanmoqda...
        </div>
      }
    >
      <CategoryPageContent />
    </Suspense>
  );
}
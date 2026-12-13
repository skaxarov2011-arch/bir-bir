// Fayl manzili: app/my-ads/page.js
"use client";

import Link from "next/link";
import { ArrowLeft, Megaphone, PlusCircle, Trash2 } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import ListingCard from "@/components/listing/ListingCard";
import { useListings } from "@/context/ListingsContext";

export default function MyAdsPage() {
  const { customListings, removeListing } = useListings();

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 pb-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#c8007d] mb-4 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-6 h-6 text-[#c8007d]" />
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Mening e&apos;lonlarim
            </h1>
            <span className="text-xs sm:text-sm text-gray-500">
              ({customListings.length})
            </span>
          </div>

          <Link
            href="/post-ad"
            className="inline-flex items-center gap-1.5 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-xl transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Yangi e&apos;lon</span>
          </Link>
        </div>

        {customListings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <Megaphone className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h2 className="text-lg font-semibold text-gray-800 mb-1.5">
              Sizda hali joylangan e&apos;lonlar yo&apos;q
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Birinchi e&apos;loningizni joylang — u shu yerda va bosh sahifada ko&apos;rinadi.
            </p>
            <Link
              href="/post-ad"
              className="inline-flex items-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>E&apos;lon joylash</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {customListings.map((listing) => (
              <div key={listing.id} className="flex flex-col gap-2">
                <ListingCard listing={listing} />
                <button
                  type="button"
                  onClick={() => removeListing(listing.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 py-2 rounded-xl cursor-pointer transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>O&apos;chirish</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
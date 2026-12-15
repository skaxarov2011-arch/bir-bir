"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, User } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useListings } from "@/context/ListingsContext";
import { useLocation } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatUzPhone, normalizeUzPhone } from "@/utils/phoneMask";

function formatPrice(value) {
  const num = Number(value) || 0;
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function localizeDateLabel(rawDate, lang) {
  if (!rawDate) return "";
  if (lang !== "ru") return rawDate;
  return String(rawDate)
    .replace(/^Bugun/i, "Сегодня")
    .replace(/^Kecha/i, "Вчера")
    .replace(/kun oldin/i, "дн. назад");
}

export default function SellerPage() {
  const params = useParams();
  const rawPhone = decodeURIComponent(params?.phone || "");

  const listingsContext = useListings() || {};
  const listings = Array.isArray(listingsContext.listings)
    ? listingsContext.listings
    : [];

  const locationContext = useLocation() || {};
  const getCityLabel = locationContext.getCityLabel || ((c) => c);

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const targetNorm = normalizeUzPhone(rawPhone) || rawPhone;

  const sellerListings = useMemo(() => {
    if (!targetNorm) return [];
    return listings.filter((item) => {
      const itemNorm = normalizeUzPhone(item.sellerPhone) || item.sellerPhone;
      return String(itemNorm) === String(targetNorm);
    });
  }, [listings, targetNorm]);

  const sellerName =
    sellerListings[0]?.sellerName || t.seller || "Sotuvchi";
  const displayPhone = formatUzPhone(rawPhone || sellerListings[0]?.sellerPhone || "");
  const currency = t.currency || (lang === "ru" ? "сум" : "so'm");

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backHome || "Bosh sahifaga qaytish"}
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 mb-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-pink-50 text-[#c8007d] flex items-center justify-center font-extrabold text-xl">
              {sellerName?.charAt(0)?.toUpperCase() || (
                <User className="w-6 h-6" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-gray-900">
                {sellerName}
              </h1>
              {displayPhone && (
                <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#c8007d]" />
                  {displayPhone}
                </p>
              )}
            </div>
          </div>

          <span className="text-xs font-bold text-gray-600 bg-[#f3f3f4] px-3.5 py-2 rounded-xl">
            {sellerListings.length} {t.adsCount || "ta e’lon"}
          </span>
        </div>

        {sellerListings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
            <p className="text-sm font-bold text-gray-900 mb-3">
              {t.noAdsFound || "Mos e’lonlar topilmadi"}
            </p>
            <Link
              href="/"
              className="inline-block bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              {t.backHome || "Bosh sahifaga qaytish"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {sellerListings.map((item) => {
              const priceText =
                Number(item.price) > 0
                  ? item.isFromPrice
                    ? `${formatPrice(item.price)} ${currency} ${
                        t.priceFromPrefix || "dan"
                      }`
                    : `${formatPrice(item.price)} ${currency}`
                  : t.negotiable || "Kelishilgan";

              return (
                <Link
                  key={item.id}
                  href={`/listing/${item.id}`}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    {item.status === "sold" && (
                      <span className="absolute top-2.5 left-2.5 bg-gray-900 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-md">
                        {t.soldBadge || "SOTILDI"}
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm sm:text-[15px] font-extrabold text-gray-900">
                        {priceText}
                      </p>
                      <h2 className="text-xs sm:text-[13px] font-medium text-gray-800 line-clamp-1 mt-0.5">
                        {item.title}
                      </h2>
                    </div>

                    <div className="mt-2 pt-2 border-t border-gray-50 text-[11px] text-gray-400">
                      <p className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#c8007d]" />
                        {getCityLabel(item.city)}
                      </p>
                      <p className="mt-0.5">
                        {localizeDateLabel(item.createdAt, lang)}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Phone,
  MessageSquare,
  User,
  Share2,
  Check,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useListings } from "@/context/ListingsContext";
import { useLocation } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatUzPhone } from "@/utils/phoneMask";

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

export default function ListingDetailPage() {
  const params = useParams();
  const id = params?.id;

  const listingsContext = useListings() || {};
  const listings = Array.isArray(listingsContext.listings)
    ? listingsContext.listings
    : [];
  const favorites = Array.isArray(listingsContext.favorites)
    ? listingsContext.favorites
    : [];
  const toggleFavorite = listingsContext.toggleFavorite || (() => {});

  const locationContext = useLocation() || {};
  const getCityLabel = locationContext.getCityLabel || ((c) => c);

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);

  const listing = useMemo(() => {
    return listings.find((item) => String(item.id) === String(id)) || null;
  }, [listings, id]);

  const currency = t.currency || (lang === "ru" ? "сум" : "so'm");
  const categoryLabels = t.categories || {};

  const handleCopyLink = () => {
    if (typeof window === "undefined" || !navigator?.clipboard) return;
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-6 pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backHome || "Bosh sahifaga qaytish"}
        </Link>

        {!listing ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-2xs">
            <p className="text-base font-extrabold text-gray-900 mb-2">
              {t.noAdsFound || "E’lon topilmadi"}
            </p>
            <Link
              href="/"
              className="mt-2 inline-block bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
            >
              {t.backHome || "Bosh sahifaga qaytish"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Chap qism: Rasm va tavsif */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs">
                <div className="relative aspect-[4/3] bg-[#f3f3f4]">
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                  {listing.status === "sold" && (
                    <span className="absolute top-4 left-4 bg-gray-900 text-white text-xs font-extrabold px-3 py-1 rounded-lg">
                      {t.soldBadge || "SOTILDI"}
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
                <h2 className="text-base font-extrabold text-gray-900 mb-3">
                  {t.descLabel || "Tavsif"}
                </h2>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                  {listing.description ||
                    (lang === "ru"
                      ? "Продавец не добавил дополнительное описание."
                      : "Sotuvchi qo‘shimcha tavsif kiritmagan.")}
                </p>
              </div>
            </div>

            {/* O'ng qism: Narx, sarlavha, tugmalar va sotuvchi */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-2 text-xs text-gray-400 mb-2">
                  <span>
                    {categoryLabels[listing.categorySlug] ||
                      listing.categorySlug ||
                      ""}
                  </span>
                  <span>{localizeDateLabel(listing.createdAt, lang)}</span>
                </div>

                <p className="text-2xl sm:text-[26px] font-extrabold text-gray-900">
                  {Number(listing.price) > 0
                    ? listing.isFromPrice
                      ? `${formatPrice(listing.price)} ${currency} ${
                          t.priceFromPrefix || "dan"
                        }`
                      : `${formatPrice(listing.price)} ${currency}`
                    : t.negotiable || "Kelishilgan"}
                </p>

                <h1 className="text-base sm:text-lg font-bold text-gray-800 mt-1.5 leading-snug">
                  {listing.title}
                </h1>

                <p className="inline-flex items-center gap-1.5 text-xs text-gray-500 mt-3">
                  <MapPin className="w-4 h-4 text-[#c8007d]" />
                  <span>{getCityLabel(listing.city)}</span>
                </p>

                <div className="mt-5 pt-5 border-t border-gray-100 space-y-2.5">
                  {listing.sellerPhone && (
                    <button
                      type="button"
                      onClick={() => setShowPhone((prev) => !prev)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-sm font-bold py-3 rounded-xl transition cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>
                        {showPhone
                          ? formatUzPhone(listing.sellerPhone)
                          : lang === "ru"
                          ? "Показать телефон"
                          : "Telefonni ko‘rsatish"}
                      </span>
                    </button>
                  )}

                  <Link
                    href={`/messages?listingId=${encodeURIComponent(
                      listing.id
                    )}&title=${encodeURIComponent(
                      listing.title || ""
                    )}&sellerName=${encodeURIComponent(
                      listing.sellerName || ""
                    )}&sellerPhone=${encodeURIComponent(
                      listing.sellerPhone || ""
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1b1b1d] hover:bg-black text-white text-sm font-bold py-3 rounded-xl transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>
                      {lang === "ru" ? "Написать продавцу" : "Sotuvchiga yozish"}
                    </span>
                  </Link>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleFavorite(listing.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-800 transition cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.includes(listing.id)
                            ? "fill-[#c8007d] text-[#c8007d]"
                            : "text-gray-600"
                        }`}
                      />
                      <span>{t.favorites || "Sevimlilar"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-800 transition cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>
                            {lang === "ru" ? "Скопировано" : "Nusxalandi"}
                          </span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4 text-gray-600" />
                          <span>
                            {lang === "ru" ? "Поделиться" : "Ulashish"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Sotuvchi kartochkasi */}
              <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-pink-50 text-[#c8007d] flex items-center justify-center font-extrabold text-lg shrink-0">
                    {listing.sellerName?.charAt(0)?.toUpperCase() || (
                      <User className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-gray-900 truncate">
                      {listing.sellerName ||
                        (lang === "ru" ? "Продавец" : "Sotuvchi")}
                    </p>
                    <p className="text-xs text-gray-400">
                      {lang === "ru" ? "Частное лицо" : "Jismoniy shaxs"}
                    </p>
                  </div>
                </div>

                {listing.sellerPhone && (
                  <Link
                    href={`/seller/${encodeURIComponent(listing.sellerPhone)}`}
                    className="text-xs font-bold text-[#c8007d] hover:underline shrink-0"
                  >
                    {lang === "ru" ? "Все объявления" : "Barcha e’lonlari"}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

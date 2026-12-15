"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  PlusCircle,
  Trash2,
  CheckCircle2,
  RotateCcw,
  MapPin,
  Eye,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useListings } from "@/context/ListingsContext";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";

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

export default function MyAdsPage() {
  const listingsContext = useListings() || {};
  const listings = Array.isArray(listingsContext.listings)
    ? listingsContext.listings
    : [];
  const deleteListing = listingsContext.deleteListing || (() => {});
  const toggleSoldStatus = listingsContext.toggleSoldStatus || (() => {});

  const auth = useAuth() || {};
  const user = auth.user || null;

  const locationContext = useLocation() || {};
  const getCityLabel = locationContext.getCityLabel || ((c) => c);

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [filterTab, setFilterTab] = useState("all"); // "all" | "active" | "sold"

  const currency = t.currency || (lang === "ru" ? "сум" : "so'm");

  const visibleAds = useMemo(() => {
    const base = user?.phone
      ? listings.filter((item) => {
          if (!item.sellerPhone) return true;
          const cleanA = String(item.sellerPhone).replace(/\D/g, "");
          const cleanB = String(user.phone).replace(/\D/g, "");
          return cleanA === cleanB || item.sellerPhone === user.phone;
        })
      : listings;

    if (filterTab === "active") {
      return base.filter((item) => item.status !== "sold");
    }
    if (filterTab === "sold") {
      return base.filter((item) => item.status === "sold");
    }
    return base;
  }, [listings, user, filterTab]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-6 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-[28px] font-extrabold text-gray-900">
              {t.myAds || "E'lonlar"}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              {lang === "ru"
                ? "Управляйте статусом объявлений, отмечайте проданные или удаляйте лишние"
                : "E’lonlaringiz holatini boshqaring, sotilganini belgilang yoki o‘chiring"}
            </p>
          </div>

          <Link
            href="/add"
            className="inline-flex items-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t.sell || "Sotish"}</span>
          </Link>
        </div>

        {/* Filtr tablari */}
        <div className="flex items-center gap-5 border-b border-gray-200 mb-6">
          <button
            type="button"
            onClick={() => setFilterTab("all")}
            className={`pb-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              filterTab === "all"
                ? "text-gray-900 border-b-2 border-[#c8007d]"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {lang === "ru" ? "Все" : "Barchasi"}
          </button>

          <button
            type="button"
            onClick={() => setFilterTab("active")}
            className={`pb-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              filterTab === "active"
                ? "text-gray-900 border-b-2 border-[#c8007d]"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {lang === "ru" ? "Активные" : "Faol"}
          </button>

          <button
            type="button"
            onClick={() => setFilterTab("sold")}
            className={`pb-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
              filterTab === "sold"
                ? "text-gray-900 border-b-2 border-[#c8007d]"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {lang === "ru" ? "Проданные" : "Sotilgan"}
          </button>
        </div>

        {visibleAds.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-2xs">
            <p className="text-sm font-bold text-gray-900 mb-2">
              {t.noAdsFound || "Mos e’lonlar topilmadi"}
            </p>
            <p className="text-xs text-gray-500 mb-5">
              {lang === "ru"
                ? "Разместите новое объявление, чтобы оно появилось в списке."
                : "Ro‘yxatda ko‘rinishi uchun yangi e’lon joylashtiring."}
            </p>
            <Link
              href="/add"
              className="inline-flex items-center gap-1.5 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.sell || "Sotish"}</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleAds.map((item) => {
              const isSold = item.status === "sold";
              const priceNum = Number(item.price) || 0;
              const priceText =
                priceNum > 0
                  ? item.isFromPrice
                    ? `${formatPrice(priceNum)} ${currency} ${
                        t.priceFromPrefix || "dan"
                      }`
                    : `${formatPrice(priceNum)} ${currency}`
                  : t.negotiable || "Kelishilgan";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-100 p-3.5 shadow-2xs flex gap-4 items-center"
                >
                  <Link
                    href={`/listing/${item.id}`}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#f3f3f4] shrink-0 block"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover ${
                        isSold ? "opacity-60 grayscale" : ""
                      }`}
                    />
                    {isSold && (
                      <span className="absolute top-1.5 left-1.5 bg-gray-900 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                        {t.soldBadge || "SOTILDI"}
                      </span>
                    )}
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/listing/${item.id}`}
                      className="text-sm font-extrabold text-gray-900 hover:text-[#c8007d] line-clamp-1 transition"
                    >
                      {item.title}
                    </Link>

                    <p className="text-sm font-bold text-[#c8007d] mt-0.5">
                      {priceText}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400 mt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#c8007d]" />
                        {getCityLabel(item.city)}
                      </span>
                      <span>{localizeDateLabel(item.createdAt, lang)}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => toggleSoldStatus(item.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                          isSold
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-[#f3f3f4] text-gray-800 hover:bg-gray-200"
                        }`}
                      >
                        {isSold ? (
                          <>
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>
                              {lang === "ru" ? "Вернуть в активные" : "Faollashtirish"}
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {lang === "ru" ? "Отметить проданным" : "Sotildi deb belgilash"}
                            </span>
                          </>
                        )}
                      </button>

                      <Link
                        href={`/listing/${item.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#f3f3f4] hover:bg-gray-200 text-[11px] font-semibold text-gray-700 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{lang === "ru" ? "Открыть" : "Ko‘rish"}</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteListing(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-[11px] font-bold text-red-600 transition cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{t.delete || "O‘chirish"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

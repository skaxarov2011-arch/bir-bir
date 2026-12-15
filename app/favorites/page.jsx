"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Store, Sparkles, User, Phone, ArrowUpRight } from "lucide-react";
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

export default function FavoritesPage() {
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

  const [activeTab, setActiveTab] = useState("ads"); // "ads" | "profiles"

  const currency = t.currency || (lang === "ru" ? "сум" : "so'm");

  const favoriteListings = useMemo(() => {
    return listings.filter((item) => favorites.includes(item.id));
  }, [listings, favorites]);

  const favoriteProfiles = useMemo(() => {
    const seen = new Map();
    for (const item of favoriteListings) {
      const key = item.sellerPhone || item.sellerName || `seller-${item.id}`;
      if (!seen.has(key)) {
        seen.set(key, {
          key,
          name: item.sellerName || (lang === "ru" ? "Продавец" : "Sotuvchi"),
          phone: item.sellerPhone || "",
          city: item.city || "Samarqand",
          adsCount: 1,
        });
      } else {
        seen.get(key).adsCount += 1;
      }
    }
    return Array.from(seen.values());
  }, [favoriteListings, lang]);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-6 pb-12">
        {/* Sarlavha va E'lonlar / Profillar tablari */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-[28px] font-extrabold text-gray-900 mb-4">
            {t.favorites || "Sevimlilar"}
          </h1>

          <div className="flex items-center gap-6 border-b border-gray-100">
            <button
              type="button"
              onClick={() => setActiveTab("ads")}
              className={`pb-2.5 text-sm font-bold transition cursor-pointer relative ${
                activeTab === "ads"
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              {lang === "ru" ? "Объявления" : "E'lonlar"}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("profiles")}
              className={`pb-2.5 text-sm font-bold transition cursor-pointer relative ${
                activeTab === "profiles"
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              {lang === "ru" ? "Профили" : "Profillar"}
            </button>
          </div>
        </div>

        {/* Tab 1: Sevimli e'lonlar */}
        {activeTab === "ads" ? (
          favoriteListings.length === 0 ? (
            <div className="rounded-3xl bg-[#f7f7f8] p-10 text-center mb-8">
              <p className="text-sm font-bold text-gray-900 mb-1.5">
                {lang === "ru"
                  ? "В избранном пока пусто"
                  : "Sevimlilar ro‘yxati hozircha bo‘sh"}
              </p>
              <p className="text-xs text-gray-500 mb-4">
                {lang === "ru"
                  ? "Нажмите на сердечко на объявлении, чтобы сохранить его здесь."
                  : "Yoqqan e’lonlardagi yurakcha tugmasini bosib, shu yerda saqlang."}
              </p>
              <Link
                href="/"
                className="inline-block bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
              >
                {t.backHome || "Bosh sahifaga qaytish"}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
              {favoriteListings.map((item) => {
                const priceNum = Number(item.price) || 0;
                const photoCount = Array.isArray(item.images)
                  ? item.images.length
                  : 1;
                const photoBadge = `${Math.min(photoCount * 4, 10)}/10`;

                return (
                  <div key={item.id} className="group flex flex-col">
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#f3f3f4]">
                      <Link
                        href={`/listing/${item.id}`}
                        className="block w-full h-full"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
                        />
                      </Link>

                      {/* Yuqori chap badge: Do'kon / Narx kelishiladi */}
                      {item.isStore ? (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-gray-800/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
                          <Store className="w-3 h-3" />
                          <span>{lang === "ru" ? "Магазин" : "Do'kon"}</span>
                        </span>
                      ) : priceNum <= 0 ? (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 text-gray-900 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                          <Sparkles className="w-3 h-3 text-[#c8007d]" />
                          <span>
                            {lang === "ru"
                              ? "Цена договорная"
                              : "Narx kelishiladi"}
                          </span>
                        </span>
                      ) : null}

                      {/* Yuqori o'ng ko'rsatkich (skrinshotdagi kabi) */}
                      <span className="absolute top-2.5 right-2.5 bg-gray-800/75 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                        {photoBadge}
                      </span>

                      {/* Pastki o'ng yurakcha tugmasi */}
                      <button
                        type="button"
                        onClick={() => toggleFavorite(item.id)}
                        aria-label={t.favorites || "Sevimlilar"}
                        className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-xs flex items-center justify-center transition cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-[#c8007d] text-[#c8007d]" />
                      </button>
                    </div>

                    <Link href={`/listing/${item.id}`} className="pt-2.5 block">
                      <p className="text-[14px] sm:text-[15px] font-extrabold text-gray-900 leading-tight">
                        {priceNum > 0
                          ? `${formatPrice(priceNum)} ${currency}`
                          : t.negotiable || "Kelishilgan"}
                      </p>
                      <h2 className="text-xs text-gray-700 group-hover:text-[#c8007d] line-clamp-1 mt-0.5 transition">
                        {item.title}
                      </h2>
                      <p className="text-[11px] text-gray-400 mt-1">
                        {getCityLabel(item.city)}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {localizeDateLabel(item.createdAt, lang)}
                      </p>
                    </Link>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          /* Tab 2: Sevimli sotuvchi profillari */
          favoriteProfiles.length === 0 ? (
            <div className="rounded-3xl bg-[#f7f7f8] p-10 text-center mb-8">
              <p className="text-sm font-bold text-gray-900 mb-1.5">
                {lang === "ru"
                  ? "Сохранённых профилей пока нет"
                  : "Saqlangan profillar hozircha yo‘q"}
              </p>
              <p className="text-xs text-gray-500">
                {lang === "ru"
                  ? "Добавьте объявление продавца в избранное, чтобы его профиль появился здесь."
                  : "Sotuvchi e’lonini sevimlilarga qo‘shsangiz, uning profili shu yerda ko‘rinadi."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {favoriteProfiles.map((prof) => (
                <div
                  key={prof.key}
                  className="rounded-2xl border border-gray-100 bg-[#fafafa] p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-pink-50 text-[#c8007d] flex items-center justify-center font-extrabold shrink-0">
                      {prof.name?.charAt(0)?.toUpperCase() || (
                        <User className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-gray-900 truncate">
                        {prof.name}
                      </p>
                      {prof.phone && (
                        <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3 text-[#c8007d]" />
                          {formatUzPhone(prof.phone)}
                        </p>
                      )}
                      <p className="text-[11px] text-gray-400">
                        {getCityLabel(prof.city)} • {prof.adsCount}{" "}
                        {t.adsCount || "ta e’lon"}
                      </p>
                    </div>
                  </div>

                  {prof.phone && (
                    <Link
                      href={`/seller/${encodeURIComponent(prof.phone)}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#c8007d] hover:underline shrink-0"
                    >
                      <span>{lang === "ru" ? "Открыть" : "Ko‘rish"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )
        )}

        {/* Skrinshotdagi pushti promo-banner: BirBir ilovasida narx o'zgarishini kuzatib boring */}
        <section className="rounded-3xl bg-gradient-to-r from-[#f8e7f2] via-[#fceef7] to-[#f7e5f2] px-6 sm:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="max-w-md text-center md:text-left">
            <h2 className="text-lg sm:text-[21px] font-extrabold text-gray-900 leading-snug">
              {lang === "ru"
                ? "Следите за изменением цен в приложении BirBir"
                : "BirBir ilovasida narx o'zgarishini kuzatib boring"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {lang === "ru"
                ? "Скачайте приложение по QR-коду"
                : "Ilovani QR-kod orqali yuklab oling"}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-4">
              <Link
                href="/add"
                className="bg-[#1b1b1d] hover:bg-black text-white rounded-xl px-3.5 py-2 flex items-center gap-2 transition"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
                  <path fill="#00d2ff" d="M3 2.5v19l10.5-9.5L3 2.5z" />
                  <path fill="#00f076" d="M13.5 12L3 2.5l14 8-3.5 1.5z" />
                  <path fill="#ff3a44" d="M13.5 12l3.5 1.5-14 8L13.5 12z" />
                  <path
                    fill="#ffd500"
                    d="M17 10.5L21 12l-4 1.5-3.5-1.5 3.5-1.5z"
                  />
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[8px] text-gray-300">
                    {lang === "ru" ? "Доступно в" : "Mavjud"}
                  </span>
                  <span className="block text-xs font-bold mt-0.5">
                    Google Play
                  </span>
                </div>
              </Link>

              <Link
                href="/add"
                className="bg-[#1b1b1d] hover:bg-black text-white rounded-xl px-3.5 py-2 flex items-center gap-2 transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current shrink-0"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.3c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-1.01 2.96 1.07.08 2.16-.53 2.83-1.34z" />
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[8px] text-gray-300">
                    {lang === "ru" ? "Загрузите в" : "Yuklab oling"}
                  </span>
                  <span className="block text-xs font-bold mt-0.5">
                    App Store
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=180&q=80"
              alt="BirBir promo"
              className="hidden sm:block w-24 h-20 object-cover rounded-2xl shadow-xs"
            />
            <div className="w-24 h-24 rounded-2xl bg-white p-2 shadow-xs flex items-center justify-center">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https://birbir.uz"
                alt="BirBir QR"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

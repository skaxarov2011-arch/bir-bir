"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="bg-[#f8f8f9] border-t border-gray-200/80 text-gray-600 mt-auto">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-gray-200/70">
          <div>
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-[#c8007d] lowercase"
            >
              birbir
            </Link>
            <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">
              {lang === "ru"
                ? "Удобная площадка объявлений для покупки и продажи товаров и услуг по всему Узбекистану."
                : "O‘zbekiston bo‘ylab tovar va xizmatlarni sotib olish hamda sotish uchun qulay e’lonlar platformasi."}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-900 mb-3">
              {lang === "ru" ? "Покупателям" : "Xaridorlarga"}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-[#c8007d] transition">
                  {t.allCategories || "Barcha kategoriyalar"}
                </Link>
              </li>
              <li>
                <Link
                  href="/favorites"
                  className="hover:text-[#c8007d] transition"
                >
                  {t.favorites || "Sevimlilar"}
                </Link>
              </li>
              <li>
                <Link
                  href="/messages"
                  className="hover:text-[#c8007d] transition"
                >
                  {t.messages || "Xabarlar"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-900 mb-3">
              {lang === "ru" ? "Продавцам" : "Sotuvchilarga"}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/add" className="hover:text-[#c8007d] transition">
                  {t.sell || "Sotish"}
                </Link>
              </li>
              <li>
                <Link
                  href="/my-ads"
                  className="hover:text-[#c8007d] transition"
                >
                  {t.myAds || "E'lonlar"}
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="hover:text-[#c8007d] transition"
                >
                  {t.profile || "Profil"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-900 mb-3">
              {lang === "ru" ? "Помощь и правила" : "Yordam va qoidalar"}
            </h3>
            <ul className="space-y-2 text-xs text-gray-500">
              <li>
                {lang === "ru"
                  ? "Правила размещения объявлений"
                  : "E’lon joylashtirish qoidalari"}
              </li>
              <li>
                {lang === "ru"
                  ? "Безопасные сделки"
                  : "Xavfsiz savdo tavsiyalari"}
              </li>
              <li>
                {lang === "ru"
                  ? "Служба поддержки: +998 (71) 200-00-00"
                  : "Qo‘llab-quvvatlash: +998 (71) 200-00-00"}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400">
          <p>© {year} birbir.uz</p>
          <p>
            {lang === "ru"
              ? "Все права защищены."
              : "Barcha huquqlar himoyalangan."}
          </p>
        </div>
      </div>
    </footer>
  );
}

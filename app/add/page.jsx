"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PlusCircle, Upload, X } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useListings } from "@/context/ListingsContext";
import { useAuth } from "@/context/AuthContext";
import { useLocation, UZBEKISTAN_REGIONS } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORY_SLUGS = [
  "transport",
  "kids",
  "electronics",
  "clothing",
  "home",
  "men-clothing",
  "beauty",
  "appliances",
  "jewelry",
  "construction",
  "real-estate",
  "services",
  "jobs",
];

export default function AddListingPage() {
  const router = useRouter();

  const listingsContext = useListings() || {};
  const addListing = listingsContext.addListing || (() => {});

  const auth = useAuth() || {};
  const user = auth.user || null;

  const locationContext = useLocation() || {};
  const selectedCity = locationContext.selectedCity || "Samarqand";

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const initialCity =
    selectedCity && selectedCity !== "Barcha hududlar"
      ? selectedCity
      : "Samarqand";

  const [title, setTitle] = useState("");
  const [categorySlug, setCategorySlug] = useState("electronics");
  const [price, setPrice] = useState("");
  const [isFromPrice, setIsFromPrice] = useState(false);
  const [city, setCity] = useState(initialCity);
  const [image, setImage] = useState("");
  const [fileError, setFileError] = useState("");
  const [description, setDescription] = useState("");
  const [sellerName, setSellerName] = useState(user?.name || "");
  const [sellerPhone, setSellerPhone] = useState(
    user?.phone || "+998901234567"
  );

  const categoryLabels = t.categories || {};
  const cityOptions = UZBEKISTAN_REGIONS.filter(
    (r) => r.value !== "Barcha hududlar"
  );

  const handleFileChange = (e) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError(
        lang === "ru"
          ? "Выберите файл изображения (JPG, PNG, WEBP)."
          : "Iltimos, rasm faylini tanlang (JPG, PNG, WEBP)."
      );
      return;
    }

    // localStorage hajmini saqlash uchun ~2.5 MB cheklov
    if (file.size > 2.5 * 1024 * 1024) {
      setFileError(
        lang === "ru"
          ? "Размер фото не должен превышать 2.5 МБ."
          : "Rasm hajmi 2.5 MB dan oshmasligi kerak."
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addListing({
      title: title.trim(),
      categorySlug,
      price: Number(price) || 0,
      isFromPrice,
      city,
      image: image.trim(),
      description: description.trim(),
      sellerName:
        (sellerName || "").trim() ||
        user?.name ||
        t.guest ||
        "Foydalanuvchi",
      sellerPhone: (sellerPhone || "").trim() || user?.phone || "+998900000000",
    });

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[820px] w-full mx-auto px-4 sm:px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backHome || "Bosh sahifaga qaytish"}
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xs">
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-6">
            {t.sell || "Sotish"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t.titleLabel || "Sarlavha"}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  lang === "ru"
                    ? "Например: iPhone 15 Pro Max"
                    : "Masalan: iPhone 15 Pro Max"
                }
                className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.categoryLabel || "Kategoriya"}
                </label>
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none"
                >
                  {CATEGORY_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {categoryLabels[slug] || slug}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.cityLabel || "Shahar"}
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm bg-white focus:outline-none"
                >
                  {cityOptions.map((c) => (
                    <option key={c.value} value={c.value}>
                      {lang === "ru" ? c.ru : c.uz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.priceLabel || "Narxi (so'm)"}
                </label>
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="100000"
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl bg-[#f8f8f9] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isFromPrice}
                  onChange={(e) => setIsFromPrice(e.target.checked)}
                  className="accent-[#c8007d] w-4 h-4"
                />
                <span className="text-xs font-semibold text-gray-700">
                  {lang === "ru"
                    ? "Цена указана «от»"
                    : "Narx «...dan» ko‘rinishida"}
                </span>
              </label>
            </div>

            {/* Rasm yuklash: fayl + URL */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-gray-700">
                {lang === "ru"
                  ? "Фотография объявления"
                  : "E’lon rasmi"}
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-gray-300 hover:border-[#c8007d] bg-[#fcfcfd] text-xs font-bold text-gray-700 hover:text-[#c8007d] transition cursor-pointer shrink-0">
                  <Upload className="w-4 h-4" />
                  <span>
                    {lang === "ru" ? "Загрузить фото" : "Fayldan rasm tanlash"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <input
                  type="url"
                  value={image.startsWith("data:") ? "" : image}
                  onChange={(e) => {
                    setFileError("");
                    setImage(e.target.value);
                  }}
                  placeholder={
                    lang === "ru"
                      ? "Или вставьте ссылку на фото (https://...)"
                      : "Yoki rasm havolasini kiriting (https://...)"
                  }
                  className="flex-1 border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              {fileError && (
                <p className="text-xs font-semibold text-red-600">{fileError}</p>
              )}

              {image && (
                <div className="relative inline-block mt-2">
                  <img
                    src={image}
                    alt="Preview"
                    className="w-36 h-24 object-cover rounded-xl border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => setImage("")}
                    aria-label={t.delete || "O‘chirish"}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.nameLabel || "Ismingiz"}
                </label>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder={t.namePlaceholder || "Masalan: Sardor"}
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.phoneLabel || "Telefon raqam"}
                </label>
                <input
                  type="text"
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  placeholder="+998901234567"
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t.descLabel || "Tavsif"}
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  lang === "ru"
                    ? "Опишите состояние, комплектацию и детали..."
                    : "Holati, komplektatsiyasi va qo‘shimcha ma’lumotlarni yozing..."
                }
                className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <Link
                href="/"
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                {t.cancel || "Bekor qilish"}
              </Link>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t.sell || "Sotish"}</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

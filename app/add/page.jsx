// Fayl manzili: app/add/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PlusCircle, CheckCircle2 } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import { categories } from "@/data/categories";
import { useListings } from "@/context/ListingsContext";
import { useLocation } from "@/context/LocationContext";

export default function AddListingPage() {
  const router = useRouter();
  const { addListing } = useListings();
  const { city } = useLocation();

  const defaultCategory = categories?.[0]?.slug || "smartfonlar";

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("so'm");
  const [categorySlug, setCategorySlug] = useState(defaultCategory);
  const [listingCity, setListingCity] = useState(city || "Samarqand");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const numericPrice = Number(String(price).replace(/[^\d.]/g, ""));

    if (!trimmedTitle) {
      setError("Iltimos, e'lon sarlavhasini kiriting.");
      return;
    }

    if (!numericPrice || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError("Iltimos, to'g'ri narx kiriting (0 dan katta son).");
      return;
    }

    const newListing = {
      id: `past-user-${Date.now()}`,
      title: trimmedTitle,
      price: numericPrice,
      currency,
      city: listingCity.trim() || city || "Samarqand",
      categorySlug,
      createdAt: "Hozirgina",
      image: image.trim(),
      description: description.trim(),
    };

    addListing(newListing);
    setSubmitted(true);

    setTimeout(() => {
      router.push(`/listing/${newListing.id}`);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pt-6 pb-14">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#c8007d] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bosh sahifaga qaytish</span>
          </Link>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8">
          <div className="mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Yangi e&apos;lon joylashtirish
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Mahsulot yoki xizmat haqidagi ma&apos;lumotlarni to&apos;ldiring.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {error}
            </div>
          )}

          {submitted && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>E&apos;lon muvaffaqiyatli qo&apos;shildi! Yo&apos;naltirilmoqda...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">
                E&apos;lon nomi *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: iPhone 15 Pro 256GB holati a'lo"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#c8007d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Narx *
                </label>
                <input
                  type="number"
                  min="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Masalan: 2500000"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#c8007d]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Valyuta
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:border-[#c8007d]"
                >
                  <option value="so'm">so&apos;m</option>
                  <option value="y.e.">y.e.</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Kategoriya
                </label>
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:border-[#c8007d]"
                >
                  {categories.map((cat) => (
                    <option key={cat.slug || cat.name} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Shahar / Hudud
                </label>
                <input
                  type="text"
                  value={listingCity}
                  onChange={(e) => setListingCity(e.target.value)}
                  placeholder="Samarqand"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#c8007d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">
                Rasm havolasi (ixtiyoriy)
              </label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#c8007d]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">
                Tavsif
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Holati, komplektatsiyasi, yetkazib berish yoki kelishish shartlari..."
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#c8007d]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#c8007d] hover:bg-[#a90069] text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>E&apos;lonni joylashtirish</span>
            </button>
          </form>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
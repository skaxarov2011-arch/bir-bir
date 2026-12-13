// Fayl manzili: app/post-ad/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PlusCircle } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import { categories } from "@/data/categories";
import { locations } from "@/data/locations";
import { useLocation } from "@/context/LocationContext";
import { useListings } from "@/context/ListingsContext";

export default function PostAdPage() {
  const router = useRouter();
  const { city } = useLocation();
  const { addListing } = useListings();

  const [title, setTitle] = useState("");
  const [categorySlug, setCategorySlug] = useState("avtomobillar");
  const [price, setPrice] = useState("");
  const [negotiable, setNegotiable] = useState(false);
  const [selectedCity, setSelectedCity] = useState(city || "Samarqand");
  const [phone, setPhone] = useState("+998 ");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addListing({
      title: title.trim(),
      categorySlug,
      price: negotiable ? 0 : Number(price || 0),
      negotiable,
      city: selectedCity,
      phone: phone.trim() || "+998 90 123 45 67",
      image: imageUrl.trim(),
      description: description.trim(),
    });

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 pb-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#c8007d] mb-4 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 mb-6">
            <PlusCircle className="w-6 h-6 text-[#c8007d]" />
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Yangi e&apos;lon joylash
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">
                E&apos;lon sarlavhasi *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: iPhone 15 Pro 256GB holati zo'r"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Kategoriya
                </label>
                <select
                  value={categorySlug}
                  onChange={(e) => setCategorySlug(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm bg-white outline-none focus:border-[#c8007d]"
                >
                  {categories
                    .filter((cat) => cat.slug !== "barcha")
                    .map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Shahar / Hudud
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm bg-white outline-none focus:border-[#c8007d]"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Narxi (so&apos;mda)
                </label>
                <input
                  type="number"
                  disabled={negotiable}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Masalan: 1500000"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d] disabled:bg-gray-100"
                />
              </div>

              <label className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl border border-gray-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={(e) => setNegotiable(e.target.checked)}
                  className="w-4 h-4 accent-[#c8007d]"
                />
                <span className="text-sm text-gray-700">Narx kelishiladi</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Telefon raqam
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1.5">
                  Rasm havolasi (ixtiyoriy)
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... yoki /images/rasm.jpg"
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-1.5">
                Tavsif
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mahsulot yoki xizmat haqida batafsil yozing..."
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#c8007d] hover:bg-[#ad006b] text-white font-semibold py-3 px-6 rounded-xl cursor-pointer transition"
            >
              E&apos;lonni joylash
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
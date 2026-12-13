// Fayl manzili: app/listing/[id]/page.js
"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Heart,
  ShieldCheck,
  Package,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import ListingCard from "@/components/listing/ListingCard";
import { useListings } from "@/context/ListingsContext";

function formatPrice(price, currency = "so'm") {
  if (price === null || price === undefined || price === "") {
    return "Kelishilgan";
  }
  if (typeof price === "number" && !Number.isNaN(price)) {
    return `${price.toLocaleString("ru-RU")} ${currency}`;
  }
  const numeric = Number(String(price).replace(/[^\d.]/g, ""));
  if (!Number.isNaN(numeric) && numeric > 0) {
    return `${numeric.toLocaleString("ru-RU")} ${currency}`;
  }
  return String(price);
}

export default function ListingDetailPage() {
  const params = useParams();
  const id = params?.id;
  const { listings } = useListings();

  const [liked, setLiked] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const listing = useMemo(() => {
    return listings.find((item) => String(item.id) === String(id));
  }, [listings, id]);

  const similarListings = useMemo(() => {
    if (!listing) return [];
    const sameCategory = listings.filter(
      (item) =>
        String(item.id) !== String(listing.id) &&
        item.categorySlug === listing.categorySlug
    );
    const others = listings.filter(
      (item) =>
        String(item.id) !== String(listing.id) &&
        item.categorySlug !== listing.categorySlug
    );
    return [...sameCategory, ...others].slice(0, 5);
  }, [listings, listing]);

  if (!listing) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex flex-col pb-14 md:pb-0">
        <TopBar />
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-12 text-center">
          <div className="bg-white rounded-3xl border border-gray-100 p-10 max-w-lg mx-auto">
            <h1 className="text-xl font-bold text-gray-900">
              E&apos;lon topilmadi
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Bu e&apos;lon o&apos;chirilgan bo&apos;lishi yoki havola noto&apos;g&apos;ri kiritilgan bo&apos;lishi mumkin.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 mt-6 bg-[#c8007d] hover:bg-[#a90069] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Bosh sahifaga qaytish</span>
            </Link>
          </div>
        </main>
        <Footer />
        <MobileNav />
      </div>
    );
  }

  const imageSrc = listing?.image || listing?.images?.[0] || "";
  const formattedPrice = formatPrice(
    listing?.price,
    listing?.currency || "so'm"
  );

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col pb-14 md:pb-0">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 pt-6 pb-14">
        {/* Orqaga qaytish */}
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#c8007d] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Barcha e&apos;lonlarga qaytish</span>
          </Link>
        </div>

        {/* Asosiy blok: Rasm + Ma'lumot va tugmalar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-3xl border border-gray-100 p-4 sm:p-6">
          {/* Chap tomon: Rasm */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center">
              {imageSrc && !imgFailed ? (
                <img
                  src={imageSrc}
                  alt={listing.title || "E'lon rasmi"}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-pink-100 via-fuchsia-100 to-purple-100 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/90 flex items-center justify-center mb-3">
                    <Package className="w-8 h-8 text-[#c8007d]" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">
                    {listing.title}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* O'ng tomon: Narx, sarlavha, joylashuv, tugmalar */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-block text-xs font-medium bg-pink-50 text-[#c8007d] px-3 py-1 rounded-full">
                  {listing.categorySlug || "E'lon"}
                </span>

                <button
                  type="button"
                  onClick={() => setLiked((prev) => !prev)}
                  aria-label="Sevimlilarga qo'shish"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#c8007d] transition cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      liked ? "fill-[#c8007d] text-[#c8007d]" : "text-gray-600"
                    }`}
                  />
                </button>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-3 leading-snug">
                {listing.title}
              </h1>

              <p className="text-2xl sm:text-3xl font-extrabold text-[#c8007d] mt-3">
                {formattedPrice}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{listing.city || "Samarqand"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>Joylashtirildi: {listing.createdAt || "Bugun"}</span>
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-sm font-bold text-gray-900 mb-1.5">
                  Tavsif
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {listing.description ||
                    `${listing.title} sotiladi. Holati yaxshi, batafsil ma'lumot va kelishish uchun sotuvchi bilan bog'laning.`}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-gray-100 space-y-2.5">
              <button
                type="button"
                onClick={() => setShowPhone((prev) => !prev)}
                className="w-full bg-[#c8007d] hover:bg-[#a90069] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>
                  {showPhone ? "+998 90 123 45 67" : "Telefon raqamini ko'rsatish"}
                </span>
              </button>

              <Link
                href="/chat"
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 text-[#c8007d]" />
                <span>Sotuvchiga yozish</span>
              </Link>

              <div className="flex items-center gap-2 text-xs text-gray-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Xavfsiz kelishuv uchun oldindan to&apos;lov o&apos;tkazmang</span>
              </div>
            </div>
          </div>
        </div>

        {/* O'xshash e'lonlar */}
        {similarListings.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
              O&apos;xshash e&apos;lonlar
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {similarListings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
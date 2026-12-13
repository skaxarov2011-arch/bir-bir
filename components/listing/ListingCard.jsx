// Fayl manzili: components/listing/ListingCard.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Smartphone,
  Laptop,
  Sofa,
  Shirt,
  Watch,
  Headphones,
  Bike,
  Sparkles,
  Package,
} from "lucide-react";
import { useListings } from "@/context/ListingsContext";

const CATEGORY_VISUALS = {
  smartfonlar: {
    bg: "from-violet-100 via-fuchsia-100 to-pink-100",
    accent: "text-[#c8007d]",
    badge: "Smartfon",
    Icon: Smartphone,
  },
  elektronika: {
    bg: "from-sky-100 via-blue-100 to-indigo-100",
    accent: "text-blue-700",
    badge: "Elektronika",
    Icon: Laptop,
  },
  "mebel-va-interyer": {
    bg: "from-amber-100 via-orange-100 to-yellow-100",
    accent: "text-amber-700",
    badge: "Mebel",
    Icon: Sofa,
  },
  "erkaklar-kiyimi": {
    bg: "from-emerald-100 via-teal-100 to-cyan-100",
    accent: "text-emerald-700",
    badge: "Kiyim-kechak",
    Icon: Shirt,
  },
  "gozallik-va-salomatlik": {
    bg: "from-rose-100 via-pink-100 to-purple-100",
    accent: "text-rose-600",
    badge: "Go'zallik",
    Icon: Sparkles,
  },
  "sport-va-dam-olish": {
    bg: "from-lime-100 via-green-100 to-emerald-100",
    accent: "text-green-700",
    badge: "Sport",
    Icon: Bike,
  },
};

function getVisualConfig(listing) {
  const slug = String(listing?.categorySlug || "").toLowerCase();
  const title = String(listing?.title || "").toLowerCase();

  if (title.includes("soat")) {
    return {
      bg: "from-slate-200 via-zinc-100 to-stone-200",
      accent: "text-slate-700",
      badge: "Aksessuar",
      Icon: Watch,
    };
  }
  if (title.includes("quloqchin") || title.includes("sony")) {
    return {
      bg: "from-indigo-100 via-purple-100 to-pink-100",
      accent: "text-indigo-700",
      badge: "Audio",
      Icon: Headphones,
    };
  }

  return (
    CATEGORY_VISUALS[slug] || {
      bg: "from-gray-100 via-slate-100 to-zinc-100",
      accent: "text-[#c8007d]",
      badge: "E'lon",
      Icon: Package,
    }
  );
}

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

export default function ListingCard({ listing }) {
  const { isFavorite, toggleFavorite } = useListings();
  const [imgFailed, setImgFailed] = useState(false);

  const liked = isFavorite(listing?.id);
  const imageSrc = listing?.image || listing?.images?.[0] || "";
  const { bg, accent, badge, Icon } = getVisualConfig(listing);
  const formattedPrice = formatPrice(listing?.price, listing?.currency || "so'm");

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <Link href={`/listing/${listing.id}`} className="block w-full h-full">
          {imageSrc && !imgFailed ? (
            <img
              src={imageSrc}
              alt={listing.title || "E'lon rasmi"}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${bg} flex flex-col items-center justify-center p-4 text-center select-none`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/85 shadow-2xs flex items-center justify-center mb-2">
                <Icon className={`w-7 h-7 ${accent}`} />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-700 bg-white/75 px-2.5 py-0.5 rounded-full">
                {badge}
              </span>
              <span className="text-xs font-medium text-gray-800 line-clamp-1 mt-1.5 px-2">
                {listing.title}
              </span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(listing.id);
          }}
          aria-label="Sevimlilarga qo'shish"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 shadow-xs flex items-center justify-center hover:scale-105 transition cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition ${
              liked ? "fill-[#c8007d] text-[#c8007d]" : "text-gray-600"
            }`}
          />
        </button>
      </div>

      <Link
        href={`/listing/${listing.id}`}
        className="p-3.5 flex-1 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-[#c8007d] transition">
            {listing.title}
          </h3>
          <p className="text-base font-bold text-[#c8007d] mt-1.5">
            {formattedPrice}
          </p>
        </div>

        <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400">
          <span>{listing.city || "Samarqand"}</span>
          <span>{listing.createdAt || "Bugun"}</span>
        </div>
      </Link>
    </div>
  );
}
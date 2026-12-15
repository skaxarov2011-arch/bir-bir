"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ListingsContext = createContext(null);

const CUSTOM_LISTINGS_KEY = "birbir_custom_listings_v1";
const FAVORITES_KEY = "birbir_favorites_v1";
const MESSAGES_KEY = "birbir_messages_v1";
const VIEWS_KEY = "birbir_views_v1";

const DEFAULT_LISTINGS = [
  {
    id: "seed-1",
    title: "Bolalar uchun chodir-uycha",
    categorySlug: "kids",
    price: 100000,
    city: "Samarqand",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=600&q=80",
    description: "Yangi holatda, uy va hovli uchun qulay bolalar chodiri.",
    sellerName: "Aziza",
    sellerPhone: "+998915551122",
    status: "active",
    createdAt: "Bugun, 17:50",
    views: 24,
  },
  {
    id: "seed-2",
    title: "67 vatt quvvatlagich",
    categorySlug: "electronics",
    price: 50000,
    city: "Samarqand",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80",
    description: "Smartfonlar uchun tez quvvatlovchi adapter va kabel.",
    sellerName: "Jasur",
    sellerPhone: "+998902223344",
    status: "active",
    createdAt: "Bugun, 17:41",
    views: 41,
  },
  {
    id: "seed-3",
    title: "novey 104",
    categorySlug: "electronics",
    price: 150000,
    city: "Samarqand",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    description: "Ishonchli batareyali, 2 SIM-kartali ixcham telefon.",
    sellerName: "Dilshod",
    sellerPhone: "+998933445566",
    status: "active",
    createdAt: "Bugun, 17:39",
    views: 58,
  },
  {
    id: "seed-4",
    title: "Artfone C1+4g",
    categorySlug: "electronics",
    price: 200000,
    city: "Samarqand",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    description: "Katta raqamli va ovozi baland telefon.",
    sellerName: "Otabek",
    sellerPhone: "+998977889900",
    status: "active",
    createdAt: "Bugun, 17:36",
    views: 33,
  },
  {
    id: "seed-5",
    title: "ansambl,dastro'mol",
    categorySlug: "home",
    price: 3500000,
    isFromPrice: true,
    city: "Samarqand",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    description: "Sifatli matodan ishlangan, uy interyeri uchun chiroyli to‘plam.",
    sellerName: "Madina",
    sellerPhone: "+998911234567",
    status: "active",
    createdAt: "Bugun, 17:33",
    views: 19,
  },
  {
    id: "seed-6",
    title: "Chevrolet Cobalt 2022 yil",
    categorySlug: "transport",
    price: 138000000,
    city: "Toshkent",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80",
    description: "Yaxshi holatda, kraska toza, hujjatlari joyida.",
    sellerName: "Sardor",
    sellerPhone: "+998901112233",
    status: "active",
    createdAt: "Bugun, 16:20",
    views: 112,
  },
  {
    id: "seed-7",
    title: "Ayollar bahorgi ko‘ylak va bluzka",
    categorySlug: "clothing",
    price: 165000,
    city: "Namangan",
    image:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    description: "Yengil va qulay mato, barcha o‘lchamlar mavjud.",
    sellerName: "Nilufar",
    sellerPhone: "+998905556677",
    status: "active",
    createdAt: "Bugun, 15:10",
    views: 29,
  },
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80";

export function ListingsProvider({ children }) {
  const [customListings, setCustomListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [messages, setMessages] = useState([]);
  const [viewsMap, setViewsMap] = useState({});

  useEffect(() => {
    try {
      const savedCustom = localStorage.getItem(CUSTOM_LISTINGS_KEY);
      if (savedCustom) {
        const parsed = JSON.parse(savedCustom);
        if (Array.isArray(parsed)) setCustomListings(parsed);
      }

      const savedFavs = localStorage.getItem(FAVORITES_KEY);
      if (savedFavs) {
        const parsed = JSON.parse(savedFavs);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }

      const savedMsgs = localStorage.getItem(MESSAGES_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs);
        if (Array.isArray(parsed)) setMessages(parsed);
      }

      const savedViews = localStorage.getItem(VIEWS_KEY);
      if (savedViews) {
        const parsed = JSON.parse(savedViews);
        if (parsed && typeof parsed === "object") setViewsMap(parsed);
      }
    } catch {}
  }, []);

  const persistCustom = (next) => {
    setCustomListings(next);
    try {
      localStorage.setItem(CUSTOM_LISTINGS_KEY, JSON.stringify(next));
    } catch {}
  };

  const addListing = (data) => {
    const nowTime = new Date().toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newItem = {
      id: `ad-${Date.now()}`,
      title: data.title || "Yangi e'lon",
      categorySlug: data.categorySlug || "clothing",
      price: Number(data.price) || 0,
      city: data.city || "Samarqand",
      image:
        data.image && String(data.image).trim().length > 0
          ? String(data.image).trim()
          : FALLBACK_IMAGE,
      description: data.description || "",
      sellerName: data.sellerName || "Foydalanuvchi",
      sellerPhone: data.sellerPhone || "+998900000000",
      status: "active",
      createdAt: `Bugun, ${nowTime}`,
      views: 1,
    };
    persistCustom([newItem, ...customListings]);
    return newItem;
  };

  const editListing = (id, patch) => {
    const updated = customListings.map((item) =>
      String(item.id) === String(id) ? { ...item, ...patch } : item
    );
    persistCustom(updated);
  };

  const toggleSoldStatus = (id) => {
    const updated = customListings.map((item) => {
      if (String(item.id) !== String(id)) return item;
      const nextStatus = item.status === "sold" ? "active" : "sold";
      return { ...item, status: nextStatus };
    });
    persistCustom(updated);
  };

  const deleteListing = (id) => {
    const updated = customListings.filter(
      (item) => String(item.id) !== String(id)
    );
    persistCustom(updated);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const incrementViews = (id) => {
    if (!id) return;
    setViewsMap((prev) => {
      const next = { ...prev, [id]: (prev[id] || 0) + 1 };
      try {
        localStorage.setItem(VIEWS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const sendMessage = (payload) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      listingId: payload.listingId || "general",
      listingTitle: payload.listingTitle || "Umumiy suhbat",
      sellerName: payload.sellerName || "Sotuvchi",
      sellerPhone: payload.sellerPhone || "",
      senderName: payload.senderName || "Mehmon",
      text: payload.text || "",
      time: new Date().toLocaleTimeString("uz-UZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => {
      const next = [...prev, newMsg];
      try {
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const combined = [...customListings, ...DEFAULT_LISTINGS].map((item) => ({
    ...item,
    views: (Number(item.views) || 0) + (Number(viewsMap[item.id]) || 0),
  }));

  return (
    <ListingsContext.Provider
      value={{
        listings: combined,
        customListings,
        favorites,
        messages,
        addListing,
        editListing,
        toggleSoldStatus,
        deleteListing,
        toggleFavorite,
        incrementViews,
        sendMessage,
      }}
    >
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings() {
  return useContext(ListingsContext);
}

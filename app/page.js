"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Heart,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Store,
  Briefcase,
  X,
} from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HighlightsBanner from "@/components/home/HighlightsBanner";
import { useListings } from "@/context/ListingsContext";
import { useLocation } from "@/context/LocationContext";
import { useLanguage } from "@/context/LanguageContext";

const GRID_CATEGORIES = [
  {
    slug: "transport",
    fallbackUz: "Avtomobillar",
    fallbackRu: "Автомобили",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "kids",
    fallbackUz: "Bolalar uchun",
    fallbackRu: "Детям",
    image:
      "https://images.unsplash.com/photo-1555448248-2571daf6344b?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "electronics",
    fallbackUz: "Smartfonlar",
    fallbackRu: "Смартфоны",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "clothing",
    fallbackUz: "Ayollar kiyimi",
    fallbackRu: "Женская одежда",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "home",
    fallbackUz: "Mebel va interyer",
    fallbackRu: "Мебель и интерьер",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "men-clothing",
    fallbackUz: "Erkaklar kiyimi",
    fallbackRu: "Мужская одежда",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "beauty",
    fallbackUz: "Go'zallik va salomatlik",
    fallbackRu: "Красота и здоровье",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "appliances",
    fallbackUz: "Maishiy texnika",
    fallbackRu: "Бытовая техника",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "jewelry",
    fallbackUz: "Zargarlik buyumlari...",
    fallbackRu: "Ювелирные изделия...",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "construction",
    fallbackUz: "Qurilish va ta'mirlash",
    fallbackRu: "Строительство и ремонт",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=260&q=80",
  },
  {
    slug: "real-estate",
    fallbackUz: "Ijara",
    fallbackRu: "Аренда",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=260&q=80",
  },
];

const USEFUL_SELECTIONS = [
  {
    slug: "miracles-season",
    uz: "Mo'jizalar mavsumi",
    ru: "Сезон чудес",
    categorySlug: "electronics",
    bg: "from-[#d4147a] to-[#ff6eb4]",
    textLight: true,
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "new-year-mood",
    uz: "Yangi yil shukuhi",
    ru: "Новогоднее настроение",
    categorySlug: "home",
    bg: "from-[#e8f5ee] to-[#f7fbf8]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "winter-clothes",
    uz: "Qishki kiyim-kechak",
    ru: "Зимняя одежда",
    categorySlug: "clothing",
    bg: "from-[#e9eef8] to-[#f4f7fc]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "gta-6",
    uz: "GTA VI'ga tayyorlanamiz",
    ru: "Готовимся к GTA VI",
    categorySlug: "electronics",
    bg: "from-[#ffe2ee] to-[#fff1f7]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "winter-discounts",
    uz: "Qishki arzonchilik",
    ru: "Зимние скидки",
    categorySlug: null,
    bg: "from-[#e7f1fd] to-[#f3f8ff]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "cold-prep",
    uz: "Sovuqqa tayyorgarlik",
    ru: "Готовимся к холодам",
    categorySlug: "appliances",
    bg: "from-[#fff0de] to-[#fff7ed]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=280&q=80",
  },
  {
    slug: "fresh-breath",
    uz: "Yengil nafas",
    ru: "Лёгкое дыхание",
    categorySlug: "appliances",
    bg: "from-[#e4f3f6] to-[#f1f9fb]",
    textLight: false,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=280&q=80",
  },
];

const UNIQUE_LISTING_POOL = [
  {
    image:
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=500&q=80",
    titleUz: "Samsung Galaxy A17 / Smartfon yangi qutida",
    titleRu: "Samsung Galaxy A17 / Смартфон в коробке",
    price: 2150000,
    oldPrice: 2450000,
    categorySlug: "electronics",
    isPro: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
    titleUz: "Qishki sport krossovkalar, barcha o‘lchamlar",
    titleRu: "Зимние кроссовки, все размеры",
    price: 480000,
    oldPrice: 600000,
    categorySlug: "clothing",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=500&q=80",
    titleUz: "Qizlar va ayollar uchun issiq sviter",
    titleRu: "Тёплый свитер для женщин и девушек",
    price: 265000,
    categorySlug: "clothing",
  },
  {
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80",
    titleUz: "Tufli va basanojka ayollar uchun",
    titleRu: "Туфли и босоножки для женщин",
    price: 340000,
    oldPrice: 400000,
    categorySlug: "clothing",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80",
    titleUz: "Klassik sumka, kundalik foydalanish uchun",
    titleRu: "Классическая сумка на каждый день",
    price: 290000,
    categorySlug: "clothing",
  },
  {
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80",
    titleUz: "Noutbuk SSD 512GB, ishlashga tayyor",
    titleRu: "Ноутбук SSD 512 ГБ, готов к работе",
    price: 6200000,
    categorySlug: "electronics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80",
    titleUz: "Fotoapparat to‘plami, holati a’lo",
    titleRu: "Комплект фотоаппарата, отличное состояние",
    price: 4100000,
    categorySlug: "electronics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1505740106531-4243f3831c78?auto=format&fit=crop&w=500&q=80",
    titleUz: "Simsiz quloqchinlar, kafolat bilan",
    titleRu: "Беспроводные наушники с гарантией",
    price: 310000,
    oldPrice: 380000,
    categorySlug: "electronics",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=80",
    titleUz: "Kvartira va ofislarni ta’mirlash xizmati",
    titleRu: "Ремонт квартир и офисов под ключ",
    price: 0,
    categorySlug: "real-estate",
    isAgency: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=500&q=80",
    titleUz: "Yengil avtomobil, kelishuv asosida",
    titleRu: "Легковой автомобиль, цена договорная",
    price: 0,
    categorySlug: "transport",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
    titleUz: "Zamonaviy qo‘l soati, yangi model",
    titleRu: "Современные наручные часы, новая модель",
    price: 450000,
    categorySlug: "jewelry",
    isPro: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80",
    titleUz: "MacBook Pro 16GB, tez va ishonchli",
    titleRu: "MacBook Pro 16 ГБ, быстрый и надёжный",
    price: 11500000,
    categorySlug: "electronics",
    isPro: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=500&q=80",
    titleUz: "Oshxona mebeli va stol-stullar",
    titleRu: "Кухонный гарнитур и мебель",
    price: 3800000,
    categorySlug: "home",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=500&q=80",
    titleUz: "Yumshoq divan, mehmonxona uchun",
    titleRu: "Мягкий диван для гостиной",
    price: 2950000,
    categorySlug: "home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80",
    titleUz: "Interyer uchun parda va yoritish",
    titleRu: "Шторы и декор для интерьера",
    price: 540000,
    categorySlug: "home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80",
    titleUz: "Stol lampasi, o‘qish va ish uchun",
    titleRu: "Настольная лампа для работы и учёбы",
    price: 195000,
    categorySlug: "home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=500&q=80",
    titleUz: "Shahar velosipedi, yurishga qulay",
    titleRu: "Городской велосипед, удобен для прогулок",
    price: 1850000,
    categorySlug: "transport",
  },
  {
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&q=80",
    titleUz: "Avto ehtiyot qismlar va aksessuarlar",
    titleRu: "Автозапчасти и аксессуары",
    price: 750000,
    categorySlug: "transport",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=500&q=80",
    titleUz: "Parvarish vositalari to‘plami",
    titleRu: "Набор средств по уходу",
    price: 220000,
    categorySlug: "beauty",
  },
  {
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=500&q=80",
    titleUz: "Bolalar uchun o‘yinchoqlar majmuasi",
    titleRu: "Набор игрушек для детей",
    price: 175000,
    categorySlug: "kids",
  },
  {
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80",
    titleUz: "Avtomobil savdosi, holati yaxshi",
    titleRu: "Продажа автомобиля в хорошем состоянии",
    price: 0,
    categorySlug: "transport",
    isPro: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=500&q=80",
    titleUz: "Kreslo va interyer buyumi",
    titleRu: "Кресло и предмет интерьера",
    price: 1250000,
    categorySlug: "home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80",
    titleUz: "Smartfon aksessuarlari va g‘iloflar",
    titleRu: "Аксессуары и чехлы для смартфонов",
    price: 95000,
    categorySlug: "electronics",
    isStore: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=500&q=80",
    titleUz: "Isitgich va uy iqlimi qurilmasi",
    titleRu: "Обогреватель и климатическая техника",
    price: 890000,
    categorySlug: "appliances",
  },
  {
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=500&q=80",
    titleUz: "Mavsumiy tovarlar, chegirma narxda",
    titleRu: "Сезонные товары по сниженной цене",
    price: 150000,
    oldPrice: 200000,
    categorySlug: "clothing",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=80",
    titleUz: "Planshet, o‘qish va video uchun",
    titleRu: "Планшет для учёбы и видео",
    price: 2700000,
    categorySlug: "electronics",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=500&q=80",
    titleUz: "Bayram bezaklari va sovg‘a to‘plami",
    titleRu: "Праздничный декор и подарочный набор",
    price: 130000,
    categorySlug: "home",
  },
  {
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=500&q=80",
    titleUz: "O‘yin konsoli va joystik to‘plami",
    titleRu: "Игровая консоль и комплект геймпадов",
    price: 5400000,
    categorySlug: "electronics",
    isPro: true,
  },
];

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

function getHeroHeading(cityLabel, lang) {
  const cleanCity = (cityLabel || "").trim();
  if (lang === "ru") {
    if (
      !cleanCity ||
      cleanCity === "Все регионы" ||
      cleanCity === "Barcha hududlar"
    ) {
      return "Объявления для покупки и продажи в Узбекистане";
    }
    return `Объявления для покупки и продажи в ${cleanCity}`;
  }

  if (!cleanCity || cleanCity === "Barcha hududlar") {
    return "O‘zbekistonda sotib olish va sotish uchun e’lonlar";
  }
  return `${cleanCity}da sotib olish va sotish uchun e’lonlar`;
}

function getInterestingHeading(cityLabel, lang) {
  const cleanCity = (cityLabel || "").trim();
  if (lang === "ru") {
    if (
      !cleanCity ||
      cleanCity === "Все регионы" ||
      cleanCity === "Barcha hududlar"
    ) {
      return "Интересное в Узбекистане";
    }
    return `Интересное в ${cleanCity}`;
  }

  if (!cleanCity || cleanCity === "Barcha hududlar") {
    return "O‘zbekistonda qiziqarli";
  }
  return `${cleanCity}da qiziqarli`;
}

function ListingCard({
  item,
  isFav,
  onToggleFavorite,
  getCityLabel,
  lang,
  t,
  fullWidth = false,
}) {
  const currency = t.currency || (lang === "ru" ? "сум" : "so'm");
  const priceNum = Number(item.price) || 0;
  const isNegotiable = priceNum <= 0;

  return (
    <div
      className={`${
        fullWidth ? "w-full" : "w-[215px] sm:w-[238px] shrink-0"
      } group flex flex-col`}
    >
      <div className="relative h-[220px] sm:h-[245px] rounded-2xl overflow-hidden bg-[#f3f3f4]">
        <Link href={`/listing/${item.id}`} className="block w-full h-full">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
          />
        </Link>

        {item.isAgency ? (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 text-gray-900 text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-2xs">
            <Briefcase className="w-3 h-3 text-gray-700" />
            <span>{lang === "ru" ? "Агентство" : "Agentlik"}</span>
          </span>
        ) : item.isPro ? (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-gray-900/90 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>PRO</span>
          </span>
        ) : item.isStore ? (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 text-gray-900 text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-2xs">
            <Store className="w-3 h-3 text-gray-700" />
            <span>{lang === "ru" ? "Магазин" : "Do'kon"}</span>
          </span>
        ) : isNegotiable ? (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 text-gray-900 text-[11px] font-semibold px-2.5 py-0.5 rounded-md shadow-2xs">
            <Sparkles className="w-3 h-3 text-[#c8007d]" />
            <span>
              {lang === "ru" ? "Цена договорная" : "Narx kelishiladi"}
            </span>
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          aria-label={t.favorites || "Sevimlilar"}
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 flex items-center justify-center transition cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isFav ? "fill-[#c8007d] text-[#c8007d]" : "text-white"
            }`}
          />
        </button>
      </div>

      <Link href={`/listing/${item.id}`} className="pt-2.5 block">
        {item.oldPrice && Number(item.oldPrice) > priceNum && priceNum > 0 && (
          <p className="text-[11px] text-gray-400 mb-0.5">
            <span className="line-through">
              {formatPrice(item.oldPrice)} {currency}
            </span>{" "}
            <span className="text-gray-600 font-semibold">
              -
              {Math.round(
                ((Number(item.oldPrice) - priceNum) / Number(item.oldPrice)) *
                  100
              )}
              %
            </span>
          </p>
        )}

        <p className="text-[15px] font-extrabold text-gray-900 leading-tight">
          {priceNum > 0
            ? `${formatPrice(priceNum)} ${currency}`
            : t.negotiable || "Kelishilgan"}
        </p>

        <h3 className="text-xs sm:text-[13px] text-gray-800 group-hover:text-[#c8007d] line-clamp-2 mt-1 leading-snug transition">
          {item.title}
        </h3>

        <p className="text-[11px] text-gray-400 mt-1">
          {getCityLabel(item.city)}
        </p>
        <p className="text-[11px] text-gray-400">
          {localizeDateLabel(item.createdAt, lang)}
        </p>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const newCarouselRef = useRef(null);
  const usefulCarouselRef = useRef(null);
  const phonesCarouselRef = useRef(null);

  const listingsContext = useListings() || {};
  const rawListings = Array.isArray(listingsContext.listings)
    ? listingsContext.listings
    : [];
  const favorites = Array.isArray(listingsContext.favorites)
    ? listingsContext.favorites
    : [];
  const toggleFavorite = listingsContext.toggleFavorite || (() => {});

  const locationContext = useLocation() || {};
  const selectedCity = locationContext.selectedCity || "Samarqand";
  const getCityLabel = locationContext.getCityLabel || ((c) => c);

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const cityLabel = getCityLabel(selectedCity);
  const categoryLabels = t.categories || {};

  const deduplicatedListings = useMemo(() => {
    const usedImages = new Set([
      ...GRID_CATEGORIES.map((c) => c.image),
      ...USEFUL_SELECTIONS.map((u) => u.image),
    ]);

    const poolCursor = { idx: 0 };
    const nextUniqueImage = (preferred) => {
      if (preferred && !usedImages.has(preferred)) {
        usedImages.add(preferred);
        return preferred;
      }
      while (poolCursor.idx < UNIQUE_LISTING_POOL.length) {
        const candidate = UNIQUE_LISTING_POOL[poolCursor.idx].image;
        poolCursor.idx += 1;
        if (!usedImages.has(candidate)) {
          usedImages.add(candidate);
          return candidate;
        }
      }
      return preferred || UNIQUE_LISTING_POOL[0].image;
    };

    const enrichedFromContext = rawListings.map((item) => ({
      ...item,
      image: nextUniqueImage(item.image),
    }));

    const extraItems = [];
    let extraNum = 1;
    while (poolCursor.idx < UNIQUE_LISTING_POOL.length) {
      const sample = UNIQUE_LISTING_POOL[poolCursor.idx];
      poolCursor.idx += 1;
      if (usedImages.has(sample.image)) continue;
      usedImages.add(sample.image);

      extraItems.push({
        id: `sample-${extraNum}`,
        title: lang === "ru" ? sample.titleRu : sample.titleUz,
        price: sample.price,
        oldPrice: sample.oldPrice,
        categorySlug: sample.categorySlug,
        city:
          selectedCity && selectedCity !== "Barcha hududlar"
            ? selectedCity
            : "Samarqand",
        createdAt: "Bugun, 13:15",
        image: sample.image,
        isPro: sample.isPro,
        isStore: sample.isStore,
        isAgency: sample.isAgency,
      });
      extraNum += 1;
    }

    return [...enrichedFromContext, ...extraItems];
  }, [rawListings, lang, selectedCity]);

  const cityFilteredListings = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return deduplicatedListings.filter((item) => {
      if (selectedCity && selectedCity !== "Barcha hududlar") {
        if (
          String(item.city).toLowerCase() !== String(selectedCity).toLowerCase()
        ) {
          return false;
        }
      }

      if (q) {
        const hay = `${item.title || ""} ${item.description || ""} ${
          item.city || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [deduplicatedListings, selectedCity, searchTerm]);

  const newListings = useMemo(() => {
    if (!selectedCategory) return cityFilteredListings;
    return cityFilteredListings.filter(
      (item) => item.categorySlug === selectedCategory
    );
  }, [cityFilteredListings, selectedCategory]);

  const smartphoneListings = useMemo(() => {
    const phones = cityFilteredListings.filter(
      (item) => item.categorySlug === "electronics"
    );
    return phones.length > 0
      ? phones
      : deduplicatedListings.filter(
          (item) => item.categorySlug === "electronics"
        );
  }, [cityFilteredListings, deduplicatedListings]);

  const interestingGridListings = useMemo(() => {
    const base =
      cityFilteredListings.length > 0
        ? cityFilteredListings
        : deduplicatedListings;
    if (base.length >= 28) return base.slice(0, 28);

    const repeated = [...base];
    let i = 0;
    while (repeated.length < 28 && deduplicatedListings.length > 0) {
      const src = deduplicatedListings[i % deduplicatedListings.length];
      repeated.push({
        ...src,
        id: `${src.id}-grid-${repeated.length + 1}`,
      });
      i += 1;
    }
    return repeated.slice(0, 28);
  }, [cityFilteredListings, deduplicatedListings]);

  const scrollRow = (ref, direction) => {
    if (!ref?.current) return;
    const step = direction === "left" ? -380 : 380;
    ref.current.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <TopBar />
      <Navbar
        searchValue={searchTerm}
        onSearchChange={(val) => setSearchTerm(val)}
        onSelectCategory={(slug) =>
          setSelectedCategory((prev) => (prev === slug ? null : slug))
        }
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-5 pb-12 space-y-9">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-gray-900">
              {getHeroHeading(cityLabel, lang)}
            </h1>

            {(selectedCategory || searchTerm) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchTerm("");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c8007d] bg-pink-50 hover:bg-pink-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{t.clear || "Tozalash"}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {GRID_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              const title =
                categoryLabels[cat.slug] ||
                (lang === "ru" ? cat.fallbackRu : cat.fallbackUz);

              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev === cat.slug ? null : cat.slug
                    )
                  }
                  className={`relative h-[86px] rounded-xl text-left p-3 overflow-hidden transition flex items-start justify-between cursor-pointer border ${
                    isActive
                      ? "bg-pink-50 border-[#c8007d] ring-1 ring-[#c8007d]"
                      : "bg-[#f3f3f4] hover:bg-[#ececef] border-transparent"
                  }`}
                >
                  <span className="text-[13px] font-semibold text-gray-900 leading-snug z-10 max-w-[105px]">
                    {title}
                  </span>
                  <img
                    src={cat.image}
                    alt={title}
                    className="w-14 h-14 object-cover rounded-lg self-end shrink-0 opacity-90"
                  />
                </button>
              );
            })}

            <Link
              href="/categories"
              className="h-[86px] rounded-xl bg-[#f3f3f4] hover:bg-[#ececef] transition p-3.5 flex flex-col justify-between text-left"
            >
              <span className="text-[13px] font-semibold text-gray-900 leading-snug">
                {t.allCategories || "Barcha kategoriyalar"}
              </span>
              <span className="text-gray-800 text-sm font-bold">→</span>
            </Link>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/new"
              className="inline-flex items-center gap-1 text-xl sm:text-[22px] font-extrabold text-gray-900 hover:text-[#c8007d] transition"
            >
              <span>
                {selectedCategory
                  ? categoryLabels[selectedCategory] || selectedCategory
                  : lang === "ru"
                  ? "Новые объявления"
                  : "Yangi e'lonlar"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRow(newCarouselRef, "left")}
                aria-label="Prev"
                className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(newCarouselRef, "right")}
                aria-label="Next"
                className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {newListings.length === 0 ? (
            <div className="rounded-2xl bg-[#f8f8f9] border border-gray-100 p-8 text-center">
              <p className="text-sm font-bold text-gray-800 mb-2">
                {t.noAdsFound || "Mos e’lonlar topilmadi"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchTerm("");
                }}
                className="mt-1 inline-block bg-[#c8007d] text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
              >
                {t.clear || "Tozalash"}
              </button>
            </div>
          ) : (
            <div
              ref={newCarouselRef}
              className="flex gap-3.5 overflow-x-auto no-scrollbar pb-1"
            >
              {newListings.map((item) => (
                <ListingCard
                  key={item.id}
                  item={item}
                  isFav={favorites.includes(item.id)}
                  onToggleFavorite={toggleFavorite}
                  getCityLabel={getCityLabel}
                  lang={lang}
                  t={t}
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-[22px] font-extrabold text-gray-900">
              {lang === "ru" ? "Полезно и удобно" : "Foydali va qulay"}
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRow(usefulCarouselRef, "left")}
                aria-label="Prev"
                className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(usefulCarouselRef, "right")}
                aria-label="Next"
                className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={usefulCarouselRef}
            className="flex gap-3 overflow-x-auto no-scrollbar pb-1"
          >
            {USEFUL_SELECTIONS.map((card) => (
              <button
                key={card.slug}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === card.categorySlug ? null : card.categorySlug
                  )
                }
                className={`relative w-[162px] sm:w-[172px] h-[165px] shrink-0 rounded-2xl bg-gradient-to-br ${card.bg} p-3.5 text-left overflow-hidden flex flex-col justify-between hover:shadow-md transition cursor-pointer`}
              >
                <span
                  className={`text-[13px] font-extrabold leading-snug z-10 ${
                    card.textLight ? "text-white" : "text-gray-900"
                  }`}
                >
                  {lang === "ru" ? card.ru : card.uz}
                </span>

                <img
                  src={card.image}
                  alt={lang === "ru" ? card.ru : card.uz}
                  className="w-24 h-24 object-cover rounded-xl self-end -mr-2 -mb-2 shadow-xs"
                />
              </button>
            ))}
          </div>
        </section>

        {smartphoneListings.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={() => setSelectedCategory("electronics")}
                className="inline-flex items-center gap-1 text-xl sm:text-[22px] font-extrabold text-gray-900 hover:text-[#c8007d] transition cursor-pointer"
              >
                <span>
                  {lang === "ru"
                    ? "Смартфоны в вашем городе"
                    : "Shahringizdagi smartfonlar"}
                </span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRow(phonesCarouselRef, "left")}
                  aria-label="Prev"
                  className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRow(phonesCarouselRef, "right")}
                  aria-label="Next"
                  className="w-8 h-8 rounded-full bg-[#f3f3f4] hover:bg-gray-200 flex items-center justify-center text-gray-700 transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={phonesCarouselRef}
              className="flex gap-3.5 overflow-x-auto no-scrollbar pb-1"
            >
              {smartphoneListings.map((item) => (
                <ListingCard
                  key={`phone-${item.id}`}
                  item={item}
                  isFav={favorites.includes(item.id)}
                  onToggleFavorite={toggleFavorite}
                  getCityLabel={getCityLabel}
                  lang={lang}
                  t={t}
                />
              ))}
            </div>
          </section>
        )}

        {/* components/home/HighlightsBanner.jsx */}
        <HighlightsBanner lang={lang} />

        <section>
          <h2 className="text-xl sm:text-[22px] font-extrabold text-gray-900 mb-4">
            {getInterestingHeading(cityLabel, lang)}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {interestingGridListings.map((item) => (
              <ListingCard
                key={`grid-${item.id}`}
                item={item}
                isFav={favorites.includes(item.id)}
                onToggleFavorite={toggleFavorite}
                getCityLabel={getCityLabel}
                lang={lang}
                t={t}
                fullWidth
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

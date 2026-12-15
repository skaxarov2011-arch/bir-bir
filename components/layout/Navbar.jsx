"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Heart,
  Megaphone,
  MessageSquare,
  User,
  PlusCircle,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useListings } from "@/context/ListingsContext";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

const MEGA_CATALOG_DATA = [
  {
    slug: "electronics",
    uz: "Elektronika",
    ru: "Электроника",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Telefonlar va aloqa",
        ru: "Телефоны и связь",
        items: [
          { uz: "Mobil telefonlar", ru: "Мобильные телефоны" },
          { uz: "Aksessuarlar", ru: "Аксессуары" },
          { uz: "Ratsiyalar", ru: "Рации" },
          { uz: "Sim-kartalar va raqamlar", ru: "SIM-карты и номера" },
          { uz: "Statsionar telefonlar", ru: "Стационарные телефоны" },
          { uz: "Smart-soatlar va bilaguzuklar", ru: "Смарт-часы и браслеты" },
          { uz: "Ehtiyot qismlar", ru: "Запчасти для телефонов" },
          { uz: "Quvvatlagichlar", ru: "Зарядные устройства" },
        ],
      },
      {
        uz: "O'yinlar, pristavkalar va dasturlar",
        ru: "Игры, приставки и программы",
        items: [
          { uz: "O'yin pristavkalari", ru: "Игровые приставки" },
          { uz: "Pristavkalar uchun o'yinlar", ru: "Игры для приставок" },
          { uz: "Kompyuter o'yinlari", ru: "Компьютерные игры" },
          { uz: "Geympadlar va rullar", ru: "Геймпады и рули" },
          { uz: "Dasturiy ta'minot", ru: "Программное обеспечение" },
        ],
      },
      {
        uz: "Planshetlar va elektron kitoblar",
        ru: "Планшеты и электронные книги",
        items: [
          { uz: "Planshetlar", ru: "Планшеты" },
          { uz: "Aksessuarlar", ru: "Аксессуары" },
          { uz: "Elektron kitoblar", ru: "Электронные книги" },
        ],
      },
      {
        uz: "Audio va video",
        ru: "Аудио и видео",
        items: [
          { uz: "Televizorlar", ru: "Телевизоры" },
          { uz: "Proektorlar", ru: "Проекторы" },
          { uz: "Quloqchinlar", ru: "Наушники" },
          { uz: "Kolonkalar va akustika", ru: "Колонки и акустика" },
        ],
      },
      {
        uz: "Ish stoli kompyuter",
        ru: "Настольные компьютеры",
        items: [
          { uz: "Tizim bloklar", ru: "Системные блоки" },
          { uz: "Serverlar", ru: "Серверы" },
          { uz: "Monitorlar", ru: "Мониторы" },
        ],
      },
      {
        uz: "Ofis jihozlari va sarf materiallari",
        ru: "Оргтехника и расходники",
        items: [
          {
            uz: "MFU Rangli printerlar va skaner, nusxalash",
            ru: "МФУ цветные принтеры и сканеры",
          },
          { uz: "Printerlar", ru: "Принтеры" },
          { uz: "Kartrijlar va qog'oz", ru: "Картриджи и бумага" },
        ],
      },
    ],
  },
  {
    slug: "appliances",
    uz: "Maishiy texnika",
    ru: "Бытовая техника",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Oshxona texnikasi",
        ru: "Техника для кухни",
        items: [
          { uz: "Muzlatgichlar", ru: "Холодильники" },
          { uz: "Gaz va elektr plitalar", ru: "Газовые и электроплиты" },
          { uz: "Mikroto'lqinli pechlar", ru: "Микроволновые печи" },
          { uz: "Qahva qaynatgichlar", ru: "Кофеварки и кофемашины" },
        ],
      },
      {
        uz: "Uy uchun texnika",
        ru: "Техника для дома",
        items: [
          { uz: "Kir yuvish mashinalari", ru: "Стиральные машины" },
          { uz: "Changyutgichlar", ru: "Пылесосы" },
          { uz: "Dazmollar", ru: "Утюги и отпариватели" },
        ],
      },
      {
        uz: "Iqlim texnikasi",
        ru: "Климатическая техника",
        items: [
          { uz: "Konditsionerlar", ru: "Кондиционеры" },
          { uz: "Isitgichlar", ru: "Обогреватели" },
          { uz: "Havo namlagichlar", ru: "Увлажнители воздуха" },
        ],
      },
    ],
  },
  {
    slug: "home",
    uz: "Mebel va interyer",
    ru: "Мебель и интерьер",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Yumshoq mebel",
        ru: "Мягкая мебель",
        items: [
          { uz: "Divanlar", ru: "Диваны" },
          { uz: "Kreslolar", ru: "Кресла" },
          { uz: "Pufiklar", ru: "Пуфики" },
        ],
      },
      {
        uz: "Yotoqxona va oshxona",
        ru: "Спальня и кухня",
        items: [
          { uz: "Krovatlar va matraslar", ru: "Кровати и матрасы" },
          { uz: "Oshxona garniturlari", ru: "Кухонные гарнитуры" },
          { uz: "Stol va stullar", ru: "Столы и стулья" },
        ],
      },
      {
        uz: "Interyer va yoritish",
        ru: "Интерьер и освещение",
        items: [
          { uz: "Lyustralar va lampalar", ru: "Люстры и светильники" },
          { uz: "Pardalar va gilamlar", ru: "Шторы и ковры" },
        ],
      },
    ],
  },
  {
    slug: "beauty",
    uz: "Go'zallik va salomatlik",
    ru: "Красота и здоровье",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Parfyumeriya va kosmetika",
        ru: "Парфюмерия и косметика",
        items: [
          { uz: "Atirlar", ru: "Парфюмерия" },
          { uz: "Yuz va tana parvarishi", ru: "Уход за лицом и телом" },
          { uz: "Soch parvarishi", ru: "Уход за волосами" },
        ],
      },
      {
        uz: "Go'zallik jihozlari",
        ru: "Приборы для красоты",
        items: [
          { uz: "Fen va dazmollar", ru: "Фены и стайлеры" },
          { uz: "Trimmer va ustara", ru: "Триммеры и бритвы" },
        ],
      },
    ],
  },
  {
    slug: "clothing",
    uz: "Kiyim va poyabzallar",
    ru: "Одежда и обувь",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Ayollar kiyimi",
        ru: "Женская одежда",
        items: [
          { uz: "Ko'ylaklar", ru: "Платья" },
          { uz: "Ustki kiyimlar", ru: "Верхняя одежда" },
          { uz: "Sviter va jemferlar", ru: "Свитеры и джемперы" },
        ],
      },
      {
        uz: "Erkaklar kiyimi",
        ru: "Мужская одежда",
        items: [
          { uz: "Kurtka va paltolar", ru: "Куртки и пальто" },
          { uz: "Kostyum va shimlar", ru: "Костюмы и брюки" },
          { uz: "Futbolka va rubashkalar", ru: "Футболки и рубашки" },
        ],
      },
      {
        uz: "Poyabzallar",
        ru: "Обувь",
        items: [
          { uz: "Krossovkalar", ru: "Кроссовки" },
          { uz: "Qishki etiklar", ru: "Зимние сапоги и ботинки" },
          { uz: "Klassik tuflilar", ru: "Классические туфли" },
        ],
      },
    ],
  },
  {
    slug: "jewelry",
    uz: "Zargarlik buyumlari / Aksessuarlar",
    ru: "Ювелирные изделия / Аксессуары",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Zargarlik buyumlari",
        ru: "Ювелирные изделия",
        items: [
          { uz: "Uzuklar", ru: "Кольца" },
          { uz: "Sirg'alar va zanjirlar", ru: "Серьги и цепочки" },
          { uz: "Kumush buyumlar", ru: "Серебряные изделия" },
        ],
      },
      {
        uz: "Soatlar va sumkalar",
        ru: "Часы и сумки",
        items: [
          { uz: "Qo'l soatlari", ru: "Наручные часы" },
          { uz: "Ayollar va erkaklar sumkalari", ru: "Сумки и рюкзаки" },
          { uz: "Ko'zoynaklar", ru: "Очки" },
        ],
      },
    ],
  },
  {
    slug: "transport",
    uz: "Avtomobillar va transport",
    ru: "Автомобили и транспорт",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Avtomobillar",
        ru: "Автомобили",
        items: [
          { uz: "Yengil avtomobillar", ru: "Легковые автомобили" },
          { uz: "Yuk mashinalari", ru: "Грузовые автомобили" },
          { uz: "Elektromobillar", ru: "Электромобили" },
        ],
      },
      {
        uz: "Ehtiyot qismlar va shinalar",
        ru: "Запчасти и шины",
        items: [
          { uz: "Shina va disklar", ru: "Шины и диски" },
          { uz: "Avtoaksessuarlar", ru: "Автоаксессуары" },
        ],
      },
    ],
  },
  {
    slug: "kids",
    uz: "Bolalar uchun",
    ru: "Детям",
    image:
      "https://images.unsplash.com/photo-1555448248-2571daf6344b?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Bolalar kiyimi va o'yinchoqlar",
        ru: "Детская одежда и игрушки",
        items: [
          { uz: "O'yinchoqlar", ru: "Игрушки" },
          { uz: "Bolalar aravachalari", ru: "Детские коляски" },
          { uz: "Bolalar kiyimlari", ru: "Детская одежда" },
        ],
      },
    ],
  },
  {
    slug: "construction",
    uz: "Qurilish va ta'mirlash",
    ru: "Строительство и ремонт",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Qurilish materiallari va asboblar",
        ru: "Стройматериалы и инструменты",
        items: [
          { uz: "Elektr asboblar", ru: "Электроинструменты" },
          { uz: "Santexnika", ru: "Сантехника" },
          { uz: "Eshik va derazalar", ru: "Двери и окна" },
        ],
      },
    ],
  },
  {
    slug: "real-estate",
    uz: "Ko'chmas mulk va ijara",
    ru: "Недвижимость и аренда",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=120&q=80",
    groups: [
      {
        uz: "Kvartiralar va uylar",
        ru: "Квартиры и дома",
        items: [
          { uz: "Kvartira sotish", ru: "Продажа квартир" },
          { uz: "Kvartira ijarasi", ru: "Аренда квартир" },
          { uz: "Tijorat binolari", ru: "Коммерческая недвижимость" },
        ],
      },
    ],
  },
];

export default function Navbar({
  searchValue,
  onSearchChange,
  onSelectCategory,
}) {
  const router = useRouter();
  const wrapperRef = useRef(null);

  const listingsContext = useListings() || {};
  const favorites = Array.isArray(listingsContext.favorites)
    ? listingsContext.favorites
    : [];
  const messages = Array.isArray(listingsContext.messages)
    ? listingsContext.messages
    : [];

  const auth = useAuth() || {};
  const user = auth.user || null;

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeCatSlug, setActiveCatSlug] = useState("electronics");
  const [expandedGroups, setExpandedGroups] = useState({});
  const [localQuery, setLocalQuery] = useState(searchValue || "");

  useEffect(() => {
    if (typeof searchValue === "string") {
      setLocalQuery(searchValue);
    }
  }, [searchValue]);

  // Tashqariga bosilganda katalogni yopish
  useEffect(() => {
    if (!catalogOpen) return;
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setCatalogOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [catalogOpen]);

  const activeCategory = useMemo(() => {
    return (
      MEGA_CATALOG_DATA.find((c) => c.slug === activeCatSlug) ||
      MEGA_CATALOG_DATA[0]
    );
  }, [activeCatSlug]);

  const handleSearchInput = (val) => {
    setLocalQuery(val);
    if (typeof onSearchChange === "function") {
      onSearchChange(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (typeof onSearchChange === "function") {
      onSearchChange(localQuery);
    } else {
      router.push("/");
    }
  };

  const handlePickCategory = (slug, subText = "") => {
    setCatalogOpen(false);
    if (typeof onSelectCategory === "function") {
      onSelectCategory(slug);
      if (subText && typeof onSearchChange === "function") {
        onSearchChange(subText);
      }
    } else {
      router.push("/");
    }
  };

  const toggleExpandGroup = (groupKey) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupKey]: !prev[groupKey],
    }));
  };

  return (
    <header
      ref={wrapperRef}
      className="sticky top-0 z-40 bg-white border-b border-gray-100"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-[72px] flex items-center gap-3 sm:gap-4">
        {/* Katalog tugmasi */}
        <button
          type="button"
          onClick={() => setCatalogOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-bold px-4 sm:px-5 h-11 rounded-2xl transition cursor-pointer shrink-0"
        >
          {catalogOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Menu className="w-4 h-4" />
          )}
          <span>{t.catalog || "Katalog"}</span>
        </button>

        {/* Qidiruv satri */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 flex items-center bg-[#f3f3f4] rounded-2xl h-11 pl-4 pr-1.5 border border-transparent focus-within:border-[#c8007d]/40 focus-within:bg-white transition"
        >
          <input
            type="text"
            value={localQuery}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder={t.searchPlaceholder || "iPhone 18 Pro Max"}
            className="flex-1 bg-transparent text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none min-w-0"
          />
          {localQuery && (
            <button
              type="button"
              onClick={() => handleSearchInput("")}
              className="p-1.5 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Clear"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="submit"
            aria-label="Search"
            className="w-10 h-8 rounded-xl bg-[#c8007d] hover:bg-[#ad006b] text-white flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* O'ng ikonka linklar */}
        <nav className="hidden md:flex items-center gap-5 shrink-0">
          <Link
            href="/favorites"
            className="relative flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#c8007d] transition"
          >
            <Heart className="w-5 h-5" />
            <span className="text-[11px] font-medium">
              {t.favorites || "Sevimlilar"}
            </span>
            {favorites.length > 0 && (
              <span className="absolute -top-1 right-1 bg-[#c8007d] text-white text-[9px] font-bold px-1.5 rounded-full">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/my-ads"
            className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#c8007d] transition"
          >
            <Megaphone className="w-5 h-5" />
            <span className="text-[11px] font-medium">
              {t.myAds || "E'lonlar"}
            </span>
          </Link>

          <Link
            href="/messages"
            className="relative flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#c8007d] transition"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[11px] font-medium">
              {t.messages || "Xabarlar"}
            </span>
            {messages.length > 0 && (
              <span className="absolute -top-1 right-0.5 bg-[#c8007d] text-white text-[9px] font-bold px-1.5 rounded-full">
                {messages.length}
              </span>
            )}
          </Link>

          <Link
            href={user ? "/profile" : "/login"}
            className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#c8007d] transition"
          >
            <User className="w-5 h-5" />
            <span className="text-[11px] font-medium max-w-[74px] truncate">
              {user ? user.name || t.profile || "Profil" : t.login || "Kirish"}
            </span>
          </Link>
        </nav>

        {/* Sotish + tugmasi */}
        <Link
          href="/add"
          className="inline-flex items-center gap-1.5 bg-[#1b1b1d] hover:bg-black text-white text-xs sm:text-sm font-bold px-4 sm:px-5 h-11 rounded-2xl transition shrink-0"
        >
          <span>{t.sell || "Sotish"}</span>
          <PlusCircle className="w-4 h-4" />
        </Link>
      </div>

      {/* MEGA-KATALOG OCHILADIGAN OYNA (skrinshotdagidek 2 ustunli) */}
      {catalogOpen && (
        <div className="border-t border-gray-100 bg-white shadow-2xl">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[75vh] overflow-y-auto">
              {/* Chap ustun: asosiy kategoriyalar ro'yxati */}
              <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-4 space-y-1">
                {MEGA_CATALOG_DATA.map((cat) => {
                  const isActive = cat.slug === activeCategory.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onMouseEnter={() => setActiveCatSlug(cat.slug)}
                      onClick={() => handlePickCategory(cat.slug)}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-2xl text-left transition cursor-pointer ${
                        isActive
                          ? "bg-[#f3f3f4] text-gray-900 font-bold"
                          : "hover:bg-[#f8f8f9] text-gray-700 font-medium"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={cat.image}
                          alt={lang === "ru" ? cat.ru : cat.uz}
                          className="w-9 h-9 rounded-xl object-cover bg-white border border-gray-100 shrink-0"
                        />
                        <span className="text-[13px] truncate">
                          {lang === "ru" ? cat.ru : cat.uz}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                    </button>
                  );
                })}
              </div>

              {/* O'ng ustun: tanlangan kategoriya sarlavhasi va 3 ustunli sub-kategoriyalar */}
              <div className="md:col-span-9 pl-0 md:pl-2">
                <button
                  type="button"
                  onClick={() => handlePickCategory(activeCategory.slug)}
                  className="inline-flex items-center gap-1.5 text-2xl font-extrabold text-gray-900 hover:text-[#c8007d] mb-6 transition cursor-pointer"
                >
                  <span>
                    {lang === "ru" ? activeCategory.ru : activeCategory.uz}
                  </span>
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                  {activeCategory.groups.map((group, gIdx) => {
                    const groupKey = `${activeCategory.slug}-${gIdx}`;
                    const isExpanded = Boolean(expandedGroups[groupKey]);
                    const visibleItems = isExpanded
                      ? group.items
                      : group.items.slice(0, 3);
                    const hiddenCount = group.items.length - 3;

                    return (
                      <div key={groupKey}>
                        <button
                          type="button"
                          onClick={() =>
                            handlePickCategory(
                              activeCategory.slug,
                              lang === "ru" ? group.ru : group.uz
                            )
                          }
                          className="inline-flex items-center gap-1 text-[14px] font-bold text-gray-900 hover:text-[#c8007d] mb-2.5 text-left transition cursor-pointer"
                        >
                          <span>{lang === "ru" ? group.ru : group.uz}</span>
                          <ChevronRight className="w-4 h-4 text-gray-500 shrink-0" />
                        </button>

                        <ul className="space-y-1.5">
                          {visibleItems.map((sub, sIdx) => {
                            const label = lang === "ru" ? sub.ru : sub.uz;
                            return (
                              <li key={sIdx}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handlePickCategory(
                                      activeCategory.slug,
                                      label
                                    )
                                  }
                                  className="text-[13px] text-gray-600 hover:text-[#c8007d] text-left transition cursor-pointer"
                                >
                                  {label}
                                </button>
                              </li>
                            );
                          })}
                        </ul>

                        {hiddenCount > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleExpandGroup(groupKey)}
                            className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#1d72d8] hover:underline cursor-pointer"
                          >
                            <span>
                              {isExpanded
                                ? lang === "ru"
                                  ? "Свернуть"
                                  : "Yopish"
                                : lang === "ru"
                                ? `Ещё ${hiddenCount}`
                                : `Yana ${hiddenCount}`}
                            </span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

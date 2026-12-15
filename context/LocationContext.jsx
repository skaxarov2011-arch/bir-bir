"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const LocationContext = createContext(null);
const CITY_STORAGE_KEY = "birbir_selected_city_v1";

export const UZBEKISTAN_REGIONS = [
  { value: "Barcha hududlar", uz: "Barcha hududlar", ru: "Все регионы" },
  { value: "Samarqand", uz: "Samarqand", ru: "Самарканд" },
  { value: "Toshkent", uz: "Toshkent", ru: "Ташкент" },
  { value: "Namangan", uz: "Namangan", ru: "Наманган" },
  { value: "Andijon", uz: "Andijon", ru: "Андижан" },
  { value: "Farg'ona", uz: "Farg'ona", ru: "Фергана" },
  { value: "Buxoro", uz: "Buxoro", ru: "Бухара" },
  { value: "Xorazm", uz: "Xorazm", ru: "Хорезм" },
  { value: "Qashqadaryo", uz: "Qashqadaryo", ru: "Кашкадарья" },
  { value: "Surxondaryo", uz: "Surxondaryo", ru: "Сурхандарья" },
  { value: "Navoiy", uz: "Navoiy", ru: "Навои" },
  { value: "Jizzax", uz: "Jizzax", ru: "Джизак" },
  { value: "Sirdaryo", uz: "Sirdaryo", ru: "Сырдарья" },
  { value: "Qoraqalpog'iston", uz: "Qoraqalpog'iston", ru: "Каракалпакстан" },
];

export function LocationProvider({ children }) {
  const [selectedCity, setSelectedCityState] = useState("Samarqand");
  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CITY_STORAGE_KEY);
      if (saved) {
        setSelectedCityState(saved);
      }
    } catch {}
  }, []);

  const setSelectedCity = (city) => {
    setSelectedCityState(city);
    try {
      localStorage.setItem(CITY_STORAGE_KEY, city);
    } catch {}
  };

  const getCityLabel = (cityValue) => {
    const found = UZBEKISTAN_REGIONS.find(
      (r) => r.value === cityValue || r.uz === cityValue || r.ru === cityValue
    );
    if (!found) return cityValue || "";
    return lang === "ru" ? found.ru : found.uz;
  };

  const currentCityLabel = getCityLabel(selectedCity);

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
        currentCityLabel,
        getCityLabel,
        regions: UZBEKISTAN_REGIONS,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
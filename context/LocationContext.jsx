"use client";

import { createContext, useContext, useState } from "react";

const LocationContext = createContext({
  city: "Samarqand",
  setCity: () => {},
  lang: "UZ",
  setLang: () => {},
});

export function LocationProvider({ children }) {
  const [city, setCity] = useState("Samarqand");
  const [lang, setLang] = useState("UZ");

  return (
    <LocationContext.Provider value={{ city, setCity, lang, setLang }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
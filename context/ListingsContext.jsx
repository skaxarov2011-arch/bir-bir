// Fayl manzili: context/ListingsContext.jsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { listings as initialListings } from "@/data/listings";

const STORAGE_KEY = "birbir_listings_v3";
const FAVORITES_KEY = "birbir_favorites_v1";

const ListingsContext = createContext({
  listings: [],
  addListing: () => {},
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
});

export function ListingsProvider({ children }) {
  const [listings, setListings] = useState(initialListings);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setListings(parsed);
        } else {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialListings));
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialListings));
      }
    } catch {
      setListings(initialListings);
    }

    try {
      const savedFavs = localStorage.getItem(FAVORITES_KEY);
      if (savedFavs) {
        const parsedFavs = JSON.parse(savedFavs);
        if (Array.isArray(parsedFavs)) {
          setFavorites(parsedFavs.map(String));
        }
      }
    } catch {}
  }, []);

  const addListing = (newItem) => {
    setListings((prev) => {
      const updated = [newItem, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const toggleFavorite = (id) => {
    const strId = String(id);
    setFavorites((prev) => {
      const exists = prev.includes(strId);
      const updated = exists
        ? prev.filter((item) => item !== strId)
        : [...prev, strId];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const isFavorite = (id) => favorites.includes(String(id));

  return (
    <ListingsContext.Provider
      value={{
        listings,
        addListing,
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings() {
  return useContext(ListingsContext);
}
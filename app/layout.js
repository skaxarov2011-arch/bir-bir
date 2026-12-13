// Fayl manzili: app/layout.js
import "./globals.css";
import { LocationProvider } from "@/context/LocationContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { ListingsProvider } from "@/context/ListingsContext";

export const metadata = {
  title: "Birbir — E'lonlar taxtasi",
  description: "Sotib olish va sotish uchun e'lonlar platformasi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body className="bg-white text-gray-900 antialiased">
        <LocationProvider>
          <FavoritesProvider>
            <ListingsProvider>{children}</ListingsProvider>
          </FavoritesProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
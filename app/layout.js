import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { LocationProvider } from "@/context/LocationContext";
import { AuthProvider } from "@/context/AuthContext";
import { ListingsProvider } from "@/context/ListingsContext";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata = {
  title: "birbir — O‘zbekistonda sotib olish va sotish uchun e’lonlar",
  description: "O‘zbekiston bo‘ylab tezkor va qulay e’lonlar platformasi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body
        suppressHydrationWarning
        className={`${inter.className} antialiased bg-white text-gray-900`}
      >
        <LanguageProvider>
          <LocationProvider>
            <AuthProvider>
              <ListingsProvider>{children}</ListingsProvider>
            </AuthProvider>
          </LocationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

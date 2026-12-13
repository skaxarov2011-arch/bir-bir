// Fayl manzili: app/login/page.js
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LogOut, UserCheck } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const USER_STORAGE_KEY = "birbir_user_v1";

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      if (saved) setCurrentUser(JSON.parse(saved));
    } catch {
      // xato e'tiborsiz qoldiriladi
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;

    const userData = {
      name: name.trim() || "Foydalanuvchi",
      phone: phone.trim(),
    };

    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    } catch {
      // xato e'tiborsiz qoldiriladi
    }
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // xato e'tiborsiz qoldiriladi
    }
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-md w-full mx-auto px-4 py-8 pb-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#c8007d] mb-4 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-xs">
          {currentUser ? (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto">
                <UserCheck className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {currentUser.name}
                </h1>
                <p className="text-sm text-gray-500 mt-1">{currentUser.phone}</p>
              </div>
              <div className="flex items-center justify-center gap-1.5 text-xs text-green-700 bg-green-50 py-2 px-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4" />
                <span>Tizimga muvaffaqiyatli kirilgan</span>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => router.push("/my-ads")}
                  className="w-full bg-[#c8007d] hover:bg-[#ad006b] text-white text-sm font-semibold py-2.5 rounded-xl cursor-pointer transition"
                >
                  Mening e&apos;lonlarim
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full inline-flex items-center justify-center gap-1.5 border border-gray-200 hover:border-red-300 text-red-600 text-sm font-medium py-2.5 rounded-xl cursor-pointer transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Chiqish</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1.5">
                Profilga kirish
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mb-6">
                E&apos;lonlarni boshqarish va xabar yozish uchun ma&apos;lumotlarni kiriting.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Jasur"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1.5">
                    Telefon raqamingiz *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#c8007d]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#c8007d] hover:bg-[#ad006b] text-white font-semibold py-3 rounded-xl cursor-pointer transition"
                >
                  Kirish
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
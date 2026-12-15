"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LogIn, UserPlus } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatUzPhone } from "@/utils/phoneMask";

export default function LoginPage() {
  const router = useRouter();

  const auth = useAuth() || {};
  const signIn = auth.signIn || (() => ({ ok: false }));
  const signUp = auth.signUp || (() => ({ ok: false }));

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handlePhoneChange = (e) => {
    setPhone(formatUzPhone(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      const res = signIn({ phone, password });
      if (!res?.ok) {
        setError(
          res?.error ||
            (lang === "ru"
              ? "Неверный номер телефона или пароль."
              : "Telefon raqam yoki parol noto‘g‘ri.")
        );
        return;
      }
      router.push("/profile");
    } else {
      const res = signUp({ name, phone, password });
      if (!res?.ok) {
        setError(
          res?.error ||
            (lang === "ru"
              ? "Не удалось зарегистрироваться."
              : "Ro‘yxatdan o‘tishda xatolik yuz berdi.")
        );
        return;
      }
      router.push("/profile");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[500px] w-full mx-auto px-4 sm:px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backHome || "Bosh sahifaga qaytish"}
        </Link>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-2 gap-2 bg-[#f3f3f4] p-1 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === "login"
                  ? "bg-white text-[#c8007d] shadow-2xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {t.login || "Kirish"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === "register"
                  ? "bg-white text-[#c8007d] shadow-2xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {t.register || "Ro‘yxatdan o‘tish"}
            </button>
          </div>

          <h1 className="text-xl font-extrabold text-gray-900 mb-4">
            {mode === "login"
              ? t.login || "Kirish"
              : t.register || "Ro‘yxatdan o‘tish"}
          </h1>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.nameLabel || "Ismingiz"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder || "Masalan: Sardor"}
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t.phoneLabel || "Telefon raqam"}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="+998 (90) 123-45-67"
                className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t.passwordLabel || "Parol"}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#c8007d] hover:bg-[#ad006b] text-white text-sm font-bold py-3 rounded-xl transition cursor-pointer mt-2"
            >
              {mode === "login" ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>{t.login || "Kirish"}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>{t.register || "Ro‘yxatdan o‘tish"}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

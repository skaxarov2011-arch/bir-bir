"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Phone, LogOut, Save, PlusCircle, List } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatUzPhone } from "@/utils/phoneMask";

export default function ProfilePage() {
  const router = useRouter();

  const auth = useAuth() || {};
  const user = auth.user || null;
  const signOut = auth.signOut || (() => {});
  const updateProfile = auth.updateProfile || (() => ({ ok: false }));

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user]);

  const handleUpdate = (e) => {
    e.preventDefault();
    setStatusMsg("");
    setIsError(false);

    const res = updateProfile({ name, password });
    if (!res?.ok) {
      setIsError(true);
      setStatusMsg(
        res?.error ||
          (lang === "ru"
            ? "Не удалось сохранить изменения."
            : "O‘zgarishlarni saqlab bo‘lmadi.")
      );
      return;
    }

    setPassword("");
    setIsError(false);
    setStatusMsg(
      lang === "ru" ? "Профиль обновлён." : "Profil ma’lumotlari saqlandi."
    );
  };

  const handleLogout = () => {
    signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-[680px] w-full mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">
          {t.profile || "Profil"}
        </h1>

        {!user ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-pink-50 text-[#c8007d] flex items-center justify-center mx-auto mb-3">
              <User className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-gray-900 mb-2">
              {lang === "ru"
                ? "Вы ещё не вошли в аккаунт."
                : "Siz hali tizimga kirmagansiz."}
            </p>
            <p className="text-xs text-gray-500 mb-5">
              {lang === "ru"
                ? "Войдите или зарегистрируйтесь, чтобы управлять профилем и объявлениями."
                : "Profil va e’lonlarni boshqarish uchun tizimga kiring yoki ro‘yxatdan o‘ting."}
            </p>
            <Link
              href="/login"
              className="inline-block bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl transition"
            >
              {t.login || "Kirish"}
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-gray-100">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-pink-50 text-[#c8007d] flex items-center justify-center font-extrabold text-xl">
                  {user.name?.charAt(0)?.toUpperCase() || (
                    <User className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    {user.name}
                  </h2>
                  <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5 text-[#c8007d]" />
                    {formatUzPhone(user.phone)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 hover:border-red-300 hover:bg-red-50 text-xs font-bold text-gray-700 hover:text-red-600 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logout || "Chiqish"}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/my-ads"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f3f4] hover:bg-gray-200 text-xs font-bold text-gray-800 transition"
              >
                <List className="w-4 h-4 text-[#c8007d]" />
                <span>{t.myAds || "E'lonlar"}</span>
              </Link>
              <Link
                href="/add"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#c8007d] hover:bg-[#ad006b] text-xs font-bold text-white transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t.sell || "Sotish"}</span>
              </Link>
            </div>

            {statusMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold border ${
                  isError
                    ? "bg-red-50 border-red-200 text-red-700"
                    : "bg-emerald-50 border-emerald-200 text-emerald-700"
                }`}
              >
                {statusMsg}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.nameLabel || "Ismingiz"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t.passwordLabel || "Parol"}{" "}
                  <span className="font-normal text-gray-400">
                    (
                    {lang === "ru"
                      ? "оставьте пустым, если не меняете"
                      : "o‘zgartirmasangiz bo‘sh qoldiring"}
                    )
                  </span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 focus:border-[#c8007d] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{t.save || "Saqlash"}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
  
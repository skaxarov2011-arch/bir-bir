"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Send, MessageSquare, ArrowLeft, Phone } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useListings } from "@/context/ListingsContext";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatUzPhone } from "@/utils/phoneMask";

function MessagesContent() {
  const searchParams = useSearchParams();

  const listingsContext = useListings() || {};
  const messages = Array.isArray(listingsContext.messages)
    ? listingsContext.messages
    : [];
  const sendMessage = listingsContext.sendMessage || (() => {});

  const auth = useAuth() || {};
  const user = auth.user || null;

  const langContext = useLanguage() || {};
  const lang = langContext.lang || "uz";
  const t = langContext.t || {};

  const paramListingId = searchParams?.get("listingId") || "general";
  const paramTitle = searchParams?.get("title") || "";
  const paramSellerName = searchParams?.get("sellerName") || "";
  const paramSellerPhone = searchParams?.get("sellerPhone") || "";

  const [activeThreadId, setActiveThreadId] = useState(paramListingId);
  const [text, setText] = useState("");

  useEffect(() => {
    if (paramListingId) {
      setActiveThreadId(paramListingId);
    }
  }, [paramListingId]);

  const threads = useMemo(() => {
    const map = new Map();

    if (paramListingId && paramListingId !== "general") {
      map.set(paramListingId, {
        listingId: paramListingId,
        listingTitle: paramTitle || t.seller || "E’lon bo‘yicha suhbat",
        sellerName: paramSellerName || t.seller || "Sotuvchi",
        sellerPhone: paramSellerPhone || "",
        lastText: "",
        lastTime: "",
        count: 0,
      });
    }

    for (const msg of messages) {
      const key = msg.listingId || "general";
      const existing = map.get(key);
      map.set(key, {
        listingId: key,
        listingTitle:
          msg.listingTitle ||
          existing?.listingTitle ||
          t.generalChat ||
          "Umumiy suhbat",
        sellerName:
          msg.sellerName || existing?.sellerName || t.seller || "Sotuvchi",
        sellerPhone: msg.sellerPhone || existing?.sellerPhone || "",
        lastText: msg.text || "",
        lastTime: msg.time || "",
        count: (existing?.count || 0) + 1,
      });
    }

    if (map.size === 0) {
      map.set("general", {
        listingId: "general",
        listingTitle: t.generalChat || "Umumiy suhbat",
        sellerName: "birbir",
        sellerPhone: "",
        lastText: "",
        lastTime: "",
        count: 0,
      });
    }

    return Array.from(map.values());
  }, [
    messages,
    paramListingId,
    paramTitle,
    paramSellerName,
    paramSellerPhone,
    t,
  ]);

  const activeThread = useMemo(() => {
    return (
      threads.find((th) => String(th.listingId) === String(activeThreadId)) ||
      threads[0]
    );
  }, [threads, activeThreadId]);

  const threadMessages = useMemo(() => {
    const currentKey = activeThread?.listingId || "general";
    return messages.filter((m) => (m.listingId || "general") === currentKey);
  }, [messages, activeThread]);

  const handleSend = (e) => {
    e.preventDefault();
    const cleanText = text.trim();
    if (!cleanText) return;

    sendMessage({
      listingId: activeThread?.listingId || "general",
      listingTitle:
        activeThread?.listingTitle || t.generalChat || "Umumiy suhbat",
      sellerName: activeThread?.sellerName || t.seller || "Sotuvchi",
      sellerPhone: activeThread?.sellerPhone || "",
      senderName: user?.name || t.guest || "Mehmon",
      text: cleanText,
    });

    setText("");
  };

  return (
    <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.backHome || "Bosh sahifaga qaytish"}
      </Link>

      <h1 className="text-2xl font-extrabold text-gray-900 mb-6">
        {t.messages || "Xabarlar"}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs min-h-[460px]">
        {/* Suhbatlar ro'yxati */}
        <aside className="border-b md:border-b-0 md:border-r border-gray-100 p-3 space-y-1.5 bg-[#fcfcfd]">
          {threads.map((th) => {
            const isActive =
              String(th.listingId) === String(activeThread?.listingId);
            return (
              <button
                key={th.listingId}
                type="button"
                onClick={() => setActiveThreadId(th.listingId)}
                className={`w-full text-left p-3 rounded-2xl transition cursor-pointer ${
                  isActive
                    ? "bg-pink-50 border border-[#c8007d]/30"
                    : "hover:bg-gray-100/70 border border-transparent"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-xs font-bold line-clamp-1 ${
                      isActive ? "text-[#c8007d]" : "text-gray-900"
                    }`}
                  >
                    {th.listingTitle}
                  </p>
                  {th.lastTime && (
                    <span className="text-[10px] text-gray-400 shrink-0">
                      {th.lastTime}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                  {th.lastText || th.sellerName}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Faol suhbat oynasi */}
        <section className="md:col-span-2 flex flex-col justify-between">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-extrabold text-gray-900">
                {activeThread?.listingTitle ||
                  t.generalChat ||
                  "Umumiy suhbat"}
              </h2>
              <p className="text-xs text-gray-500">
                {activeThread?.sellerName || t.seller || "Sotuvchi"}
              </p>
            </div>

            {activeThread?.sellerPhone && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-xl">
                <Phone className="w-3.5 h-3.5 text-[#c8007d]" />
                {formatUzPhone(activeThread.sellerPhone)}
              </span>
            )}
          </div>

          <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[340px]">
            {threadMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-11 h-11 rounded-full bg-pink-50 text-[#c8007d] flex items-center justify-center mb-2.5">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <p className="text-xs font-medium text-gray-500">
                  {t.noMessages ||
                    "Hali xabarlar yo‘q. Birinchi xabarni yozing!"}
                </p>
              </div>
            ) : (
              threadMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-[#f8f8f9] rounded-2xl px-4 py-3 max-w-[85%] ml-auto border border-gray-100"
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-[11px] font-bold text-[#c8007d]">
                      {msg.senderName || t.guest || "Mehmon"}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {msg.time}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-800 whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3.5 border-t border-gray-100 flex items-center gap-2.5 bg-white"
          >
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                t.messagePlaceholder || "Xabar matnini yozing..."
              }
              className="flex-1 bg-[#f3f3f4] focus:bg-white border border-transparent focus:border-[#c8007d]/40 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#c8007d] hover:bg-[#ad006b] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>{t.send || "Yuborish"}</span>
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col">
      <TopBar />
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-10 text-xs text-gray-500">
            ...
          </div>
        }
      >
        <MessagesContent />
      </Suspense>
      <Footer />
    </div>
  );
}

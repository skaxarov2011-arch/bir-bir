// Fayl manzili: app/messages/page.js
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Send, User } from "lucide-react";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const initialChats = [
  {
    id: 1,
    seller: "Alisher (Zamonaviy stol)",
    lastTime: "14:20",
    messages: [
      { id: 101, fromMe: false, text: "Assalomu alaykum! Stol hali sotuvda." },
      { id: 102, fromMe: true, text: "Salom! Narxini biroz tushirib berasizmi?" },
    ],
  },
  {
    id: 2,
    seller: "Madina (Yuz uchun tonik)",
    lastTime: "Kecha",
    messages: [
      { id: 201, fromMe: false, text: "Yetkazib berish xizmati Samarqand bo'ylab bor." },
    ],
  },
];

export default function MessagesPage() {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(initialChats[0].id);
  const [text, setText] = useState("");

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !activeChat) return;

    const newMsg = {
      id: Date.now(),
      fromMe: true,
      text: text.trim(),
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat.id
          ? {
              ...chat,
              lastTime: "Hozir",
              messages: [...chat.messages, newMsg],
            }
          : chat
      )
    );
    setText("");
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 pb-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#c8007d] mb-4 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Bosh sahifaga qaytish</span>
        </Link>

        <div className="flex items-center gap-2.5 mb-5">
          <MessageCircle className="w-6 h-6 text-[#c8007d]" />
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Xabarlar
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 bg-white rounded-2xl border border-gray-200 overflow-hidden min-h-[440px]">
          {/* Chap panel: Suhbatlar ro'yxati */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-gray-200 divide-y divide-gray-100">
            {chats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isSelected = chat.id === activeChat?.id;
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setActiveChatId(chat.id)}
                  className={`w-full text-left p-4 flex items-start gap-3 cursor-pointer transition ${
                    isSelected ? "bg-[#fff0f8]" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-[#c8007d]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {chat.seller}
                      </p>
                      <span className="text-[11px] text-gray-400 shrink-0">
                        {chat.lastTime}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {lastMsg?.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* O'ng panel: Yozishma oynasi */}
          <div className="md:col-span-8 flex flex-col justify-between">
            <div className="p-4 border-b border-gray-100 font-semibold text-sm text-gray-900">
              {activeChat?.seller}
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[320px] bg-[#fafafa]">
              {activeChat?.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${
                      msg.fromMe
                        ? "bg-[#c8007d] text-white rounded-br-sm"
                        : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3 border-t border-gray-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Xabar yozing..."
                className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2 text-sm outline-none focus:border-[#c8007d]"
              />
              <button
                type="submit"
                className="bg-[#c8007d] hover:bg-[#ad006b] text-white p-2.5 rounded-xl cursor-pointer transition"
                aria-label="Yuborish"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
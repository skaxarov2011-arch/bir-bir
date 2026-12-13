// Fayl manzili: app/error.js
"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-10 max-w-md w-full text-center">
        <h1 className="text-xl font-bold text-gray-900">
          Kutilmagan xatolik yuz berdi
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Sahifani qayta yuklab ko&apos;ring yoki bosh sahifaga qayting.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset?.()}
            className="bg-[#c8007d] hover:bg-[#a90069] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            Qayta urinish
          </button>
          <Link
            href="/"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium px-5 py-2.5 rounded-xl transition"
          >
            Bosh sahifa
          </Link>
        </div>
      </div>
    </div>
  );
}
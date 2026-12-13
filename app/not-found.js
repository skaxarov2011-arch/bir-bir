// Fayl manzili: app/not-found.js
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-10 max-w-md w-full text-center">
        <p className="text-4xl font-extrabold text-[#c8007d]">404</p>
        <h1 className="text-xl font-bold text-gray-900 mt-2">
          Sahifa topilmadi
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Siz izlagan sahifa ko&apos;chirilgan yoki o&apos;chirilgan bo&apos;lishi mumkin.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 bg-[#c8007d] hover:bg-[#a90069] text-white text-sm font-semibold px-6 py-3 rounded-xl transition"
        >
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
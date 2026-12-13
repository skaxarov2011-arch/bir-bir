// Fayl manzili: components/home/TrustPromoGrid.jsx
import { ShieldCheck, MessageSquareMore, Package, Smartphone } from "lucide-react";

export default function TrustPromoGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1-kartochka: 1 mln+ e'lonlar */}
        <div className="bg-[#f4f4f6] rounded-3xl p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-snug">
              1 mln+ <br /> e&apos;lonlar
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
              Yangi va ishlatilgan tovarlar, avto, ko&apos;chmas mulk va xizmatlar
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200 flex items-center justify-center shadow-xs">
              <Package className="w-10 h-10 text-[#c8007d]" />
            </div>
          </div>
        </div>

        {/* 2-kartochka: Xavfsiz BirBir chati */}
        <div className="bg-[#f4f4f6] rounded-3xl p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-snug">
              Xavfsiz <br /> BirBir chati
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
              Avtotarjimadan foydalanib savdolashing va muloqot qiling
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-200 via-fuchsia-200 to-purple-200 flex items-center justify-center shadow-xs">
              <MessageSquareMore className="w-10 h-10 text-[#c8007d]" />
            </div>
          </div>
        </div>

        {/* 3-kartochka: Tekshirilgan sotuvchilar */}
        <div className="bg-[#f4f4f6] rounded-3xl p-6 flex flex-col justify-between min-h-[250px] relative overflow-hidden">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-snug">
              Tekshirilgan <br /> sotuvchilar
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
              Sharhlar, e&apos;lonlar moderatsiyasi, MyID tekshiruvi
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-10 h-10 text-[#c8007d]" />
            </div>
          </div>
        </div>

        {/* 4-kartochka: BirBir ilovasi va QR-kod */}
        <div className="bg-[#f4f4f6] rounded-3xl p-6 flex flex-col justify-between min-h-[250px]">
          <div className="flex justify-center pt-1">
            <div className="bg-white p-2.5 rounded-2xl border border-gray-200/80 shadow-2xs">
              <svg
                viewBox="0 0 100 100"
                className="w-24 h-24 text-gray-900 fill-current"
                aria-label="BirBir ilovasi QR kodi"
              >
                <path d="M10,10 h28 v28 h-28 z M16,16 v16 h16 v-16 z M21,21 h6 v6 h-6 z" />
                <path d="M62,10 h28 v28 h-28 z M68,16 v16 h16 v-16 z M73,21 h6 v6 h-6 z" />
                <path d="M10,62 h28 v28 h-28 z M16,68 v16 h16 v-16 z M21,73 h6 v6 h-6 z" />
                <rect x="44" y="10" width="6" height="6" />
                <rect x="52" y="18" width="6" height="12" />
                <rect x="44" y="34" width="12" height="6" />
                <rect x="10" y="44" width="12" height="6" />
                <rect x="28" y="44" width="10" height="12" />
                <rect x="44" y="46" width="12" height="12" />
                <rect x="62" y="44" width="12" height="6" />
                <rect x="80" y="44" width="10" height="12" />
                <rect x="44" y="64" width="6" height="14" />
                <rect x="54" y="62" width="12" height="6" />
                <rect x="72" y="64" width="18" height="6" />
                <rect x="56" y="76" width="14" height="14" />
                <rect x="76" y="78" width="14" height="12" />
              </svg>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-base font-bold text-gray-900 leading-snug">
              BirBir ilovasida ko&apos;proq imkoniyatlar
            </h3>

            <div className="grid grid-cols-2 gap-2 mt-3">
              <a
                href="#app-store"
                className="bg-gray-950 hover:bg-gray-800 text-white rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 transition"
              >
                <Smartphone className="w-4 h-4 shrink-0" />
                <div className="leading-tight">
                  <span className="block text-[9px] text-gray-300">Yuklab oling</span>
                  <span className="block text-[11px] font-semibold">App Store</span>
                </div>
              </a>

              <a
                href="#google-play"
                className="bg-gray-950 hover:bg-gray-800 text-white rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 transition"
              >
                <Smartphone className="w-4 h-4 shrink-0 text-emerald-400" />
                <div className="leading-tight">
                  <span className="block text-[9px] text-gray-300">Yuklab oling</span>
                  <span className="block text-[11px] font-semibold">Google Play</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
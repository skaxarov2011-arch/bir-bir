"use client";

import Link from "next/link";

export default function HighlightsBanner({ lang = "uz" }) {
  const isRu = lang === "ru";

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. 1 mln+ e'lonlar */}
      <div className="rounded-[26px] bg-[#f4f4f6] hover:bg-[#efeff2] transition p-6 pb-0 flex flex-col justify-between h-[330px] overflow-hidden relative group">
        <div className="z-10">
          <h3 className="text-[20px] font-extrabold text-gray-900 leading-[1.2] tracking-tight">
            {isRu ? (
              <>
                1 млн+
                <br />
                объявлений
              </>
            ) : (
              <>
                1 mln+
                <br />
                e&apos;lonlar
              </>
            )}
          </h3>
          <p className="text-[13px] text-gray-600 mt-2.5 leading-[1.45]">
            {isRu
              ? "Новые и б/у товары, авто, недвижимость и услуги"
              : "Yangi va ishlatilgan tovarlar, avto, ko‘chmas mulk va xizmatlar"}
          </p>
        </div>

        <div className="w-full flex justify-center items-end mt-2 group-hover:scale-103 transition duration-300">
          <svg
            viewBox="0 0 260 175"
            className="w-[240px] h-[162px] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5bfa3" />
                <stop offset="100%" stopColor="#df9978" />
              </linearGradient>
              <linearGradient id="boxSide" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e5a687" />
                <stop offset="100%" stopColor="#c9805e" />
              </linearGradient>
              <linearGradient id="boxInside" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a66346" />
                <stop offset="100%" stopColor="#c47d5d" />
              </linearGradient>
              <linearGradient id="phoneGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#434756" />
                <stop offset="100%" stopColor="#1e2029" />
              </linearGradient>
              <linearGradient id="headphoneBand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5c6e0" />
                <stop offset="100%" stopColor="#d98bb8" />
              </linearGradient>
            </defs>

            <polygon points="55,95 145,75 215,98 125,122" fill="url(#boxInside)" />

            <g transform="translate(96, 22) rotate(-6)">
              <rect
                x="0"
                y="0"
                width="48"
                height="92"
                rx="9"
                fill="url(#phoneGrad)"
                stroke="#646a7d"
                strokeWidth="1.5"
              />
              <rect x="17" y="5" width="14" height="3.5" rx="1.8" fill="#111318" />
            </g>

            <g transform="translate(36, 36) rotate(-14)">
              <path
                d="M12 58 C10 42, 24 26, 38 22 L46 36 C56 42, 72 44, 84 48 C90 50, 92 58, 86 63 L14 64 C10 64, 10 61, 12 58 Z"
                fill="#ffffff"
                stroke="#e5e7eb"
                strokeWidth="1.5"
              />
              <path d="M12 58 L87 57 L86 64 L13 65 Z" fill="#f3f4f6" />
              <path
                d="M28 45 C42 48, 54 45, 65 43"
                stroke="#d4147a"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path d="M22 33 L36 24 L42 34 Z" fill="#d4147a" />
            </g>

            <g transform="translate(136, 24) rotate(8)">
              <path
                d="M14 55 C14 22, 66 22, 66 55"
                stroke="url(#headphoneBand)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <rect x="6" y="46" width="16" height="28" rx="8" fill="#e79ec7" />
              <rect x="58" y="46" width="16" height="28" rx="8" fill="#e79ec7" />
              <rect x="10" y="50" width="8" height="20" rx="4" fill="#c86da1" />
              <rect x="62" y="50" width="8" height="20" rx="4" fill="#c86da1" />
            </g>

            <polygon points="48,104 125,124 125,175 48,175" fill="url(#boxFront)" />
            <polygon points="125,124 212,102 212,175 125,175" fill="url(#boxSide)" />

            <polygon points="48,104 125,124 106,142 28,120" fill="#f8cbb3" />
            <polygon points="125,124 212,102 232,118 144,142" fill="#eab092" />
          </svg>
        </div>
      </div>

      {/* 2. Xavfsiz BirBir chati */}
      <div className="rounded-[26px] bg-[#f4f4f6] hover:bg-[#efeff2] transition p-6 flex flex-col justify-between h-[330px] overflow-hidden relative group">
        <div className="z-10">
          <h3 className="text-[20px] font-extrabold text-gray-900 leading-[1.2] tracking-tight">
            {isRu ? (
              <>
                Безопасный
                <br />
                чат BirBir
              </>
            ) : (
              <>
                Xavfsiz
                <br />
                BirBir chati
              </>
            )}
          </h3>
          <p className="text-[13px] text-gray-600 mt-2.5 leading-[1.45]">
            {isRu
              ? "Торгуйтесь и общайтесь с помощью автоперевода"
              : "Avtotarjimadan foydalanib savdolashing va muloqot qiling"}
          </p>
        </div>

        <div className="w-full flex justify-center items-center my-auto pt-2 group-hover:scale-105 transition duration-300">
          <svg viewBox="0 0 230 165" className="w-[215px] h-[155px]" fill="none">
            <defs>
              <linearGradient id="chatBack" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d8e2ff" />
                <stop offset="100%" stopColor="#a7b8f8" />
              </linearGradient>
              <linearGradient id="chatFront" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffe0f2" />
                <stop offset="55%" stopColor="#f8bce0" />
                <stop offset="100%" stopColor="#e798c9" />
              </linearGradient>
            </defs>

            <g transform="translate(88, 36)">
              <rect
                x="0"
                y="0"
                width="112"
                height="86"
                rx="22"
                fill="url(#chatBack)"
              />
              <polygon points="88,84 106,104 104,80" fill="#a7b8f8" />
            </g>

            <g transform="translate(26, 16)">
              <rect
                x="0"
                y="0"
                width="124"
                height="94"
                rx="24"
                fill="url(#chatFront)"
              />
              <rect
                x="2"
                y="2"
                width="120"
                height="90"
                rx="22"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              <polygon points="22,92 16,115 44,92" fill="#ea9ecc" />

              <circle cx="38" cy="47" r="7.5" fill="#c8007d" />
              <circle cx="62" cy="47" r="7.5" fill="#c8007d" />
              <circle cx="86" cy="47" r="7.5" fill="#c8007d" />
            </g>
          </svg>
        </div>
      </div>

      {/* 3. Tekshirilgan sotuvchilar */}
      <div className="rounded-[26px] bg-[#f4f4f6] hover:bg-[#efeff2] transition p-6 flex flex-col justify-between h-[330px] overflow-hidden relative group">
        <div className="z-10">
          <h3 className="text-[20px] font-extrabold text-gray-900 leading-[1.2] tracking-tight">
            {isRu ? (
              <>
                Проверенные
                <br />
                продавцы
              </>
            ) : (
              <>
                Tekshirilgan
                <br />
                sotuvchilar
              </>
            )}
          </h3>
          <p className="text-[13px] text-gray-600 mt-2.5 leading-[1.45]">
            {isRu
              ? "Отзывы, модерация объявлений, проверка MyID"
              : "Sharhlar, e'lonlar moderatsiyasi, MyID tekshiruvi"}
          </p>
        </div>

        <div className="w-full flex justify-center items-center my-auto pt-2 group-hover:scale-105 transition duration-300">
          <svg viewBox="0 0 210 175" className="w-[195px] h-[160px]" fill="none">
            <defs>
              <linearGradient id="shieldShadow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c5d3f8" />
                <stop offset="100%" stopColor="#9db1ee" />
              </linearGradient>
              <linearGradient id="shieldBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#edf6f1" />
                <stop offset="55%" stopColor="#d4e7dc" />
                <stop offset="100%" stopColor="#b8d4c4" />
              </linearGradient>
            </defs>

            <path
              d="M114 16 L166 36 C168 92, 152 132, 114 158 C76 132, 60 92, 62 36 Z"
              fill="url(#shieldShadow)"
            />

            <path
              d="M102 14 L154 34 C156 90, 140 130, 102 156 C64 130, 48 90, 50 34 Z"
              fill="url(#shieldBody)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            <path
              d="M80 84 L96 100 L128 66"
              stroke="#c8007d"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* 4. BirBir ilovasida ko'proq imkoniyatlar */}
      <div className="rounded-[26px] bg-[#f4f4f6] p-6 flex flex-col items-center justify-between text-center h-[330px]">
        <div className="w-[144px] h-[144px] rounded-2xl bg-white p-2.5 shadow-2xs flex items-center justify-center mt-1">
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://birbir.uz"
            alt="BirBir QR"
            className="w-full h-full object-contain"
          />
        </div>

        <h3 className="text-[18px] font-extrabold text-gray-900 leading-[1.25] mt-2">
          {isRu ? (
            <>
              Больше возможностей
              <br />в приложении BirBir
            </>
          ) : (
            <>
              BirBir ilovasida
              <br />
              ko&apos;proq imkoniyatlar
            </>
          )}
        </h3>

        <div className="grid grid-cols-2 gap-2 w-full">
          <Link
            href="/add"
            className="bg-[#1b1b1d] hover:bg-black text-white rounded-xl px-2.5 py-2 flex items-center justify-center gap-1.5 transition"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.3c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-1.01 2.96 1.07.08 2.16-.53 2.83-1.34z" />
            </svg>
            <div className="text-left leading-none">
              <span className="block text-[8px] text-gray-300">
                {isRu ? "Загрузите в" : "Yuklab oling"}
              </span>
              <span className="block text-[11px] font-bold mt-0.5">
                App Store
              </span>
            </div>
          </Link>

          <Link
            href="/add"
            className="bg-[#1b1b1d] hover:bg-black text-white rounded-xl px-2.5 py-2 flex items-center justify-center gap-1.5 transition"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
              <path fill="#00d2ff" d="M3 2.5v19l10.5-9.5L3 2.5z" />
              <path fill="#00f076" d="M13.5 12L3 2.5l14 8-3.5 1.5z" />
              <path fill="#ff3a44" d="M13.5 12l3.5 1.5-14 8L13.5 12z" />
              <path fill="#ffd500" d="M17 10.5L21 12l-4 1.5-3.5-1.5 3.5-1.5z" />
            </svg>
            <div className="text-left leading-none">
              <span className="block text-[8px] text-gray-300">
                {isRu ? "Доступно в" : "Mavjud"}
              </span>
              <span className="block text-[11px] font-bold mt-0.5">
                Google Play
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

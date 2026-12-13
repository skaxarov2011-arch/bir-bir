// Fayl manzili: components/layout/MobileNav.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Heart, PlusCircle, MessageCircle, User } from "lucide-react";

export default function MobileNav() {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "Bosh sahifa", icon: Home },
    { href: "/favorites", label: "Sevimlilar", icon: Heart },
    { href: "/post-ad", label: "Sotish", icon: PlusCircle },
    { href: "/messages", label: "Xabarlar", icon: MessageCircle },
    { href: "/login", label: "Profil", icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 flex items-center justify-around py-2">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 text-[11px] transition ${
              active ? "text-[#c8007d] font-semibold" : "text-gray-600"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
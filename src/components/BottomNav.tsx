"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusSquare, User } from "lucide-react";
import { NAV } from "@/lib/strings";

const ITEMS = [
  { href: "/", label: NAV.home, icon: Home },
  { href: "/cars", label: NAV.search, icon: Search },
  { href: "/sell", label: NAV.sell, icon: PlusSquare },
  { href: "/login", label: NAV.account, icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-b3-line bg-b3-paper md:hidden"
      aria-label="التنقل السفلي"
    >
      <div className="grid grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : item.href === "/login"
                ? pathname?.startsWith("/login") || pathname?.startsWith("/dashboard")
                : pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 text-caption whitespace-nowrap ${
                active ? "text-b3-ink font-semibold" : "text-b3-muted"
              }`}
            >
              <Icon
                size={20}
                strokeWidth={1.5}
                className={active ? "text-b3-red" : "text-b3-muted"}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

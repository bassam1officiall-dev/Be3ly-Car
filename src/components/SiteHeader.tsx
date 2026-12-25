"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPANY, NAV } from "@/lib/strings";

const DESKTOP_LINKS = [
  { href: "/", label: NAV.home },
  { href: "/cars", label: NAV.cars },
  { href: "/sell", label: NAV.sell },
  { href: "/dealers", label: NAV.dealers },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-b3-line bg-b3-ink text-b3-paper">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="b3-tap inline-flex items-center focus:outline-none"
          aria-label={COMPANY.nameAr}
        >
          <BrandMark variant="dark" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="التنقل الرئيسي">
          {DESKTOP_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-meta whitespace-nowrap border-b-2 py-1 transition-colors ${
                  active
                    ? "border-b3-red text-b3-paper font-semibold"
                    : "border-transparent text-b3-line hover:text-b3-paper"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${COMPANY.phone}`}
            className="hidden items-center gap-1.5 text-meta text-b3-paper whitespace-nowrap md:inline-flex b3-tap px-2"
          >
            <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
            <span className="b3-ltr">{COMPANY.phone}</span>
          </a>
          <Link
            href="/login"
            className="b3-tap inline-flex items-center justify-center rounded-control border border-b3-muted px-3 text-meta text-b3-paper whitespace-nowrap hover:border-b3-paper"
          >
            {NAV.login}
          </Link>
        </div>
      </div>
    </header>
  );
}

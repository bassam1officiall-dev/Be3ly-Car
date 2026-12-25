import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { COMPANY, FOOTER, NAV } from "@/lib/strings";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-b3-line bg-b3-paper pb-24 pt-8 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <BrandMark variant="light" />
            <p className="mt-3 text-meta text-b3-muted">{FOOTER.about}</p>
            <p className="mt-2 text-meta font-semibold text-b3-ink">{COMPANY.tagline}</p>
          </div>

          <div>
            <h2 className="text-meta font-semibold text-b3-ink">{FOOTER.linksTitle}</h2>
            <ul className="mt-3 space-y-2 text-meta text-b3-muted">
              <li>
                <Link href="/cars" className="hover:text-b3-ink">
                  {NAV.cars}
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-b3-ink">
                  {NAV.sell}
                </Link>
              </li>
              <li>
                <Link href="/dealers" className="hover:text-b3-ink">
                  {NAV.dealers}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/seller" className="hover:text-b3-ink">
                  لوحة البائع
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-meta font-semibold text-b3-ink">{FOOTER.contactTitle}</h2>
            <p className="mt-3 text-card-title font-display font-extrabold text-b3-ink">
              <a href={`tel:${COMPANY.phone}`} className="b3-ltr hover:text-b3-red">
                {COMPANY.phone}
              </a>
            </p>
            <p className="mt-1 text-caption text-b3-muted">{FOOTER.phoneHint} · {COMPANY.location}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-b3-line pt-4 text-caption text-b3-muted">
          {FOOTER.demoDisclaimer}
        </div>
      </div>
    </footer>
  );
}

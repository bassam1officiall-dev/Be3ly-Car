import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Almarai } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BottomNav } from "@/components/BottomNav";
import { COMPANY } from "@/lib/strings";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["800"],
  variable: "--font-almarai",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${COMPANY.nameAr} | ${COMPANY.wordmark}`,
  description: "شركة تسويق وبيع سيارات للغير. القاهرة الجديدة.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${almarai.variable}`}
    >
      <body className="min-h-screen bg-b3-ground text-b3-ink font-sans">
        <SiteHeader />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
        <BottomNav />
      </body>
    </html>
  );
}

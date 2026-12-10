import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Chakra_Petch, IBM_Plex_Sans_Thai } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import ContentGuard from "@/components/ContentGuard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InAppNotice from "@/components/InAppNotice";
import UIProvider from "@/components/UIProvider";
import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin", "thai"],
  weight: ["500", "600", "700"],
});

const plex = IBM_Plex_Sans_Thai({
  variable: "--font-plex",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "https://big-mountain-music-village-showtime.vercel.app"),
  ),
  title: {
    default: "ตาราง Big Mountain 2026 เวลาศิลปินทุกเวที · BMV Showtime",
    template: "%s · BMV Showtime",
  },
  description:
    "ตารางบิ๊กเมาน์เท่น 2569 (Big Mountain 2026) เวลาศิลปินทุกเวที ไลน์อัพ BMV หมู่ 1–5 และ Silence Disco 12–13 ธ.ค. ฟาร์มโชคชัย 3 เขาใหญ่ จัดตารางของคุณเองได้",
  applicationName: "BMV Showtime",
  authors: [{ name: "BMV Showtime" }],
  creator: "BMV Showtime",
  keywords: [
    "ตาราง Big Mountain 2026",
    "Big Mountain 2026 ตารางศิลปิน",
    "Big Mountain Village 2026",
    "Big Mountain Village 2569",
    "Big Mountain Village Showtime",
    "Big Mountain 2026 line up",
    "Big Mountain 2026 timetable",
    "BigMountain 2026",
    "BMV 2026",
    "BMV Showtime",
    "บิ๊กเมาน์เท่น",
    "บิ๊กเมาน์เท่น 2569",
    "ตารางบิ๊กเมาน์เท่น",
    "บิ๊กเมาเท่น 2026",
    "บิ๊กเมาน์เท่น วิลเลจ",
    "ไลน์อัพบิ๊กเมาน์เท่น",
    "ตารางคอนเสิร์ต Big Mountain",
    "ตารางศิลปิน Big Mountain Village",
    "ผังงาน Big Mountain",
    "คอนเสิร์ตเขาใหญ่",
    "ฟาร์มโชคชัย 3",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "ตาราง Big Mountain 2026 เวลาศิลปินทุกเวที · BMV Showtime",
    description: "ดูตารางทุกเวที จัดตารางของคุณเอง และดาวน์โหลดรูปตารางแบบคมชัด",
    images: [{ url: "/posters/showtime.jpg", width: 1280, height: 1280 }],
    locale: "th_TH",
    type: "website",
    url: "/",
    siteName: "BMV Showtime",
  },
  twitter: {
    card: "summary_large_image",
    title: "ตาราง Big Mountain 2026 เวลาศิลปินทุกเวที · BMV Showtime",
    description: "เช็กตารางทุกเวที เลือกศิลปินที่ชอบ และจัดตารางดูคอนเสิร์ตของคุณเอง",
    images: ["/posters/showtime.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0d1b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${chakra.variable} ${plex.variable} antialiased`}>
      <body className="min-h-dvh">
        <UIProvider>
          <InAppNotice />
          <Header />
          <main>{children}</main>
          <Footer />
          <BottomNav />
          <ContentGuard />
          <Analytics />
          <SpeedInsights />
        </UIProvider>
      </body>
    </html>
  );
}

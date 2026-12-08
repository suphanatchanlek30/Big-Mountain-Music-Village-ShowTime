import type { Metadata } from "next";
import ArtistDirectory from "@/components/ArtistDirectory";
import { ARTIST_LIST } from "@/lib/artists";

export const metadata: Metadata = {
  title: "ศิลปินทั้งหมด",
  description: `รายชื่อศิลปินทั้ง ${ARTIST_LIST.length} รายใน Big Mountain Village 2026 พร้อมเวลาและเวที`,
  alternates: { canonical: "/artists" },
  openGraph: {
    title: "ศิลปินทั้งหมดใน Big Mountain Village 2026",
    description: `ค้นหาเวลาและเวทีของศิลปินทั้ง ${ARTIST_LIST.length} รายในงาน Big Mountain Village 2026`,
    url: "/artists",
    type: "website",
  },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">Line-up</p>
      <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">ศิลปินทั้งหมด</h1>
      <p className="mt-2 text-mute">กดที่ศิลปินเพื่อดูเวลาแสดงทุกรอบ และเพิ่มลงตารางของคุณ</p>
      <ArtistDirectory />
    </div>
  );
}

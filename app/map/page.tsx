import type { Metadata } from "next";
import { IconDownload } from "@/components/icons";
import ZoomableImage from "@/components/ZoomableImage";
import { STAGES } from "@/data/lineup";
import SaveButton from "@/components/SaveButton";

export const metadata: Metadata = {
  title: "แผนผังงาน",
  description: "แผนผัง Big Mountain Village 2026 ฟาร์มโชคชัย 3 — เวทีหมู่ 1–5 โซนอาหาร ห้องน้ำ ปฐมพยาบาล และลานจอดรถ",
  alternates: { canonical: "/map" },
  openGraph: {
    title: "แผนผังงาน Big Mountain Village 2026",
    description: "ดูตำแหน่งเวทีหมู่ 1–5, Silence Disco, จุดอาหาร ทางเข้า และที่จอดรถในฟาร์มโชคชัย 3",
    url: "/map",
    images: [{ url: "/posters/map.jpg" }],
    type: "website",
  },
};

const LEGEND = [
  ["โซนอาหาร A / B / C", "ใกล้หมู่ 2, หมู่ 3–4 และหมู่ 5"],
  ["Landmark & Merchandise", "กลางลาน ใกล้จุดนวด"],
  ["Slow Bar & Silence Disco", "ระหว่างหมู่ 3 กับหมู่ 1 · ดีเจ 18:00–00:00"],
  ["Car Camping", "ฝั่งซ้ายใกล้ทางเข้า"],
  ["ทางเข้างาน (Gateway)", "จุดตรวจกระเป๋า / จุดรับริสต์แบนด์"],
  ["ลานจอดรถ", "เขาใหญ่ · ปากช่อง · รถสาธารณะ · มอเตอร์ไซค์"],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">Festival map</p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">แผนผังงาน</h1>
          <p className="mt-2 text-mute">ฟาร์มโชคชัย 3 · ถ.ธนะรัชต์ · ใช้นิ้วถ่างหรือดับเบิลคลิกเพื่อซูม</p>
        </div>
        <SaveButton src="/posters/map.jpg" filename="bmv-map.jpg" className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 font-display font-bold text-night">
          <IconDownload width={18} /> ดาวน์โหลดแผนผัง
        </SaveButton>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <ZoomableImage src="/posters/map.jpg" alt="แผนผังงาน Big Mountain Village" width={1638} height={2048} priority className="rounded-3xl ring-1 ring-white/10" />
        <aside className="space-y-6">
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-mute">เวที</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {STAGES.map((s) => (
                <li key={s.id} className="flex items-center gap-3 rounded-2xl bg-night-2 p-2 lg:p-3">
                  <span className="size-3 shrink-0 rounded-full" style={{ background: s.color }} />
                  <span className="font-display font-bold">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-mute">จุดสำคัญ</h2>
            <ul className="mt-3 space-y-2">
              {LEGEND.map(([t, d]) => (
                <li key={t} className="rounded-2xl bg-night-2 p-3">
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-mute">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

"use client";

import { festivalDay, FESTIVAL_START, useNow } from "@/lib/time";

const END = Date.parse("2026-12-14T01:00:00+07:00");

export default function Countdown() {
  const now = useNow();
  if (now == null) {
    return <div className="h-[76px]" aria-hidden />;
  }
  if (now >= END) {
    return <p className="font-display text-lg font-semibold text-mute">จบงานแล้ว ขอบคุณที่มาเป็นส่วนหนึ่งของหมู่บ้าน</p>;
  }
  if (festivalDay(now) && now >= FESTIVAL_START - 6 * 3600_000) {
    return (
      <a href="#now" className="inline-flex items-center gap-3 rounded-2xl bg-fire/15 px-4 py-3 ring-1 ring-fire/40">
        <span className="live-dot size-2.5 rounded-full bg-fire text-fire" />
        <span className="font-display text-lg font-bold">งานกำลังจัดอยู่ตอนนี้ ดูว่าใครเล่นอยู่ →</span>
      </a>
    );
  }
  const diff = Math.max(0, FESTIVAL_START - now);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const cells = [
    { v: d, l: "วัน" },
    { v: h, l: "ชั่วโมง" },
    { v: m, l: "นาที" },
  ];
  return (
    <div aria-label={`อีก ${d} วัน ${h} ชั่วโมง ${m} นาที ถึงวันงาน`}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mute">นับถอยหลังถึงวันงาน</p>
      <div className="flex gap-2">
        {cells.map((c) => (
          <div
            key={c.l}
            className="min-w-[72px] rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-center backdrop-blur"
          >
            <div className="font-display text-3xl font-bold tabular-nums leading-none text-sun">
              {String(c.v).padStart(2, "0")}
            </div>
            <div className="mt-1 text-[11px] text-mute">{c.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

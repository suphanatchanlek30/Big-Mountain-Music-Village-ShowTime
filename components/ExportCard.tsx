/* eslint-disable @next/next/no-img-element -- plain <img> so html-to-image can inline same-origin files */
import { forwardRef } from "react";
import { EVENT, type DayId, type Performance } from "@/data/lineup";
import { STAGE_MAP } from "@/lib/artists";
import { showTitle } from "./bits";

export type ExportFormat = "story" | "feed";

const ExportCard = forwardRef<HTMLDivElement, { day: DayId; items: Performance[]; format: ExportFormat }>(
  function ExportCard({ day, items, format }, ref) {
    const H = format === "story" ? 1920 : 1350;
    const dayColor = day === "sat" ? "#ff4fd8" : "#ffe21a";
    // scale rows to the amount of content so short lists still fill the card nicely
    const room = format === "story" ? 1250 : 760;
    const weight = items.reduce((n, p) => n + (p.title.length > 34 ? 2 : 1), 0) || 1;
    const rowH = Math.min(170, Math.max(64, room / weight));
    const base = Math.round(Math.min(52, Math.max(26, rowH * 0.34)));
    const mascot = STAGE_MAP[items[0]?.stage ?? "moo3"].mascot;
    return (
      <div
        ref={ref}
        style={{ width: 1080, height: H, fontFamily: "var(--font-plex)" }}
        className="relative flex flex-col overflow-hidden bg-night text-ink"
      >
        <img src="/posters/showtime.jpg" alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-[50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-night/30 via-night/75 to-night" />

        <div className="relative flex items-center justify-between px-[72px] pt-[72px]">
          <img src="/brand/logo.png" alt="" style={{ height: 150 }} />
          <div className="text-right font-display">
            <div style={{ fontSize: 30 }} className="font-semibold text-mute">12–13 ธ.ค. 69</div>
            <div style={{ fontSize: 30 }} className="font-semibold text-mute">ฟาร์มโชคชัย 3</div>
          </div>
        </div>

        <div className="relative px-[72px] pt-10 font-display">
          <div style={{ fontSize: 34, letterSpacing: "0.3em" }} className="font-semibold text-ink/80">MY SHOWTIME</div>
          <div style={{ fontSize: 92, color: dayColor, lineHeight: 1.05 }} className="mt-2 font-bold">
            {EVENT.dayLabel[day].en}
          </div>
        </div>

        <ol className="relative mt-10 flex flex-col px-[72px]" style={{ gap: Math.round(base * 0.45) }}>
          {items.map((p) => {
            const s = STAGE_MAP[p.stage];
            const long = p.title.length > 34;
            return (
              <li
                key={p.id}
                className="flex items-center rounded-[28px] bg-white/[0.08]"
                style={{ gap: 28, padding: `${Math.round(base * 0.55)}px 32px`, borderLeft: `14px solid ${s.color}` }}
              >
                <span className="shrink-0 font-display font-bold tabular-nums" style={{ fontSize: base * 0.9, color: dayColor, width: base * 5.6 }}>
                  {p.start}
                  <span style={{ opacity: 0.55 }}>–{p.end}</span>
                </span>
                <span
                  className="min-w-0 flex-1 font-display font-bold uppercase"
                  style={{ fontSize: long ? base * 0.72 : base, lineHeight: 1.15 }}
                >
                  {showTitle(p.title)}
                </span>
                <span
                  className="shrink-0 rounded-full font-display font-bold text-white"
                  style={{ background: s.color, fontSize: Math.max(24, base * 0.62), padding: "6px 22px" }}
                >
                  {s.name}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="relative mt-auto flex items-end justify-between px-[72px] pb-[64px]">
          <div className="font-display text-mute" style={{ fontSize: 26 }}>
            BMV SHOWTIME · fan-made
          </div>
          {mascot && <img src={mascot} alt="" style={{ height: 230 }} className="-mb-[64px]" />}
        </div>
      </div>
    );
  },
);

export default ExportCard;

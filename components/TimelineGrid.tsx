"use client";

import { STAGES, toMinutes, type DayId, type Performance } from "@/data/lineup";
import { slugify } from "@/lib/artists";
import { usePlan } from "@/lib/plan";
import { festivalDay, slotStatus } from "@/lib/time";
import { showTitle, StarButton, stageVars } from "./bits";
import { useUI } from "./UIProvider";

const START = 12 * 60 + 48; // a little headroom so the 13:00 label is not clipped
const END = 25 * 60 + 30;
const PX = 2.1;
const HOURS = Array.from({ length: 13 }, (_, i) => 13 * 60 + i * 60);

const fmt = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default function TimelineGrid({
  day,
  slots,
  now,
}: {
  day: DayId;
  slots: Performance[];
  now: number | null;
}) {
  const { openSheet } = useUI();
  const plan = usePlan();
  const height = (END - START) * PX;

  let nowLine: number | null = null;
  if (now != null && festivalDay(now) === day) {
    const d = new Date(now + 7 * 3600_000); // shift to Bangkok wall clock
    let mins = d.getUTCHours() * 60 + d.getUTCMinutes();
    if (mins < 6 * 60) mins += 24 * 60;
    if (mins >= START && mins <= END) nowLine = (mins - START) * PX;
  }

  return (
    <div className="relative h-[72vh] min-h-[480px] overflow-auto overscroll-contain rounded-3xl border border-white/8 bg-night-2 no-scrollbar">
      <div className="grid min-w-[960px] grid-cols-[56px_repeat(6,minmax(150px,1fr))]">
        {/* header */}
        <div className="sticky left-0 top-0 z-30 bg-night-2" />
        {STAGES.map((s) => (
          <div
            key={s.id}
            style={stageVars(s)}
            className="sticky top-0 z-20 border-b border-white/8 bg-night-2/95 px-2 py-3 text-center backdrop-blur"
          >
            <span className="sign inline-block whitespace-nowrap rounded-md px-3 py-1 font-display text-sm font-bold text-white">{s.name}</span>
          </div>
        ))}

        {/* time column */}
        <div className="sticky left-0 z-10 bg-night-2" style={{ height }}>
          {HOURS.map((h) => (
            <span
              key={h}
              className="absolute left-2 -translate-y-1/2 font-display text-xs font-semibold tabular-nums text-mute"
              style={{ top: (h - START) * PX }}
            >
              {fmt(h)}
            </span>
          ))}
        </div>

        {/* stage columns */}
        {STAGES.map((s) => (
          <div key={s.id} className="relative border-l border-white/6" style={{ height }}>
            {HOURS.map((h) => (
              <span key={h} className="absolute inset-x-0 border-t border-white/[0.05]" style={{ top: (h - START) * PX }} />
            ))}
            {slots
              .filter((p) => p.stage === s.id)
              .map((p) => {
                const top = (toMinutes(p.start) - START) * PX;
                const h = (toMinutes(p.end) - toMinutes(p.start)) * PX - 4;
                const starred = plan.includes(p.id);
                const st = slotStatus(p, now);
                return (
                  <div
                    key={p.id}
                    style={{ ...stageVars(s), top: top + 2, height: h }}
                    className={`group absolute inset-x-1.5 overflow-hidden rounded-xl transition hover:z-10 hover:-translate-y-0.5 hover:shadow-xl ${
                      starred ? "ring-2 ring-lime" : "ring-1 ring-white/10"
                    } ${st === "past" ? "opacity-45" : ""}`}
                  >
                    <span className="absolute inset-0 bg-[linear-gradient(160deg,var(--stage),color-mix(in_oklab,var(--stage)_45%,var(--stage-deep)))]" />
                    <button
                      type="button"
                      onClick={() =>
                        openSheet(
                          p.artists.length === 1 && p.type !== "activity"
                            ? { kind: "artist", slug: slugify(p.artists[0]) }
                            : { kind: "slot", id: p.id },
                        )
                      }
                      title={`${p.title} · ${p.start}–${p.end}`}
                      className="relative block h-full w-full py-1.5 pl-2.5 pr-9 text-left"
                    >
                      <span className="block font-display text-[11px] font-semibold tabular-nums text-white/80">
                        {p.start}–{p.end}
                      </span>
                      <span
                        className={`mt-0.5 block font-display text-[13px] font-bold uppercase leading-tight text-white ${
                          h < 70 ? "line-clamp-1" : "line-clamp-3"
                        } ${p.type === "activity" ? "italic normal-case" : ""}`}
                      >
                        {showTitle(p.title)}
                      </span>
                    </button>
                    <StarButton perf={p} size="sm" className={`absolute right-0.5 top-0.5 ${starred ? "" : "text-white/70"}`} />
                  </div>
                );
              })}
          </div>
        ))}
      </div>
      {nowLine != null && (
        <div className="pointer-events-none absolute left-0 z-20 flex w-full min-w-[960px] items-center" style={{ top: nowLine + 54 }}>
          <span className="ml-1 rounded-full bg-fire px-1.5 py-0.5 text-[10px] font-bold text-white">NOW</span>
          <span className="h-0.5 flex-1 bg-fire shadow-[0_0_10px] shadow-fire" />
        </div>
      )}
    </div>
  );
}

"use client";

import { PERFORMANCES, STAGES, toDate } from "@/data/lineup";
import { slugify } from "@/lib/artists";
import { sortPerformances } from "@/lib/plan";
import { festivalDay, slotStatus, useNow } from "@/lib/time";
import { stageVars } from "./bits";
import { useUI } from "./UIProvider";

export default function NowPlaying() {
  const now = useNow();
  const { openSheet } = useUI();
  const day = festivalDay(now);
  if (!day || now == null) return null;

  const slots = sortPerformances(PERFORMANCES.filter((p) => p.day === day));

  return (
    <section id="now" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8" aria-label="กำลังแสดงตอนนี้">
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold uppercase">
        <span className="live-dot size-3 rounded-full bg-fire text-fire" /> Now on stage
      </h2>
      <div className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0 xl:grid-cols-6">
        {STAGES.map((s) => {
          const mine = slots.filter((p) => p.stage === s.id);
          const live = mine.find((p) => slotStatus(p, now) === "live");
          const next = mine.find((p) => slotStatus(p, now) === "upcoming");
          const mins = next ? Math.round((toDate(next.day, next.start).getTime() - now) / 60000) : 0;
          return (
            <div key={s.id} style={stageVars(s)} className="wood grain min-w-[240px] snap-start sm:min-w-0 overflow-hidden rounded-2xl p-4 ring-1 ring-white/10">
              <div className="relative z-[2]">
                <span className="sign inline-block rounded px-2.5 py-0.5 font-display text-sm font-bold text-white">{s.name}</span>
                {live ? (
                  <button
                    className="mt-3 block text-left"
                    onClick={() => openSheet(live.artists.length === 1 && live.type !== "activity" ? { kind: "artist", slug: slugify(live.artists[0]) } : { kind: "slot", id: live.id })}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest text-lime">กำลังแสดง</span>
                    <span className="mt-0.5 line-clamp-2 block font-display text-lg font-bold uppercase leading-tight text-white">{live.title}</span>
                    <span className="text-sm text-white/70">ถึง {live.end} น.</span>
                  </button>
                ) : (
                  <p className="mt-3 font-display text-lg font-semibold text-white/60">ช่วงพักเวที</p>
                )}
                {next && (
                  <p className="mt-3 border-t border-white/10 pt-2 text-sm text-white/80">
                    ถัดไป <span className="font-semibold text-white">{next.title.split(" (")[0]}</span>
                    <span className="text-white/60"> · {mins < 60 ? `อีก ${mins} นาที` : next.start}</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { EVENT, type DayId, type Performance, type Stage } from "@/data/lineup";
import { slotStatus } from "@/lib/time";
import { slugify } from "@/lib/artists";
import { showTitle, StarButton, stageVars } from "./bits";
import { IconInfo } from "./icons";
import { useUI } from "./UIProvider";

export function WoodSign({ stage, className = "" }: { stage: Stage; className?: string }) {
  return (
    <div style={stageVars(stage)} className={`flex flex-col items-center ${className}`}>
      <div className="sign rounded-md px-5 py-1.5 font-display text-xl font-bold tracking-wide text-white [text-shadow:0_2px_0_rgb(0_0_0/0.45)] sm:text-2xl">
        {stage.name}
      </div>
      <div className="h-4 w-2.5 bg-gradient-to-r from-[#4a2a14] to-[#2c170a]" />
    </div>
  );
}

export default function StageBoard({
  stage,
  day,
  slots,
  now,
  large = false,
  animKey,
}: {
  stage: Stage;
  day: DayId;
  slots: Performance[];
  now: number | null;
  large?: boolean;
  animKey: string;
}) {
  const { openSheet } = useUI();
  const dayColor = day === "sat" ? "text-sat" : "text-sun";

  return (
    <article style={stageVars(stage)} className="group/board relative pt-[64px]" aria-label={`${stage.name} ${EVENT.dayLabel[day].th}`}>
      <WoodSign stage={stage} className="absolute left-5 top-0 z-[3] origin-bottom transition-transform duration-500 group-hover/board:-rotate-3" />
      {stage.mascot && (
        <Image
          src={stage.mascot}
          alt=""
          width={560}
          height={330}
          sizes="200px"
          className={`pointer-events-none absolute right-3 z-[3] w-auto drop-shadow-[0_10px_14px_rgb(0_0_0/0.55)] transition-transform duration-500 group-hover/board:-translate-y-1.5 group-hover/board:rotate-2 ${
            large ? "top-[-30px] h-[106px]" : "top-[-12px] h-[88px]"
          }`}
        />
      )}
      <div className="wood wood-frame grain relative rounded-2xl px-3 pb-3 pt-5 sm:px-4">
        <h3 className={`relative z-[2] px-2 font-display text-lg font-bold tracking-wide sm:text-xl ${dayColor}`}>
          {EVENT.dayLabel[day].en}
        </h3>
        <ol key={animKey} className="relative z-[2] mt-2">
          {slots.map((p, i) => {
            const st = slotStatus(p, now);
            const activity = p.type === "activity";
            return (
              <li
                key={p.id}
                style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
                className={`animate-fade-up border-b border-dashed border-white/10 last:border-0 ${st === "past" ? "opacity-45" : ""}`}
              >
                <div
                  className={`flex items-center gap-2 rounded-xl py-1 pl-2 transition-colors hover:bg-white/[0.06] ${
                    st === "live" ? "bg-lime/10 ring-1 ring-lime/60" : ""
                  }`}
                >
                  <span className={`w-[104px] shrink-0 font-display font-semibold tabular-nums sm:w-[112px] ${dayColor} ${large ? "text-base sm:text-lg" : "text-[15px]"}`}>
                    {p.start} – {p.end}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openSheet(
                        p.artists.length === 1 && !activity
                          ? { kind: "artist", slug: slugify(p.artists[0]) }
                          : { kind: "slot", id: p.id },
                      )
                    }
                    className={`min-w-0 flex-1 py-1.5 text-right font-display font-semibold uppercase leading-snug tracking-wide text-white decoration-lime decoration-2 underline-offset-4 hover:underline ${
                      large ? "text-base sm:text-lg" : "text-[15px]"
                    } ${activity ? "italic text-white/80 normal-case" : ""}`}
                  >
                    {st === "live" && (
                      <span className="mr-2 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-fire px-1.5 py-0.5 align-middle text-[10px] not-italic text-white">
                        <span className="live-dot size-1.5 rounded-full bg-white text-white" />
                        LIVE
                      </span>
                    )}
                    {showTitle(p.title)}
                    {p.note && <IconInfo width={14} className="ml-1 inline align-[-1px] text-sun" aria-label={p.note} />}
                  </button>
                  <StarButton perf={p} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { EVENT, type Performance, type Stage } from "@/data/lineup";
import { initials, STAGE_MAP, type Artist } from "@/lib/artists";
import { togglePlan, usePlan } from "@/lib/plan";
import { IconStar } from "./icons";
import { useUI } from "./UIProvider";

/** Collab separators: keep a lowercase-looking "×" even under `uppercase`. */
export const showTitle = (t: string) => t.replace(/ x /g, " × ");

export function stageVars(stage: Stage): React.CSSProperties {
  return { "--stage": stage.color, "--stage-deep": stage.colorDeep } as React.CSSProperties;
}

export function StageChip({ stageId, size = "sm" }: { stageId: Performance["stage"]; size?: "sm" | "md" }) {
  const s = STAGE_MAP[stageId];
  return (
    <span
      style={stageVars(s)}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-(--stage) font-display font-semibold text-white ${
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
    >
      {s.name}
    </span>
  );
}

export function DayLabel({ day }: { day: Performance["day"] }) {
  return (
    <span className={`font-display font-semibold ${day === "sat" ? "text-sat" : "text-sun"}`}>
      {EVENT.dayLabel[day].th}
    </span>
  );
}

export function Avatar({ artist, size = 64, stageId }: { artist: Artist; size?: number; stageId?: Performance["stage"] }) {
  const s = STAGE_MAP[stageId ?? artist.stages[0]];
  if (artist.image) {
    return (
      <Image
        src={artist.image}
        alt={artist.name}
        width={size}
        height={size}
        className="shrink-0 rounded-2xl object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{ ...stageVars(s), width: size, height: size, fontSize: size * 0.36 }}
      className="wood grain grid shrink-0 place-items-center overflow-hidden rounded-2xl font-display font-bold text-white ring-1 ring-white/10"
    >
      <span className="relative z-[2] drop-shadow-[0_2px_0_rgb(0_0_0/0.5)]">{initials(artist.name)}</span>
    </span>
  );
}

export function StarButton({
  perf,
  className = "",
  size = "md",
}: {
  perf: Performance;
  className?: string;
  size?: "sm" | "md";
}) {
  const plan = usePlan();
  const { toast } = useUI();
  const [bump, setBump] = useState(0);
  const active = plan.includes(perf.id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        const added = togglePlan(perf.id);
        setBump((b) => b + 1);
        toast(added ? `เพิ่ม ${perf.title.split(" (")[0]} ลงตารางของฉันแล้ว` : "นำออกจากตารางของฉันแล้ว");
      }}
      aria-pressed={active}
      aria-label={active ? `นำ ${perf.title} ออกจากตารางของฉัน` : `เพิ่ม ${perf.title} ลงตารางของฉัน`}
      className={`grid shrink-0 place-items-center rounded-full transition-colors ${size === "sm" ? "size-9" : "size-11"} ${
        active ? "text-lime" : "text-white/45 hover:bg-white/10 hover:text-white"
      } ${className}`}
    >
      <IconStar key={bump} filled={active} width={size === "sm" ? 18 : 22} height={size === "sm" ? 18 : 22} className={bump ? "animate-pop" : ""} />
    </button>
  );
}

export function Time({ p, className = "" }: { p: Performance; className?: string }) {
  return (
    <span className={`font-display font-semibold tabular-nums ${className}`}>
      <time>{p.start}</time>
      <span className="opacity-60"> – </span>
      <time>{p.end}</time>
    </span>
  );
}

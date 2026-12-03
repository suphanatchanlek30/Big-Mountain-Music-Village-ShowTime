"use client";

import { useMemo, useState } from "react";
import { EVENT, STAGES, type StageId } from "@/data/lineup";
import { ARTIST_LIST } from "@/lib/artists";
import { Avatar, stageVars } from "./bits";
import { IconSearch } from "./icons";
import { useUI } from "./UIProvider";

export default function ArtistDirectory() {
  const { openSheet } = useUI();
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<StageId | "all">("all");

  const list = useMemo(() => {
    const n = q.toLowerCase().trim();
    return ARTIST_LIST.filter(
      (a) => (stage === "all" || a.stages.includes(stage)) && (!n || a.name.toLowerCase().includes(n)),
    );
  }, [q, stage]);

  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex items-center sm:w-80">
          <IconSearch className="pointer-events-none absolute left-3.5 text-mute" width={18} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ค้นหาชื่อศิลปิน…"
            aria-label="ค้นหาชื่อศิลปิน"
            className="w-full rounded-full border border-white/10 bg-white/[0.06] py-3 pl-10 pr-4 outline-none transition focus:border-lime/60"
          />
        </label>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0">
          {(["all", ...STAGES.map((s) => s.id)] as const).map((id) => {
            const s = STAGES.find((x) => x.id === id);
            const active = stage === id;
            return (
              <button
                key={id}
                onClick={() => setStage(id)}
                style={s ? stageVars(s) : undefined}
                className={`shrink-0 rounded-full border px-4 py-2 font-display text-sm font-bold transition ${
                  active
                    ? s
                      ? "border-transparent bg-(--stage) text-white"
                      : "border-transparent bg-lime text-night"
                    : "border-white/12 text-mute hover:text-ink"
                }`}
              >
                {s ? s.name : "ทั้งหมด"}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-sm text-mute">{list.length} ศิลปิน</p>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((a, i) => {
          const first = a.appearances[0];
          return (
            <li key={a.slug} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 20) * 20}ms` }}>
              <button
                onClick={() => openSheet({ kind: "artist", slug: a.slug })}
                className="group flex h-full w-full flex-col rounded-2xl border border-white/8 bg-night-2 p-3 text-left transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-card"
              >
                <Avatar artist={a} size={56} />
                <span className="mt-3 line-clamp-2 font-display text-[15px] font-bold uppercase leading-tight group-hover:text-lime">
                  {a.name}
                </span>
                <span className="mt-1 text-xs text-mute">
                  {a.stages.map((s) => STAGES.find((x) => x.id === s)!.name).join(", ")} ·{" "}
                  <span className={first.day === "sat" ? "text-sat" : "text-sun"}>
                    {EVENT.dayLabel[first.day].th.split(" ")[0]} {first.start}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

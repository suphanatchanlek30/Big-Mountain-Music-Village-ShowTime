"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EVENT, PERFORMANCES, STAGES, type DayId, type StageId } from "@/data/lineup";
import { searchMatch } from "@/lib/artists";
import { sortPerformances } from "@/lib/plan";
import { festivalDay, useNow } from "@/lib/time";
import { stageVars } from "./bits";
import { IconClose, IconDownload, IconGrid, IconList, IconSearch } from "./icons";
import StageBoard from "./StageBoard";
import TimelineGrid from "./TimelineGrid";
import SaveButton from "@/components/SaveButton";

type StageFilter = "all" | StageId;
type View = "list" | "timeline";

const DAYS: DayId[] = ["sat", "sun"];

export default function Showtime() {
  const now = useNow();
  const [day, setDay] = useState<DayId>("sat");
  const [stage, setStage] = useState<StageFilter>("all");
  const [view, setView] = useState<View>("list");
  const [q, setQ] = useState("");
  const ready = useRef(false);
  const autoDay = useRef(false);

  useEffect(() => {
    if (!autoDay.current || now == null) return;
    autoDay.current = false;
    const fd = festivalDay(now);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- default day follows the live clock once
    if (fd) setDay(fd);
  }, [now]);

  // read URL once on mount; default to today's festival day
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const d = sp.get("day");
    const s = sp.get("stage");
    const v = sp.get("view");
    /* eslint-disable react-hooks/set-state-in-effect -- syncing from the URL is a one-time external read */
    if (d === "sat" || d === "sun") setDay(d);
    else autoDay.current = true;
    if (s && STAGES.some((x) => x.id === s)) setStage(s as StageId);
    if (v === "timeline") setView("timeline");
    /* eslint-enable react-hooks/set-state-in-effect */
    ready.current = true;
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const sp = new URLSearchParams(window.location.search);
    sp.set("day", day);
    if (stage === "all") sp.delete("stage");
    else sp.set("stage", stage);
    if (view === "list") sp.delete("view");
    else sp.set("view", view);
    window.history.replaceState(window.history.state, "", `${window.location.pathname}?${sp}${window.location.hash}`);
  }, [day, stage, view]);

  const daySlots = useMemo(
    () => sortPerformances(PERFORMANCES.filter((p) => p.day === day && searchMatch(p, q))),
    [day, q],
  );

  const boards = STAGES.filter((s) => stage === "all" || s.id === stage)
    .map((s) => ({ stage: s, slots: daySlots.filter((p) => p.stage === s.id) }))
    .filter((b) => b.slots.length > 0);

  const animKey = `${day}-${stage}-${q}`;
  const single = stage !== "all" ? STAGES.find((s) => s.id === stage)! : null;

  return (
    <section id="showtime" className="relative pt-16 sm:pt-20" aria-labelledby="showtime-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">Line-up & Timetable</p>
            <h2 id="showtime-title" className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
              Showtime
            </h2>
            <p className="mt-2 text-mute">
              หมู่ 1–5 + Silence Disco · กดชื่อศิลปินเพื่อดูรายละเอียด · กด ★ เพื่อจัดตารางของคุณ
            </p>
          </div>
          {single && (
            <SaveButton src={single.poster} filename={`bmv-${single.id}-showtime.jpg`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold transition hover:border-white/40">
              <IconDownload width={18} /> ดาวน์โหลดโปสเตอร์ {single.name}
            </SaveButton>
          )}
        </div>
      </div>

      {/* sticky controls */}
      <div className="sticky top-16 z-40 mt-6 border-y border-white/6 bg-night/85 backdrop-blur-xl lg:top-[72px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:flex-wrap lg:items-center lg:px-8">
          <div className="flex items-center gap-2">
            {/* day toggle */}
            <div role="tablist" aria-label="เลือกวัน" className="relative grid flex-1 grid-cols-2 rounded-full bg-white/[0.06] p-1 lg:w-[300px] lg:flex-none">
              <span
                aria-hidden
                className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500 ease-[var(--ease-spring)] ${
                  day === "sat" ? "translate-x-0 bg-sat" : "translate-x-full bg-sun"
                }`}
              />
              {DAYS.map((d) => (
                <button
                  key={d}
                  role="tab"
                  aria-selected={day === d}
                  onClick={() => setDay(d)}
                  className={`relative z-[1] rounded-full px-3 py-2 font-display text-sm font-bold transition-colors sm:text-[15px] ${
                    day === d ? "text-night" : "text-mute hover:text-ink"
                  }`}
                >
                  {d === "sat" ? "เสาร์ 12" : "อาทิตย์ 13"}
                  <span className="hidden sm:inline"> ธ.ค.</span>
                </button>
              ))}
            </div>
            {/* view switch */}
            <div className="flex rounded-full bg-white/[0.06] p-1" role="group" aria-label="รูปแบบการแสดงผล">
              {(
                [
                  ["list", "รายการ", IconList],
                  ["timeline", "ไทม์ไลน์", IconGrid],
                ] as const
              ).map(([v, label, Icon]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  aria-label={label}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    view === v ? "bg-ink text-night" : "text-mute hover:text-ink"
                  }`}
                >
                  <Icon width={18} />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* stage chips */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 no-scrollbar lg:order-last lg:mx-0 lg:basis-full lg:px-0" role="tablist" aria-label="เลือกเวที">
            {(["all", ...STAGES.map((s) => s.id)] as StageFilter[]).map((id) => {
              const s = STAGES.find((x) => x.id === id);
              const active = stage === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStage(id)}
                  style={s ? stageVars(s) : undefined}
                  className={`shrink-0 rounded-full border px-4 py-2 font-display text-sm font-bold transition-all duration-300 ${
                    active
                      ? s
                        ? "border-transparent bg-(--stage) text-white shadow-[0_6px_20px_-6px_var(--stage)]"
                        : "border-transparent bg-lime text-night"
                      : "border-white/12 text-mute hover:border-white/30 hover:text-ink"
                  }`}
                >
                  {s ? s.name : "ทุกเวที"}
                </button>
              );
            })}
          </div>

          {/* search */}
          <label className="relative flex items-center lg:ml-auto lg:w-80">
            <IconSearch className="pointer-events-none absolute left-3.5 text-mute" width={18} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ค้นหาศิลปิน…"
              aria-label="ค้นหาศิลปิน"
              className="w-full rounded-full border border-white/10 bg-white/[0.06] py-2.5 pl-10 pr-10 text-[15px] outline-none transition placeholder:text-mute/70 focus:border-lime/60 focus:bg-white/[0.09]"
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="ล้างคำค้นหา" className="absolute right-2 grid size-7 place-items-center rounded-full text-mute hover:bg-white/10 hover:text-ink">
                <IconClose width={16} />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {view === "list" ? (
          boards.length === 0 ? (
            <Empty q={q} />
          ) : (
            <div
              className={
                single
                  ? "mx-auto max-w-2xl pt-4"
                  : "grid gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3"
              }
            >
              {boards.map((b) => (
                <StageBoard key={b.stage.id} stage={b.stage} day={day} slots={b.slots} now={now} large={!!single} animKey={animKey} />
              ))}
            </div>
          )
        ) : (
          <>
            <p className="mb-3 text-sm text-mute">
              {EVENT.dayLabel[day].th} · เลื่อนซ้าย–ขวาเพื่อดูทุกเวที · กด ★ ที่มุมบล็อกเพื่อเพิ่มลงตารางของฉัน
            </p>
            <TimelineGrid day={day} slots={daySlots} now={now} />
          </>
        )}
      </div>
    </section>
  );
}

function Empty({ q }: { q: string }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <p className="font-display text-2xl font-bold">ไม่พบ “{q}”</p>
      <p className="mt-2 text-mute">ลองเปลี่ยนวัน หรือเลือก “ทุกเวที” ดูนะ</p>
    </div>
  );
}

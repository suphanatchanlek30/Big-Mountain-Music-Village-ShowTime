"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { EVENT, toMinutes, type DayId, type Performance } from "@/data/lineup";
import { PERF_MAP, slugify, STAGE_MAP } from "@/lib/artists";
import { findClashes, parseShared, setPlan, sortPerformances, usePlan } from "@/lib/plan";
import { saveImage } from "@/lib/save";
import { slotStatus, useNow } from "@/lib/time";
import { showTitle, StageChip, StarButton } from "./bits";
import ExportCard, { type ExportFormat } from "./ExportCard";
import { IconAlert, IconDownload, IconLink, IconWalk } from "./icons";
import { useUI } from "./UIProvider";

export default function MyPlan() {
  const own = usePlan();
  const now = useNow();
  const { toast, openSheet, showSave } = useUI();
  const [shared, setShared] = useState<string[] | null>(null);
  const [day, setDay] = useState<DayId>("sat");
  const [format, setFormat] = useState<ExportFormat>("story");
  const [busy, setBusy] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = parseShared(new URLSearchParams(window.location.search).get("p"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the share link
    if (p.length) setShared(p);
  }, []);

  const ids = shared ?? own;
  const items = useMemo(() => sortPerformances(ids.map((id) => PERF_MAP.get(id)!).filter(Boolean)), [ids]);
  const clashes = useMemo(() => findClashes(items), [items]);
  const byDay = (d: DayId) => items.filter((p) => p.day === d);
  const dayItems = byDay(day);

  useEffect(() => {
    // jump to the day that has picks
    if (items.length && !byDay(day).length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- keep tab on a non-empty day
      setDay(day === "sat" ? "sun" : "sat");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const shareUrl = () => `${window.location.origin}/my?p=${items.map((p) => p.id).join(",")}`;

  async function download() {
    if (!exportRef.current || !dayItems.length) return;
    setBusy(true);
    const filename = `bmv-my-showtime-${day}-${format}.png`;
    try {
      const { toPng } = await import("html-to-image");
      await document.fonts.ready;
      await Promise.all(
        [...exportRef.current.querySelectorAll("img")].map((img) =>
          img.complete ? img.decode().catch(() => {}) : new Promise((r) => img.addEventListener("load", r, { once: true })),
        ),
      );
      const opts = { pixelRatio: 2, cacheBust: true, backgroundColor: "#0a0d1b" };
      // Safari often omits embedded images/fonts on the first pass; render once to warm up.
      await toPng(exportRef.current, opts);
      const dataUrl = await toPng(exportRef.current, opts);
      const blob = await (await fetch(dataUrl)).blob();
      const r = await saveImage(blob, filename);
      if (r === "downloaded") toast("ดาวน์โหลดรูปแล้ว");
      if (r === "shared") toast("บันทึกรูปแล้ว");
      if (r === "preview") showSave({ src: dataUrl, filename });
    } catch {
      toast("สร้างรูปไม่สำเร็จ ลองอีกครั้ง");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">My Showtime</p>
          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            {shared ? "ตารางที่ถูกแชร์มา" : "ตารางของฉัน"}
          </h1>
          <p className="mt-2 text-mute">
            {items.length
              ? `${items.length} โชว์ · ${clashes.size ? `มี ${clashes.size} โชว์ที่เวลาชนกัน` : "ไม่มีเวลาชน"}`
              : "ยังว่างอยู่"}
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {shared ? (
              <>
                <button
                  onClick={() => {
                    setPlan(shared);
                    setShared(null);
                    window.history.replaceState(null, "", "/my");
                    toast("บันทึกเป็นตารางของฉันแล้ว");
                  }}
                  className="rounded-full bg-lime px-5 py-3 font-display font-bold text-night"
                >
                  บันทึกเป็นของฉัน
                </button>
                <button
                  onClick={() => {
                    setShared(null);
                    window.history.replaceState(null, "", "/my");
                  }}
                  className="rounded-full border border-white/15 px-5 py-3 font-semibold"
                >
                  กลับไปตารางของฉัน
                </button>
              </>
            ) : (
              <button
                onClick={async () => {
                  const url = shareUrl();
                  if (navigator.share) {
                    try {
                      await navigator.share({ title: "ตาราง BMV ของฉัน", url });
                    } catch {}
                  } else {
                    await navigator.clipboard.writeText(url);
                    toast("คัดลอกลิงก์ตารางแล้ว ส่งให้เพื่อนได้เลย");
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold transition hover:border-white/40"
              >
                <IconLink width={18} /> แชร์ตาราง
              </button>
            )}
          </div>
        )}
      </header>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center rounded-3xl border border-dashed border-white/15 px-6 py-14 text-center">
          <Image src="/mascots/moo-1.png" alt="" width={423} height={329} className="h-36 w-auto animate-float" />
          <p className="mt-6 font-display text-2xl font-bold">ยังไม่ได้เลือกศิลปินเลย</p>
          <p className="mt-2 max-w-sm text-mute">กด ★ ข้างชื่อศิลปินในตาราง Showtime แล้วตารางของคุณจะมาโผล่ที่นี่ พร้อมเช็กเวลาชนให้</p>
          <Link href="/#showtime" className="mt-6 rounded-full bg-lime px-6 py-3 font-display font-bold text-night">
            ไปเลือกศิลปิน
          </Link>
        </div>
      ) : (
        <>
          <div role="tablist" className="mt-8 inline-grid grid-cols-2 rounded-full bg-white/[0.06] p-1">
            {(["sat", "sun"] as DayId[]).map((d) => (
              <button
                key={d}
                role="tab"
                aria-selected={day === d}
                onClick={() => setDay(d)}
                className={`rounded-full px-5 py-2 font-display text-sm font-bold transition ${
                  day === d ? (d === "sat" ? "bg-sat text-night" : "bg-sun text-night") : "text-mute"
                }`}
              >
                {EVENT.dayLabel[d].th} <span className="opacity-70">({byDay(d).length})</span>
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
            <ol className="relative">
              {dayItems.length === 0 && <p className="py-10 text-mute">ยังไม่มีโชว์ที่เลือกในวันนี้</p>}
              {dayItems.map((p, i) => (
                <Item
                  key={p.id}
                  p={p}
                  prev={dayItems[i - 1]}
                  clashes={clashes.get(p.id) ?? []}
                  status={slotStatus(p, now)}
                  readOnly={!!shared}
                  index={i}
                  onOpen={() =>
                    openSheet(p.artists.length === 1 && p.type !== "activity" ? { kind: "artist", slug: slugify(p.artists[0]) } : { kind: "slot", id: p.id })
                  }
                />
              ))}
            </ol>

            <aside className="h-fit rounded-3xl border border-white/8 bg-night-2 p-5 lg:sticky lg:top-24">
              <h2 className="font-display text-lg font-bold">ดาวน์โหลดเป็นรูป</h2>
              <p className="mt-1 text-sm text-mute">รูป PNG ความละเอียดสูงของ{EVENT.dayLabel[day].th} สำหรับลงสตอรี่หรือเก็บไว้ดูออฟไลน์</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {(
                  [
                    ["story", "Story 9:16"],
                    ["feed", "Feed 4:5"],
                  ] as const
                ).map(([f, l]) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    aria-pressed={format === f}
                    className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
                      format === f ? "border-lime bg-lime/10 text-lime" : "border-white/10 text-mute hover:text-ink"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <button
                onClick={download}
                disabled={busy || !dayItems.length}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime px-4 py-3.5 font-display font-bold text-night transition hover:brightness-110 disabled:opacity-50"
              >
                <IconDownload width={18} /> {busy ? "กำลังสร้างรูป…" : "ดาวน์โหลดรูป"}
              </button>
            </aside>
          </div>

          {/* off-screen render target for the PNG export */}
          <div aria-hidden className="pointer-events-none fixed left-[-20000px] top-0">
            <ExportCard ref={exportRef} day={day} items={dayItems} format={format} />
          </div>
        </>
      )}
    </div>
  );
}

function Item({
  p,
  prev,
  clashes,
  status,
  readOnly,
  index,
  onOpen,
}: {
  p: Performance;
  prev?: Performance;
  clashes: { with: Performance; minutes: number }[];
  status: "upcoming" | "live" | "past";
  readOnly: boolean;
  index: number;
  onOpen: () => void;
}) {
  const s = STAGE_MAP[p.stage];
  const gap = prev ? toMinutes(p.start) - toMinutes(prev.end) : null;
  const move = prev && prev.stage !== p.stage;
  return (
    <li className="animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
      {prev && (gap! > 0 || move) && (
        <div className="flex items-center gap-2 py-2 pl-[22px] text-xs text-mute">
          <span className="h-6 w-px bg-white/15" />
          {move && <IconWalk width={14} />}
          {move ? `ย้ายไป${s.name}` : ""}
          {gap! > 0 && `${move ? " · " : ""}ว่าง ${gap} นาที`}
        </div>
      )}
      <div
        className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border bg-night-2 p-4 pl-5 ${
          clashes.length ? "border-sun/50" : "border-white/8"
        } ${status === "past" ? "opacity-50" : ""} ${status === "live" ? "ring-2 ring-lime" : ""}`}
      >
        <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: s.color }} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <StageChip stageId={p.stage} />
            <span className={`font-display font-bold tabular-nums ${p.day === "sat" ? "text-sat" : "text-sun"}`}>
              {p.start} – {p.end}
            </span>
            {status === "live" && <span className="rounded-full bg-fire px-2 py-0.5 text-[11px] font-bold">LIVE</span>}
          </div>
          <button onClick={onOpen} className="mt-1 text-left font-display text-lg font-bold uppercase leading-tight hover:text-lime">
            {showTitle(p.title)}
          </button>
          {clashes.map((c) => (
            <p key={c.with.id} className="mt-2 flex items-center gap-1.5 text-sm text-sun">
              <IconAlert width={16} /> ชนกับ {c.with.title.split(" (")[0]} ({STAGE_MAP[c.with.stage].name}) {c.minutes} นาที
            </p>
          ))}
        </div>
        {!readOnly && <StarButton perf={p} />}
      </div>
    </li>
  );
}

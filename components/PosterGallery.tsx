"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { STAGES } from "@/data/lineup";
import { IconChevron, IconClose, IconDownload } from "./icons";
import Reveal from "./Reveal";
import ZoomableImage from "./ZoomableImage";
import SaveButton from "@/components/SaveButton";

const POSTERS = [
  ...STAGES.map((s) => ({ src: s.poster, title: `Showtime ${s.name}`, file: `bmv-${s.id}-showtime.jpg`, w: 1280, h: 1280, color: s.color })),
  { src: "/posters/showtime.jpg", title: "Showtime รวมทุกเวที", file: "bmv-showtime.jpg", w: 1280, h: 1280, color: "#b6f21c" },
  { src: "/posters/map.jpg", title: "แผนผังงาน", file: "bmv-map.jpg", w: 1638, h: 2048, color: "#ffe21a" },
  { src: "/posters/merch.jpg", title: "Official Merchandise", file: "bmv-merch.jpg", w: 2048, h: 2048, color: "#e62e9b" },
];

export default function PosterGallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (idx != null && !d.open) d.showModal();
    if (idx == null && d.open) d.close();
  }, [idx]);

  useEffect(() => {
    if (idx == null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIdx((i) => (i! + 1) % POSTERS.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i! - 1 + POSTERS.length) % POSTERS.length);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [idx]);

  const cur = idx != null ? POSTERS[idx] : null;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8" aria-labelledby="posters-title">
      <Reveal>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-sun">Download</p>
        <h2 id="posters-title" className="mt-2 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
          โปสเตอร์ต้นฉบับ
        </h2>
        <p className="mt-2 text-mute">กดเพื่อดูภาพเต็ม ซูมได้ และดาวน์โหลดไฟล์ความละเอียดเต็ม</p>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        {POSTERS.map((p, i) => (
          <Reveal key={p.src} delay={(i % 3) * 70}>
            <button
              type="button"
              onClick={() => setIdx(i)}
              className="group relative isolate block aspect-square w-full transform-gpu overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-2 hover:[--tw-ring-color:var(--c)]"
              style={{ "--c": p.color } as React.CSSProperties}
            >
              <Image
                src={p.src}
                alt={p.title}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-10 text-left">
                <span className="font-display text-sm font-bold leading-tight sm:text-base">{p.title}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-white group-hover:text-night">
                  <IconDownload width={16} />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog ref={ref} className="sheet" onClose={() => setIdx(null)} aria-label={cur?.title}>
        {cur && (
          <div className="sheet-panel flex h-full flex-col">
            <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
              <button onClick={() => setIdx(null)} aria-label="ปิด" autoFocus className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <IconClose />
              </button>
              <p className="min-w-0 flex-1 truncate font-display text-lg font-bold">{cur.title}</p>
              <SaveButton src={cur.src} filename={cur.file} className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 font-display text-sm font-bold text-night hover:brightness-110">
                <IconDownload width={18} /> ดาวน์โหลด
              </SaveButton>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16">
              <button
                onClick={() => setIdx((i) => (i! - 1 + POSTERS.length) % POSTERS.length)}
                aria-label="ภาพก่อนหน้า"
                className="absolute left-2 top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid"
              >
                <IconChevron className="rotate-180" />
              </button>
              <div className="w-full max-w-[min(900px,calc((100dvh-110px)*var(--ar)))]" style={{ "--ar": cur.w / cur.h } as React.CSSProperties}>
                <ZoomableImage key={cur.src} src={cur.src} alt={cur.title} width={cur.w} height={cur.h} className="rounded-2xl" />
              </div>
              <button
                onClick={() => setIdx((i) => (i! + 1) % POSTERS.length)}
                aria-label="ภาพถัดไป"
                className="absolute right-2 top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid"
              >
                <IconChevron />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

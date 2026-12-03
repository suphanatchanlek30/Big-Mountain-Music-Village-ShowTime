"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { IconMinus, IconPlus } from "./icons";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function ZoomableImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  const [t, setT] = useState({ s: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const bound = (s: number, x: number, y: number) => {
    const el = box.current;
    if (!el) return { s, x, y };
    const mx = ((s - 1) * el.clientWidth) / 2;
    const my = ((s - 1) * el.clientHeight) / 2;
    return { s, x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
  };
  const zoom = (factor: number) => setT((p) => bound(clamp(p.s * factor, 1, 5), p.x, p.y));

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        ref={box}
        className="touch-none select-none"
        style={{ cursor: t.s > 1 ? "grab" : "zoom-in" }}
        onWheel={(e) => {
          if (!e.ctrlKey && t.s === 1 && e.deltaY > 0) return;
          zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15);
        }}
        onDoubleClick={() => setT((p) => (p.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.5, x: 0, y: 0 }))}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: t.s };
          }
        }}
        onPointerMove={(e) => {
          const prev = pointers.current.get(e.pointerId);
          if (!prev) return;
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pointers.current.size === 2 && pinch.current) {
            const [a, b] = [...pointers.current.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            const s = clamp((pinch.current.s * d) / pinch.current.d, 1, 5);
            setT((p) => bound(s, p.x, p.y));
          } else if (t.s > 1) {
            setT((p) => bound(p.s, p.x + e.clientX - prev.x, p.y + e.clientY - prev.y));
          }
        }}
        onPointerUp={(e) => {
          pointers.current.delete(e.pointerId);
          if (pointers.current.size < 2) pinch.current = null;
        }}
        onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(min-width: 1024px) 900px, 100vw"
          draggable={false}
          className="h-auto w-full transition-transform duration-150 ease-out will-change-transform"
          style={{ transform: `translate(${t.x}px, ${t.y}px) scale(${t.s})` }}
        />
      </div>
      <div className="absolute bottom-3 right-3 flex overflow-hidden rounded-full bg-black/60 text-white backdrop-blur">
        <button type="button" onClick={() => zoom(1 / 1.4)} aria-label="ซูมออก" className="grid size-10 place-items-center hover:bg-white/10">
          <IconMinus />
        </button>
        <button type="button" onClick={() => setT({ s: 1, x: 0, y: 0 })} className="px-2 font-display text-xs font-bold tabular-nums hover:bg-white/10" aria-label="รีเซ็ตการซูม">
          {Math.round(t.s * 100)}%
        </button>
        <button type="button" onClick={() => zoom(1.4)} aria-label="ซูมเข้า" className="grid size-10 place-items-center hover:bg-white/10">
          <IconPlus />
        </button>
      </div>
    </div>
  );
}

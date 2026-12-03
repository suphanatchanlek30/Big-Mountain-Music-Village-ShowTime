"use client";

import { useSyncExternalStore } from "react";
import { toDate, type DayId, type Performance } from "@/data/lineup";

// ---- "now" store: one interval for the whole app, null on the server ----
// Supports ?now=2026-12-12T20:15 (Bangkok local time) for previewing live state.

let offset = 0;
let initialised = false;
let current: number | null = null;
const listeners = new Set<() => void>();

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  const o = new URLSearchParams(window.location.search).get("now");
  if (o) {
    const t = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(o) ? o : `${o}+07:00`);
    if (!Number.isNaN(t)) offset = t - Date.now();
  }
  current = Date.now() + offset;
}

function subscribe(cb: () => void) {
  init();
  listeners.add(cb);
  const id = window.setInterval(() => {
    current = Date.now() + offset;
    listeners.forEach((l) => l());
  }, 30_000);
  return () => {
    listeners.delete(cb);
    window.clearInterval(id);
  };
}

export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      init();
      return current;
    },
    () => null,
  );
}

export type SlotStatus = "upcoming" | "live" | "past";

export function slotStatus(p: Performance, now: number | null): SlotStatus {
  if (now == null) return "upcoming";
  const s = toDate(p.day, p.start).getTime();
  const e = toDate(p.day, p.end).getTime();
  if (now >= e) return "past";
  if (now >= s) return "live";
  return "upcoming";
}

/** Festival day that "now" belongs to (06:00 → 06:00 next morning), else null. */
export function festivalDay(now: number | null): DayId | null {
  if (now == null) return null;
  const sat = Date.parse("2026-12-12T06:00:00+07:00");
  const sun = Date.parse("2026-12-13T06:00:00+07:00");
  const end = Date.parse("2026-12-14T06:00:00+07:00");
  if (now >= sat && now < sun) return "sat";
  if (now >= sun && now < end) return "sun";
  return null;
}

export const FESTIVAL_START = Date.parse("2026-12-12T13:30:00+07:00");

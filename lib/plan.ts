"use client";

import { useSyncExternalStore } from "react";
import { PERFORMANCES, toMinutes, type Performance } from "@/data/lineup";

const KEY = "bmv-plan-v1";
const VALID = new Set(PERFORMANCES.map((p) => p.id));
const EMPTY: string[] = [];

let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(raw) ? raw.filter((x) => VALID.has(x)) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(ids: string[]) {
  cache = ids;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePlan(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function togglePlan(id: string): boolean {
  const ids = read();
  const has = ids.includes(id);
  write(has ? ids.filter((x) => x !== id) : [...ids, id]);
  return !has;
}

export function setPlan(ids: string[]) {
  write(ids.filter((x) => VALID.has(x)));
}

export function parseShared(param: string | null): string[] {
  if (!param) return [];
  return param.split(",").filter((x) => VALID.has(x));
}

export function sortPerformances(list: Performance[]): Performance[] {
  return [...list].sort((a, b) => toMinutes(a.start) - toMinutes(b.start) || a.stage.localeCompare(b.stage));
}

export interface Clash {
  with: Performance;
  minutes: number;
}

export function findClashes(list: Performance[]): Map<string, Clash[]> {
  const out = new Map<string, Clash[]>();
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      if (a.day !== b.day) continue;
      const overlap =
        Math.min(toMinutes(a.end), toMinutes(b.end)) - Math.max(toMinutes(a.start), toMinutes(b.start));
      if (overlap > 0) {
        out.set(a.id, [...(out.get(a.id) ?? []), { with: b, minutes: overlap }]);
        out.set(b.id, [...(out.get(b.id) ?? []), { with: a, minutes: overlap }]);
      }
    }
  }
  return out;
}

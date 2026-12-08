import { toMinutes, type Performance } from "@/data/lineup";

/** Stable, server-safe ordering for public schedule pages. */
export function sortSchedule(list: Performance[]): Performance[] {
  return [...list].sort((a, b) => toMinutes(a.start) - toMinutes(b.start) || a.stage.localeCompare(b.stage));
}

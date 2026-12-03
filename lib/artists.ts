import { PERFORMANCES, STAGES, type Performance, type Stage, type StageId } from "@/data/lineup";
import { ARTIST_EXTRAS } from "@/data/artists";

export interface Artist {
  slug: string;
  name: string;
  appearances: Performance[];
  stages: StageId[];
  image?: string;
  imageCredit?: string;
  bio?: string;
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFC")
    .trim()
    .replace(/[\s_/]+/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildIndex(): Map<string, Artist> {
  const map = new Map<string, Artist>();
  for (const p of PERFORMANCES) {
    for (const name of p.artists) {
      // activity slots (Karaoke, ครูตั้มสอนเต้น) are not artists, but a featured artist inside one is
      if (p.type === "activity" && name === p.title) continue;
      const slug = slugify(name);
      let a = map.get(slug);
      if (!a) {
        a = { slug, name, appearances: [], stages: [], ...ARTIST_EXTRAS[slug] };
        map.set(slug, a);
      }
      a.appearances.push(p);
      if (!a.stages.includes(p.stage)) a.stages.push(p.stage);
    }
  }
  return map;
}

export const ARTISTS = buildIndex();
export const ARTIST_LIST = [...ARTISTS.values()].sort((a, b) =>
  a.name.localeCompare(b.name, "th", { sensitivity: "base" }),
);

export function getArtist(slug: string): Artist | undefined {
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {}
  return ARTISTS.get(s.normalize("NFC"));
}

/** Artist entries that belong to a performance (for linking names inside a slot). */
export function artistsOf(p: Performance): Artist[] {
  return p.artists.map((n) => ARTISTS.get(slugify(n))).filter((a): a is Artist => !!a);
}

export const STAGE_MAP = Object.fromEntries(STAGES.map((s) => [s.id, s])) as Record<StageId, Stage>;
export const PERF_MAP = new Map(PERFORMANCES.map((p) => [p.id, p]));

/** Initials for the fallback avatar. Skips Thai leading vowels. */
export function initials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, "").trim();
  if (/^[฀-๿]/.test(clean)) {
    const seg = new Intl.Segmenter("th", { granularity: "grapheme" });
    for (const { segment } of seg.segment(clean)) {
      if (!/[เแโใไ\s]/.test(segment)) return segment;
    }
    return clean[0];
  }
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function searchMatch(p: Performance, q: string): boolean {
  if (!q) return true;
  const needle = q.toLowerCase().trim();
  return p.title.toLowerCase().includes(needle) || p.artists.some((a) => a.toLowerCase().includes(needle));
}

export const spotifySearch = (name: string) => `https://open.spotify.com/search/${encodeURIComponent(name)}`;
export const youtubeSearch = (name: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(name)}`;

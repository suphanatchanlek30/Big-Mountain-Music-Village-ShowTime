"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { EVENT } from "@/data/lineup";
import { artistsOf, ARTISTS, PERF_MAP, spotifySearch, STAGE_MAP, youtubeSearch } from "@/lib/artists";
import { slotStatus, useNow } from "@/lib/time";
import { Avatar, StageChip, StarButton, stageVars, Time } from "./bits";
import { IconArrowRight, IconClose, IconDownload, IconSpotify, IconYoutube } from "./icons";
import type { SheetTarget } from "./UIProvider";

export default function ArtistSheet({ target, onClose }: { target: SheetTarget | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const now = useNow();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (target && !d.open) d.showModal();
    if (!target && d.open) d.close();
  }, [target]);

  const artist = target?.kind === "artist" ? ARTISTS.get(target.slug) : undefined;
  const slot = target?.kind === "slot" ? PERF_MAP.get(target.id) : undefined;
  const appearances = artist ? artist.appearances : slot ? [slot] : [];
  const stage = STAGE_MAP[appearances[0]?.stage ?? "moo1"];
  const title = artist?.name ?? slot?.title ?? "";
  const linked = slot ? artistsOf(slot) : [];

  return (
    <dialog
      ref={ref}
      className="sheet"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
    >
      <div
        className="pointer-events-none flex h-full items-end justify-center md:items-center md:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {target && (
          <div
            style={stageVars(stage)}
            className="sheet-panel pointer-events-auto relative max-h-[88dvh] w-full overflow-y-auto rounded-t-[28px] border border-white/10 bg-night-2 shadow-2xl md:max-w-lg md:rounded-[28px]"
          >
            {/* header art */}
            <div className="wood grain relative h-36 overflow-hidden">
              {stage.mascot && (
                <Image
                  src={stage.mascot}
                  alt=""
                  width={280}
                  height={170}
                  className="absolute -bottom-3 right-3 z-[2] h-32 w-auto animate-peek drop-shadow-2xl"
                />
              )}
              <div className="absolute inset-x-0 top-2 z-[3] flex justify-center md:hidden">
                <span className="h-1.5 w-12 rounded-full bg-white/40" />
              </div>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="ปิด"
                className="absolute left-3 top-4 z-[3] grid size-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
              >
                <IconClose />
              </button>
            </div>

            <div className="relative -mt-10 px-5 pb-6 sm:px-7">
              {artist ? (
                <Avatar artist={artist} size={84} />
              ) : (
                <span className="inline-block rounded-full bg-sun px-3 py-1 font-display text-xs font-bold text-night">
                  {slot?.type === "activity" ? "กิจกรรม" : "โชว์รวม"}
                </span>
              )}
              <h2 className="mt-4 font-display text-2xl font-bold uppercase leading-tight tracking-wide sm:text-3xl">
                {title}
              </h2>
              <p className="mt-1 text-sm text-mute">
                {artist
                  ? `${appearances.length} รอบการแสดง · ${artist.stages.map((s) => STAGE_MAP[s].name).join(", ")}`
                  : `${STAGE_MAP[slot!.stage].name} · ${EVENT.dayLabel[slot!.day].th}`}
              </p>

              <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-mute">รอบการแสดง</h3>
              <ul className="mt-2 space-y-2">
                {appearances.map((p) => {
                  const st = slotStatus(p, now);
                  return (
                    <li
                      key={p.id}
                      className={`flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 pl-4 ${
                        st === "past" ? "opacity-50" : ""
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <StageChip stageId={p.stage} />
                          <span className={`text-sm font-semibold ${p.day === "sat" ? "text-sat" : "text-sun"}`}>
                            {EVENT.dayLabel[p.day].th}
                          </span>
                          {st === "live" && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-fire px-2 py-0.5 text-[11px] font-bold text-white">
                              <span className="live-dot size-1.5 rounded-full bg-white" /> LIVE
                            </span>
                          )}
                        </div>
                        <Time p={p} className="mt-1 block text-lg" />
                        {artist && p.artists.length > 1 && (
                          <p className="mt-0.5 truncate text-xs text-mute">ในโชว์: {p.title}</p>
                        )}
                        {p.note && <p className="mt-1 text-xs text-sun/80">{p.note}</p>}
                      </div>
                      <StarButton perf={p} />
                    </li>
                  );
                })}
              </ul>

              {linked.length > 0 && (
                <>
                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-mute">ศิลปินในโชว์นี้</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {linked.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/artists/${a.slug}`}
                        onClick={onClose}
                        className="rounded-full border border-white/12 px-3 py-1.5 text-sm font-medium hover:border-lime hover:text-lime"
                      >
                        {a.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}

              {artist?.bio && <p className="mt-6 leading-relaxed text-ink/85">{artist.bio}</p>}

              {artist && (
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <a
                    href={spotifySearch(artist.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#1ed760] px-4 py-3 text-sm font-bold text-night hover:brightness-110"
                  >
                    <IconSpotify /> Spotify
                  </a>
                  <a
                    href={youtubeSearch(artist.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold hover:bg-white/15"
                  >
                    <IconYoutube /> YouTube
                  </a>
                </div>
              )}

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                {artist && (
                  <Link
                    href={`/artists/${artist.slug}`}
                    onClick={onClose}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/12 px-4 py-3 text-sm font-semibold hover:border-white/30"
                  >
                    หน้าศิลปิน <IconArrowRight width={16} />
                  </Link>
                )}
                <a
                  href={stage.poster}
                  download={`bmv-${stage.id}-showtime.jpg`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/12 px-4 py-3 text-sm font-semibold hover:border-white/30"
                >
                  <IconDownload width={16} /> โปสเตอร์ {stage.name}
                </a>
              </div>
              {artist?.imageCredit && <p className="mt-4 text-xs text-mute">ภาพ: {artist.imageCredit}</p>}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

"use client";

import Image from "next/image";
import { EVENT } from "@/data/lineup";
import { ARTISTS, spotifySearch, STAGE_MAP, youtubeSearch } from "@/lib/artists";
import { slotStatus, useNow } from "@/lib/time";
import { Avatar, StageChip, StarButton, stageVars, Time } from "./bits";
import { IconDownload, IconSpotify, IconYoutube } from "./icons";
import SaveButton from "@/components/SaveButton";

export default function ArtistDetail({ slug }: { slug: string }) {
  const a = ARTISTS.get(slug)!;
  const now = useNow();
  const stage = STAGE_MAP[a.stages[0]];
  return (
    <>
      <section style={stageVars(stage)} className="wood grain relative -mt-16 overflow-hidden pt-16 lg:-mt-[72px] lg:pt-[72px]">
        <div className="relative z-[2] mx-auto flex max-w-5xl items-end gap-5 px-4 pb-10 pt-14 sm:px-6 lg:px-8">
          <div className="animate-fade-up">
            <Avatar artist={a} size={112} />
          </div>
          <div className="min-w-0 animate-fade-up pb-1 [animation-delay:100ms]">
            <div className="flex flex-wrap gap-2">
              {a.stages.map((s) => (
                <StageChip key={s} stageId={s} size="md" />
              ))}
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight text-white [text-shadow:0_4px_0_rgb(0_0_0/0.35)] sm:text-6xl">
              {a.name}
            </h1>
          </div>
        </div>
        {stage.mascot && (
          <Image
            src={stage.mascot}
            alt=""
            width={560}
            height={330}
            className="absolute -bottom-2 right-4 z-[2] hidden h-40 w-auto animate-peek drop-shadow-2xl md:block"
          />
        )}
      </section>

      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-mute">รอบการแสดง</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {a.appearances.map((p) => {
            const st = slotStatus(p, now);
            return (
              <li key={p.id} className={`flex items-center gap-3 rounded-2xl border border-white/8 bg-night-2 p-4 ${st === "past" ? "opacity-50" : ""}`}>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <StageChip stageId={p.stage} />
                    <span className={`text-sm font-semibold ${p.day === "sat" ? "text-sat" : "text-sun"}`}>{EVENT.dayLabel[p.day].th}</span>
                  </div>
                  <Time p={p} className="mt-1.5 block text-2xl" />
                  {p.artists.length > 1 && <p className="mt-1 text-sm text-mute">ในโชว์: {p.title}</p>}
                </div>
                <StarButton perf={p} />
              </li>
            );
          })}
        </ul>

        {a.bio && <p className="mt-8 max-w-2xl leading-relaxed text-ink/85">{a.bio}</p>}

        <h2 className="mt-10 font-display text-sm font-semibold uppercase tracking-[0.25em] text-mute">ฟังเพลงก่อนไปงาน</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={spotifySearch(a.name)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] px-5 py-3 font-bold text-night hover:brightness-110">
            <IconSpotify /> ค้นหาใน Spotify
          </a>
          <a href={youtubeSearch(a.name)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 font-bold hover:bg-white/15">
            <IconYoutube /> ค้นหาใน YouTube
          </a>
          <SaveButton src={stage.poster} filename={`bmv-${stage.id}-showtime.jpg`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold hover:border-white/40">
            <IconDownload width={18} /> โปสเตอร์ {stage.name}
          </SaveButton>
        </div>
        {a.imageCredit && <p className="mt-6 text-xs text-mute">ภาพ: {a.imageCredit}</p>}
      </div>
    </>
  );
}

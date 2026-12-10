import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EVENT, PERFORMANCES, STAGES, type DayId, type StageId } from "@/data/lineup";
import { artistsOf, STAGE_MAP } from "@/lib/artists";
import { sortSchedule } from "@/lib/schedule";

const DAYS: DayId[] = ["sat", "sun"];

function getStage(value: string): StageId | null {
  return STAGES.some((stage) => stage.id === value) ? (value as StageId) : null;
}

function getDay(value: string): DayId | null {
  return DAYS.includes(value as DayId) ? (value as DayId) : null;
}

export function generateStaticParams() {
  return STAGES.flatMap((stage) => DAYS.map((day) => ({ stage: stage.id, day })));
}

export async function generateMetadata({ params }: PageProps<"/stages/[stage]/[day]">): Promise<Metadata> {
  const { stage: stageParam, day: dayParam } = await params;
  const stage = getStage(stageParam);
  const day = getDay(dayParam);
  if (!stage || !day) return {};
  const stageInfo = STAGE_MAP[stage];
  return {
    title: `ตาราง Big Mountain 2026 ${stageInfo.name} วัน${EVENT.dayLabel[day].th}`,
    description: `ตารางศิลปินและเวลาแสดงเวที${stageInfo.name} ในบิ๊กเมาน์เท่น 2569 (Big Mountain Village 2026) วัน${EVENT.dayLabel[day].th}`,
    alternates: { canonical: `/stages/${stage}/${day}` },
    openGraph: {
      title: `ตารางเวที${stageInfo.name} Big Mountain Village 2026`,
      description: `ดูศิลปินทั้งหมดที่ขึ้นเวที${stageInfo.name} วัน${EVENT.dayLabel[day].th}`,
      url: `/stages/${stage}/${day}`,
      images: [{ url: stageInfo.poster }],
      type: "website",
    },
  };
}

export default async function Page({ params }: PageProps<"/stages/[stage]/[day]">) {
  const { stage: stageParam, day: dayParam } = await params;
  const stage = getStage(stageParam);
  const day = getDay(dayParam);
  if (!stage || !day) notFound();

  const stageInfo = STAGE_MAP[stage];
  const slots = sortSchedule(PERFORMANCES.filter((p) => p.stage === stage && p.day === day));

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <nav className="text-sm text-mute" aria-label="breadcrumb">
        <Link href="/" className="hover:text-lime">หน้าหลัก</Link> <span aria-hidden>›</span> <Link href={`/showtime/${day}`} className="hover:text-lime">ตารางวัน{EVENT.dayLabel[day].th}</Link> <span aria-hidden>›</span> {stageInfo.name}
      </nav>
      <header className="mt-8 border-l-4 pl-5" style={{ borderColor: stageInfo.color }}>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-mute">{EVENT.dayLabel[day].en}</p>
        <h1 className="mt-2 font-display text-5xl font-bold sm:text-7xl" style={{ color: stageInfo.color }}>{stageInfo.name}</h1>
        <p className="mt-3 text-lg text-mute">ตารางเวลาแสดงศิลปินบนเวที{stageInfo.name} ในงาน Big Mountain Village 2026</p>
      </header>
      <ol className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-night-2 px-5 sm:px-8">
        {slots.map((p) => (
          <li key={p.id} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
            <div className="font-display text-xl font-bold tabular-nums" style={{ color: stageInfo.color }}>{p.start} – {p.end}</div>
            <div>
              <h2 className="font-display text-xl font-bold">{p.title}</h2>
              <p className="mt-1 text-mute">{artistsOf(p).map((artist) => artist.name).join(" · ")}</p>
              {p.note && <p className="mt-2 text-sm text-sun">หมายเหตุ: {p.note}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link href={`/showtime/${day}`} className="rounded-full border border-white/15 px-4 py-2 font-semibold hover:border-lime hover:text-lime">ดูทุกเวทีวันนี้</Link>
        <Link href="/artists" className="rounded-full border border-white/15 px-4 py-2 font-semibold hover:border-lime hover:text-lime">ค้นหาศิลปิน</Link>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EVENT, PERFORMANCES, STAGES, type DayId } from "@/data/lineup";
import { sortSchedule } from "@/lib/schedule";
import { artistsOf } from "@/lib/artists";

const DAYS: DayId[] = ["sat", "sun"];

function getDay(value: string): DayId | null {
  return DAYS.includes(value as DayId) ? (value as DayId) : null;
}

export function generateStaticParams() {
  return DAYS.map((day) => ({ day }));
}

export async function generateMetadata({ params }: PageProps<"/showtime/[day]">): Promise<Metadata> {
  const day = getDay((await params).day);
  if (!day) return {};
  const label = EVENT.dayLabel[day].th;
  return {
    title: `ตาราง Big Mountain 2026 วัน${label}`,
    description: `ตารางบิ๊กเมาน์เท่น 2569 (Big Mountain Village 2026) วัน${label} ครบทุกเวที ค้นหาศิลปินและวางแผนดูคอนเสิร์ตได้ในหน้าเดียว`,
    alternates: { canonical: `/showtime/${day}` },
    openGraph: {
      title: `ตารางคอนเสิร์ต Big Mountain Village — ${label}`,
      description: `เช็กเวลาแสดงศิลปินทุกเวทีในวัน${label}`,
      url: `/showtime/${day}`,
      images: [{ url: "/posters/showtime.jpg" }],
      type: "website",
    },
  };
}

export default async function Page({ params }: PageProps<"/showtime/[day]">) {
  const day = getDay((await params).day);
  if (!day) notFound();

  const dayPerformances = sortSchedule(PERFORMANCES.filter((p) => p.day === day));
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `ตารางคอนเสิร์ต Big Mountain Village ${EVENT.dayLabel[day].th}`,
    description: `ตารางเวลาแสดงทุกเวทีของ Big Mountain Village 2026 ${EVENT.dayLabel[day].th}`,
    url: `https://big-mountain-music-village-showtime.vercel.app/showtime/${day}`,
    isPartOf: { "@type": "WebSite", name: "BMV Showtime", url: "https://big-mountain-music-village-showtime.vercel.app" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <nav className="text-sm text-mute" aria-label="breadcrumb">
        <Link href="/" className="hover:text-lime">หน้าหลัก</Link> <span aria-hidden>›</span> ตารางโชว์ไทม์
      </nav>
      <div className="mt-8 max-w-3xl">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">BMV Showtime 2026</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-6xl">ตารางวัน{EVENT.dayLabel[day].th}</h1>
        <p className="mt-4 text-lg leading-relaxed text-mute">ตารางเวลาแสดงศิลปิน Big Mountain Village 2026 ครบทั้ง {STAGES.length} เวทีที่ฟาร์มโชคชัย 3 เลือกศิลปินที่อยากดูแล้วกลับไปจัดตารางส่วนตัวได้ที่หน้าแรก</p>
        <Link href={`/?day=${day}#showtime`} className="mt-6 inline-flex rounded-full bg-lime px-5 py-3 font-display font-bold text-night">เปิดตัวกรองแบบอินเทอร์แอคทีฟ</Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {STAGES.map((stage) => {
          const slots = dayPerformances.filter((p) => p.stage === stage.id);
          return (
            <section key={stage.id} className="rounded-2xl border border-white/10 bg-night-2 p-5" aria-labelledby={`${stage.id}-title`}>
              <div className="flex items-center justify-between gap-3">
                <h2 id={`${stage.id}-title`} className="font-display text-2xl font-bold" style={{ color: stage.color }}>{stage.name}</h2>
                <Link href={`/stages/${stage.id}/${day}`} className="text-xs font-semibold text-mute hover:text-lime">ดูเวทีนี้</Link>
              </div>
              <ol className="mt-4 divide-y divide-white/8">
                {slots.map((p) => (
                  <li key={p.id} className="py-3">
                    <div className="font-display font-semibold tabular-nums" style={{ color: stage.color }}>{p.start}–{p.end}</div>
                    <div className="mt-1 font-semibold">{p.title}</div>
                    <div className="mt-1 text-sm text-mute">{artistsOf(p).map((artist) => artist.name).join(" · ")}</div>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}

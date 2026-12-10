import Image from "next/image";
import Link from "next/link";
import Billboard from "@/components/Billboard";
import Marquee from "@/components/Marquee";
import NowPlaying from "@/components/NowPlaying";
import PosterGallery from "@/components/PosterGallery";
import Reveal from "@/components/Reveal";
import Showtime from "@/components/Showtime";
import { IconArrowRight } from "@/components/icons";
import { ARTIST_LIST } from "@/lib/artists";
import { EVENT, PERFORMANCES, STAGES, toDate } from "@/data/lineup";

const siteUrl = "https://big-mountain-music-village-showtime.vercel.app";

const FAQS = [
  {
    question: "ตารางบิ๊กเมาน์เท่น 2569 ดูได้ที่ไหน?",
    answer: "ดูได้ในหน้านี้ มีเวลาแสดงของศิลปินในงานบิ๊กเมาน์เท่น วิลเลจ (Big Mountain Village หรือ BMV 2026) ครบทุกเวที แยกตามวันเสาร์และวันอาทิตย์",
  },
  {
    question: "Big Mountain 2026 line up และ timetable มีให้ดูไหม?",
    answer: "มี ดูไลน์อัพศิลปินทั้งหมดได้ที่หน้าศิลปิน และดู timetable รายเวทีได้ที่ตาราง Showtime",
  },
  {
    question: "Big Mountain Village 2026 จัดวันไหนและที่ไหน?",
    answer: "งานจัดวันเสาร์ที่ 12 และวันอาทิตย์ที่ 13 ธันวาคม 2569 ที่ฟาร์มโชคชัย 3 จังหวัดนครราชสีมา",
  },
  {
    question: "ในเว็บมีตารางเวทีอะไรบ้าง?",
    answer: "มีตารางหมู่ 1, หมู่ 2, หมู่ 3, หมู่ 4, หมู่ 5 และ Silence Disco พร้อมเวลาเริ่ม–จบของแต่ละช่วงการแสดง",
  },
  {
    question: "จัดตารางดูศิลปินของตัวเองได้ไหม?",
    answer: "ได้ กดเครื่องหมายดาวที่ศิลปินหรือช่วงการแสดงเพื่อเพิ่มลงตารางของฉัน จากนั้นแชร์ลิงก์หรือดาวน์โหลดเป็นรูปได้",
  },
  {
    question: "ข้อมูลเวลาแสดงเป็นข้อมูลทางการหรือไม่?",
    answer: "เว็บนี้เป็นแฟนเมดและเรียบเรียงจากโปสเตอร์ที่ประกาศ เวลาอาจเปลี่ยนแปลง ควรตรวจสอบประกาศจากผู้จัดงานอีกครั้งก่อนเดินทาง",
  },
];

function EventStructuredData() {
  const lastShowEnds = Math.max(...PERFORMANCES.map((p) => toDate(p.day, p.end).getTime()));
  const data = {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: "Pepsi presents Big Mountain Village 2026",
    alternateName: ["Big Mountain 2026", "บิ๊กเมาน์เท่น 2569", "บิ๊กเมาน์เท่น วิลเลจ", "BMV 2026"],
    description:
      "ตารางคอนเสิร์ตและเวลาแสดง Big Mountain Village 2026 ครบทุกเวที พร้อมเครื่องมือจัดตารางดูศิลปินที่ชอบ",
    url: siteUrl,
    image: `${siteUrl}/posters/welcome.jpg`,
    startDate: `${EVENT.dates.sat}T13:30:00+07:00`,
    endDate: new Date(lastShowEnds).toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: EVENT.venue,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ถนนธนะรัชต์",
        addressLocality: "ปากช่อง",
        addressRegion: "นครราชสีมา",
        addressCountry: "TH",
      },
    },
    performer: ARTIST_LIST.slice(0, 40).map((artist) => ({
      "@type": "MusicGroup",
      name: artist.name,
      url: `${siteUrl}/artists/${encodeURIComponent(artist.slug)}`,
    })),
    organizer: { "@type": "Organization", name: "Big Mountain Village" },
    offers: { "@type": "Offer", url: EVENT.tickets.links[0].url, availability: "https://schema.org/InStock" },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BMV Showtime",
    // ชื่อสำรองที่ Google ใช้แสดงแทน "Vercel" — ตัวสุดท้ายคือโดเมนตัวพิมพ์เล็ก
    alternateName: ["Big Mountain Village Showtime", "big-mountain-music-village-showtime.vercel.app"],
    url: `${siteUrl}/`,
    inLanguage: "th-TH",
    description: "เว็บช่วยดูตาราง Big Mountain Village และจัดตารางดูศิลปินที่ชอบ",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าหลัก", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "ตาราง Showtime", item: `${siteUrl}/#showtime` },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const graph = { "@context": "https://schema.org", "@graph": [data, website, breadcrumb, faq] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}

export default function Home() {
  return (
    <>
      <EventStructuredData />
      <Billboard />
      <Marquee />
      <NowPlaying />
      <Showtime />
      <PosterGallery />

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8" aria-labelledby="seo-intro-title">
        <div className="max-w-3xl border-l-2 border-lime pl-5 sm:pl-7">
          <h2 id="seo-intro-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            ตาราง Big Mountain 2026 เวลาศิลปินครบทุกเวที
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">
            ดูเวลาแสดงของศิลปินในงาน Big Mountain Village 2026 ที่ฟาร์มโชคชัย 3 ได้ในหน้าเดียว รวมเวทีหมู่ 1–5 และ Silence Disco เลือกวัน ค้นหาศิลปิน เช็กเวลาที่ชนกัน แล้วกดดาวเพื่อสร้าง “ตารางของฉัน” พร้อมแชร์ให้เพื่อนได้ทันที
          </p>
          <p className="mt-3 text-base leading-relaxed text-mute">
            ใครค้นหา “ตารางบิ๊กเมาน์เท่น” (บางคนสะกดว่า บิ๊กเมาเท่น), ไลน์อัพ, ผังงาน หรือ Big Mountain 2026 timetable ของงาน BMV ที่เขาใหญ่ ดูรวมได้ที่เว็บนี้
          </p>
          <p className="mt-3 text-sm text-mute/80">
            อัปเดตจากโปสเตอร์ที่ประกาศ · {STAGES.length} เวที · {PERFORMANCES.length} ช่วงการแสดง · {ARTIST_LIST.length} ศิลปินและกิจกรรม
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2 text-sm">
          <Link href="/showtime/sat" className="rounded-full border border-white/15 px-4 py-2 font-semibold transition hover:border-sat hover:text-sat">
            ตารางวันเสาร์ 12 ธ.ค.
          </Link>
          <Link href="/showtime/sun" className="rounded-full border border-white/15 px-4 py-2 font-semibold transition hover:border-sun hover:text-sun">
            ตารางวันอาทิตย์ 13 ธ.ค.
          </Link>
          <Link href="/artists" className="rounded-full border border-white/15 px-4 py-2 font-semibold transition hover:border-lime hover:text-lime">
            ค้นหาศิลปินทั้งหมด
          </Link>
        </div>
      </section>

      {/* map teaser */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <Link
            href="/map"
            className="group relative isolate grid transform-gpu overflow-hidden rounded-3xl bg-[#86d61a] ring-1 ring-white/10 md:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative z-[2] p-7 text-night sm:p-10 lg:p-14">
              <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-night/70">Festival map</p>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                แผนผัง
                <br />
                หมู่บ้าน
              </h2>
              <p className="mt-4 max-w-sm font-medium text-night/75">
                หาเวทีหมู่ 1–5 โซนอาหาร A/B/C ห้องน้ำ จุดปฐมพยาบาล และลานจอดรถ ซูมดูได้ละเอียด
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-night px-5 py-3 font-display font-bold text-lime transition group-hover:gap-3">
                เปิดแผนผัง <IconArrowRight width={18} />
              </span>
            </div>
            <div className="relative h-64 overflow-hidden md:h-auto">
              <Image
                src="/posters/map.jpg"
                alt="แผนผังงาน Big Mountain Village"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover object-[50%_30%] transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-y-0 -left-px right-0 bg-gradient-to-r from-[#86d61a] via-[#86d61a]/30 to-transparent md:w-2/5 md:via-[#86d61a]/40" />
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-10 pt-24 sm:px-6 lg:px-8" aria-labelledby="faq-title">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-lime">Before you go</p>
        <h2 id="faq-title" className="mt-2 font-display text-3xl font-bold sm:text-4xl">คำถามที่คนไปงานถามบ่อย</h2>
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer list-none pr-8 font-semibold marker:hidden focus:outline-none focus-visible:text-lime">
                <span className="relative block after:absolute after:right-0 after:top-1/2 after:text-2xl after:font-normal after:text-lime after:content-['+'] group-open:after:content-['−']">
                  {item.question}
                </span>
              </summary>
              <p className="mt-3 max-w-3xl leading-relaxed text-mute">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

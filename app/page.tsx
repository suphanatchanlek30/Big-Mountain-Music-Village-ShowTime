import Image from "next/image";
import Link from "next/link";
import Billboard from "@/components/Billboard";
import Marquee from "@/components/Marquee";
import NowPlaying from "@/components/NowPlaying";
import PosterGallery from "@/components/PosterGallery";
import Reveal from "@/components/Reveal";
import Showtime from "@/components/Showtime";
import { IconArrowRight } from "@/components/icons";

export default function Home() {
  return (
    <>
      <Billboard />
      <Marquee />
      <NowPlaying />
      <Showtime />
      <PosterGallery />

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
    </>
  );
}

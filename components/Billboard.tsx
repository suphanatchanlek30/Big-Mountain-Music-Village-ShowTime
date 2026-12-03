import Image from "next/image";
import Link from "next/link";
import { EVENT, PERFORMANCES, STAGES } from "@/data/lineup";
import Countdown from "./Countdown";
import { IconCalendar, IconClock, IconPin, IconPrice, IconStage, IconTicket } from "./icons";
import ShareButton from "./ShareButton";

// deterministic sparkle positions (no Math.random during render)
const SPARKS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 70,
  size: 2 + ((i * 7) % 4),
  delay: (i * 0.37) % 3.2,
  color: ["#ff4fd8", "#ffe21a", "#b6f21c", "#7cc7ff", "#ffffff"][i % 5],
}));

function Info({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3.5">
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-white/8 text-ink ring-1 ring-white/10">
        {icon}
      </span>
      <div className="min-w-0">
        <small className="block text-[13px] text-mute">{label}</small>
        <div className="mt-0.5 text-[15px] font-medium leading-snug sm:text-base">{children}</div>
      </div>
    </li>
  );
}

export default function Billboard() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16 lg:-mt-[72px] lg:pt-[72px]" aria-labelledby="event-title">
      {/* blurred poster background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/posters/showtime.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-125 object-cover opacity-70 blur-2xl saturate-150"
        />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,transparent,rgb(10_13_27/0.75)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-night" />
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="absolute animate-twinkle rounded-full"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              background: s.color,
              boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* breadcrumb */}
        <nav aria-label="breadcrumb" className="flex items-center gap-3 pt-4 text-[13px] italic text-mute sm:pt-6">
          <ol className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden whitespace-nowrap">
            <li><Link href="/" className="hover:text-ink">หน้าหลัก</Link></li>
            <li aria-hidden>›</li>
            <li>เทศกาลดนตรี</li>
            <li aria-hidden>›</li>
            <li className="truncate text-ink/90">Pepsi presents Big Mountain Village 2026</li>
          </ol>
          <ShareButton className="grid size-10 place-items-center rounded-full text-ink/80 transition hover:bg-white/10 hover:text-ink" />
        </nav>

        <div className="grid items-start gap-8 pb-14 pt-20 md:grid-cols-[minmax(240px,340px)_1fr] md:gap-12 lg:gap-16 lg:pb-20 lg:pt-24">
          {/* poster */}
          <div className="relative mx-auto w-full max-w-[300px] animate-fade-up md:max-w-none">
            <Image
              src="/mascots/moo-3.png"
              alt=""
              width={573}
              height={333}
              priority
              className="absolute -top-[22%] left-1/2 z-10 w-[62%] -translate-x-1/2 animate-peek drop-shadow-[0_12px_20px_rgb(0_0_0/0.6)] [animation-delay:400ms]"
            />
            <div className="relative z-20 overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/15 transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02]">
              <Image
                src="/posters/welcome.jpg"
                alt="โปสเตอร์ Pepsi presents Big Mountain Village 12–13 ธันวาคม 69 ฟาร์มโชคชัย 3"
                width={1638}
                height={2048}
                priority
                sizes="(min-width: 768px) 340px, 300px"
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* text */}
          <div className="min-w-0">
            <p className="animate-fade-up text-sm font-medium text-mute [animation-delay:80ms]">
              <span className="rounded-full bg-white/10 px-3 py-1">เทศกาลดนตรี</span>
            </p>
            <h1 id="event-title" className="mt-4 animate-fade-up font-display leading-[0.95] [animation-delay:140ms]">
              <span className="block text-lg font-semibold text-ink/80 sm:text-xl">Pepsi presents</span>
              <span className="text-stroke mt-2 block text-[clamp(2.6rem,7vw,5.25rem)] font-bold uppercase tracking-tight text-lime drop-shadow-[0_6px_0_rgb(0_0_0/0.45)]">
                Big Mountain
                <br />
                Village <span className="text-sun">2026</span>
              </span>
              <span className="mt-4 block text-xl font-semibold tracking-[0.35em] text-ink sm:text-2xl">SHOWTIME</span>
            </h1>

            <ul className="mt-8 grid animate-fade-up gap-x-8 gap-y-5 rounded-3xl border border-white/8 bg-night/50 p-5 backdrop-blur-md [animation-delay:220ms] sm:grid-cols-2 sm:p-6">
              <Info icon={<IconCalendar />} label="วันที่แสดง">
                เสาร์ 12 – อาทิตย์ 13 ธันวาคม 2569
              </Info>
              <Info icon={<IconPrice />} label="ราคาบัตร">
                <span className="text-sun">Special Cow 2,100.-</span> (ถึง 11 ธ.ค. 69)
                <br />
                <span className="text-mute">ราคาปกติ 2,500.-</span>
              </Info>
              <Info icon={<IconPin />} label="สถานที่แสดง">
                {EVENT.venue}, ปากช่อง
              </Info>
              <Info icon={<IconTicket />} label="ช่องทางซื้อบัตร">
                {EVENT.tickets.links.map((l, i) => (
                  <span key={l.url}>
                    {i > 0 && " · "}
                    <a href={l.url} target="_blank" rel="noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-lime">
                      {l.label}
                    </a>
                  </span>
                ))}
              </Info>
              <Info icon={<IconClock />} label="เวลาแสดง">
                13:30 – 01:00 น. ทั้งสองวัน
              </Info>
              <Info icon={<IconStage />} label="เวที">
                {STAGES.filter((s) => s.id.startsWith("moo")).length} หมู่ + Silence Disco · {PERFORMANCES.length} โชว์
              </Info>
            </ul>

            <div className="mt-8 flex animate-fade-up flex-col gap-6 [animation-delay:300ms] lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#showtime"
                  className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-display text-base font-bold text-night shadow-[0_10px_30px_-10px] shadow-lime/70 transition hover:-translate-y-0.5"
                >
                  ดูตาราง Showtime
                  <span className="transition-transform group-hover:translate-y-0.5">↓</span>
                </a>
                <Link
                  href="/my"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-display text-base font-semibold transition hover:border-white/50 hover:bg-white/5"
                >
                  จัดตารางของฉัน
                </Link>
              </div>
              <Countdown />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

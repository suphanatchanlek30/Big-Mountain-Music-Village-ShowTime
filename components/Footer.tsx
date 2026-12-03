import Image from "next/image";
import Link from "next/link";
import { EVENT } from "@/data/lineup";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/8 bg-night-2 pb-28 pt-14 md:pb-14">
      <Image
        src="/mascots/moo-5.png"
        alt=""
        width={260}
        height={150}
        className="pointer-events-none absolute -bottom-2 right-4 h-24 w-auto opacity-90 sm:h-32"
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Image src="/brand/logo.png" alt="Big Mountain Village" width={140} height={108} className="h-16 w-auto" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mute">
            เว็บไซต์แฟนเมดสำหรับดูตารางเวลาแสดง ไม่ใช่เว็บไซต์ทางการของผู้จัดงาน
            ข้อมูลอ้างอิงจากโปสเตอร์ที่ประกาศและอาจมีการเปลี่ยนแปลง โปรดตรวจสอบกับช่องทางทางการอีกครั้ง
            ภาพโปสเตอร์ โลโก้ และมาสคอตเป็นลิขสิทธิ์ของผู้จัดงาน
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-mute">เมนู</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="hover:text-lime" href="/">ตาราง Showtime</Link></li>
            <li><Link className="hover:text-lime" href="/my">ตารางของฉัน</Link></li>
            <li><Link className="hover:text-lime" href="/artists">ศิลปินทั้งหมด</Link></li>
            <li><Link className="hover:text-lime" href="/map">แผนผังงาน</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-mute">ซื้อบัตร (ทางการ)</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {EVENT.tickets.links.map((l) => (
              <li key={l.url}>
                <a className="hover:text-lime" href={l.url} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="border-t border-white/8 pt-6 pr-28 text-xs leading-relaxed text-mute sm:pr-40">
          Made by Suphanat · มีข้อเสนอแนะหรือพบปัญหา ติดต่อ{" "}
          <a className="underline-offset-2 hover:text-lime hover:underline" href="mailto:suphanatchanlek@gmail.com">
            suphanatchanlek@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EVENT } from "@/data/lineup";
import { usePlan } from "@/lib/plan";
import { IconTicket } from "./icons";

export const NAV = [
  { href: "/", label: "Showtime" },
  { href: "/my", label: "ตารางของฉัน" },
  { href: "/artists", label: "ศิลปิน" },
  { href: "/map", label: "แผนผังงาน" },
];

export default function Header() {
  const path = usePathname();
  const plan = usePlan();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid ? "bg-night/85 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="หน้าแรก BMV Showtime">
          <Image src="/brand/logo.png" alt="" width={120} height={92} priority className="h-10 w-auto lg:h-12" />
          <span className="hidden leading-none sm:block">
            <span className="block font-display text-[15px] font-bold tracking-wide">BMV SHOWTIME</span>
            <span className="mt-1 block text-[11px] text-mute">12–13 ธ.ค. 69 · ฟาร์มโชคชัย 3</span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="เมนูหลัก">
          {NAV.map((n) => {
            const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                  active ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {n.label}
                {n.href === "/my" && plan.length > 0 && (
                  <span className="ml-1.5 inline-grid min-w-5 place-items-center rounded-full bg-lime px-1.5 text-[11px] font-bold text-night">
                    {plan.length}
                  </span>
                )}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-lime transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <a
          href={EVENT.tickets.links[0].url}
          target="_blank"
          rel="noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-fire px-4 py-2 text-sm font-bold text-white shadow-[0_8px_24px_-8px] shadow-fire/70 transition hover:-translate-y-0.5 hover:brightness-110 md:ml-2 lg:px-5 lg:py-2.5"
        >
          <IconTicket width={18} /> ซื้อบัตร
        </a>
      </div>
    </header>
  );
}

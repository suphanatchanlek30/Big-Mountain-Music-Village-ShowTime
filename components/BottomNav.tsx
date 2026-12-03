"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePlan } from "@/lib/plan";
import { IconMap, IconMusic, IconStar, IconUser } from "./icons";

const ITEMS = [
  { href: "/", label: "Showtime", Icon: IconMusic },
  { href: "/my", label: "ของฉัน", Icon: IconStar },
  { href: "/artists", label: "ศิลปิน", Icon: IconUser },
  { href: "/map", label: "แผนผัง", Icon: IconMap },
];

export default function BottomNav() {
  const path = usePathname();
  const plan = usePlan();
  return (
    <nav
      aria-label="เมนูด้านล่าง"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/8 bg-night/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-4">
        {ITEMS.map(({ href, label, Icon }) => {
          const active = href === "/" ? path === "/" : path.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  active ? "text-lime" : "text-mute"
                }`}
              >
                <span
                  className={`absolute top-0 h-0.5 w-8 rounded-full bg-lime transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span className="relative">
                  <Icon width={22} height={22} filled={href === "/my" && active ? true : undefined} />
                  {href === "/my" && plan.length > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-lime px-1 text-[10px] font-bold text-night">
                      {plan.length}
                    </span>
                  )}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

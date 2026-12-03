import { ARTIST_LIST } from "@/lib/artists";

export default function Marquee() {
  const names = ARTIST_LIST.map((a) => a.name);
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {names.map((n, i) => (
        <li key={n} className="flex items-center whitespace-nowrap font-display text-lg font-bold uppercase tracking-wide sm:text-xl">
          <span className={i % 3 === 0 ? "text-lime" : i % 3 === 1 ? "text-ink" : "text-sun"}>{n}</span>
          <span className="mx-5 text-sat">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative -rotate-1 overflow-hidden border-y-2 border-night bg-[#14112b] py-3 shadow-[0_0_0_1px_rgb(255_255_255/0.06)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(true)}
        {row(true)}
      </div>
      <span className="sr-only">ศิลปินทั้งหมด {names.length} ราย</span>
    </div>
  );
}

// =============================================================
// Big Mountain Village 2026 — Showtime data (ถอดจากโปสเตอร์ใน /Docs)
// วันงาน: เสาร์ 12 – อาทิตย์ 13 ธ.ค. 2026 (2569) · ฟาร์มโชคชัย 3
// เวลาทั้งหมดเป็นเวลาไทย (Asia/Bangkok)
//
// กติกาเวลาข้ามเที่ยงคืน: เวลาที่ชั่วโมง < 06 ถือเป็น "หลังเที่ยงคืนของวันงานนั้น"
// เช่น วัน SAT 23:00 - 01:00 = จบตี 1 ของเช้าวันที่ 13 แต่ยังนับเป็นวันงาน SAT
// ให้ใช้ toMinutes() ด้านล่างทุกครั้งที่ sort / คำนวณความสูง timeline / now playing / clash
// =============================================================

export type DayId = "sat" | "sun";
export type StageId = "moo1" | "moo2" | "moo3" | "moo4" | "moo5" | "silence";
export type PerformanceType = "artist" | "collab" | "activity";

export interface Stage {
  id: StageId;
  name: string; // ชื่อที่แสดง
  nameEn: string;
  color: string; // สีป้ายไม้ของหมู่นั้น (ใช้เป็นสีหลักของเวที)
  colorDeep: string; // สีเข้มสำหรับพื้นการ์ด
  poster: string; // path ใน /public
  mascot?: string; // PNG ตัดพื้นหลัง (ถ้ายังไม่มีให้ fallback)
}

export interface Performance {
  id: string; // unique, ใช้ใน localStorage / share URL
  stage: StageId;
  day: DayId;
  start: string; // "HH:MM"
  end: string; // "HH:MM" (อาจเป็น 00:xx / 01:xx = หลังเที่ยงคืน)
  title: string; // ข้อความตามโปสเตอร์
  artists: string[]; // รายชื่อศิลปินที่อยู่ในสล็อตนี้ (collab แยกเป็นหลายคน)
  type: PerformanceType;
  note?: string;
}

export const EVENT = {
  name: "Big Mountain Village",
  presenter: "Pepsi presents",
  dates: { sat: "2026-12-12", sun: "2026-12-13" } as Record<DayId, string>,
  dayLabel: {
    sat: { th: "เสาร์ 12 ธ.ค.", en: "SAT 12 DEC 2026" },
    sun: { th: "อาทิตย์ 13 ธ.ค.", en: "SUN 13 DEC 2026" },
  },
  venue: "ฟาร์มโชคชัย 3",
  timezone: "Asia/Bangkok",
  tickets: {
    special: "Special Cow 2,100.- (ขายถึง 11 ธ.ค. 69)",
    regular: "ราคาปกติ 2,500.-",
    links: [
      { label: "Ticketier", url: "https://www.ticketier.com/events/bigmountainvillagesmartpay" },
    ],
  },
} as const;

export const STAGES: Stage[] = [
  { id: "moo1", name: "หมู่ 1", nameEn: "MOO 1", color: "#C2367F", colorDeep: "#4A1532", poster: "/posters/moo-1.jpg", mascot: "/mascots/moo-1.png" },
  { id: "moo2", name: "หมู่ 2", nameEn: "MOO 2", color: "#2F7FA6", colorDeep: "#102A3A", poster: "/posters/moo-2.jpg", mascot: "/mascots/moo-2.png" },
  { id: "moo3", name: "หมู่ 3", nameEn: "MOO 3", color: "#B3262E", colorDeep: "#3D0F12", poster: "/posters/moo-3.jpg", mascot: "/mascots/moo-3.png" },
  { id: "moo4", name: "หมู่ 4", nameEn: "MOO 4", color: "#3E9B3A", colorDeep: "#12301A", poster: "/posters/moo-4.jpg", mascot: "/mascots/moo-4.png" },
  { id: "moo5", name: "หมู่ 5", nameEn: "MOO 5", color: "#A0612E", colorDeep: "#3A2210", poster: "/posters/moo-5.jpg", mascot: "/mascots/moo-5.png" },
  { id: "silence", name: "Silence Disco", nameEn: "SILENCE DISCO", color: "#8A3FD1", colorDeep: "#2A1144", poster: "/posters/silence-disco.jpg", mascot: "/mascots/silence-disco.png" },
];

// สีประจำวัน ตามโปสเตอร์ (SAT ชมพู / SUN เหลือง)
export const DAY_COLOR: Record<DayId, string> = { sat: "#FF4FD8", sun: "#FFE21A" };

/** "HH:MM" -> นาทีนับจาก 00:00 ของวันงาน (ชั่วโมง < 6 => +24 ชม.) */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h < 6 ? h + 24 : h) * 60 + m;
}

/** Date จริง (โซนเวลาไทย) ของจุดเวลาในวันงาน */
export function toDate(day: DayId, hhmm: string): Date {
  const base = new Date(`${EVENT.dates[day]}T00:00:00+07:00`);
  return new Date(base.getTime() + toMinutes(hhmm) * 60_000);
}

type Row = [start: string, end: string, title: string, artists?: string[], type?: PerformanceType, note?: string];

function build(stage: StageId, day: DayId, rows: Row[]): Performance[] {
  return rows.map(([start, end, title, artists, type, note], i) => ({
    id: `${stage}-${day}-${String(i + 1).padStart(2, "0")}`,
    stage,
    day,
    start,
    end,
    title,
    artists: artists ?? [title],
    type: type ?? (artists && artists.length > 1 ? "collab" : "artist"),
    ...(note ? { note } : {}),
  }));
}

export const PERFORMANCES: Performance[] = [
  // ---------------- หมู่ 1 ----------------
  ...build("moo1", "sat", [
    ["13:30", "14:00", "MOOMA"],
    ["14:15", "14:45", "รถสังกะสี"],
    ["15:00", "15:30", "หอมป้อมเป้อ"],
    ["15:45", "16:15", "DAISY"],
    ["16:30", "17:00", "BANANA JOGGING"],
    ["17:15", "18:15", "ครูตั้มสอนเต้น", ["ครูตั้มสอนเต้น"], "activity"],
    ["18:30", "19:00", "TRAINEE BLKGEM"],
    ["19:15", "19:45", "WAIT A SEC!"],
    ["20:00", "21:00", "SUANPLU CHORUS"],
    ["21:30", "22:30", "Karaoke", ["Karaoke"], "activity"],
    [
      "23:00", "01:00",
      "SARAN x BLVCKHEART x THE BESTS x Z9 x 2T FLOW x P6ICK x 1ST x THAOWAN x 2K x SEA. x SEXSKI",
      ["SARAN", "BLVCKHEART", "THE BESTS", "Z9", "2T FLOW", "P6ICK", "1ST", "THAOWAN", "2K", "SEA.", "SEXSKI"],
    ],
  ]),
  ...build("moo1", "sun", [
    ["13:30", "14:00", "JOY WOY"],
    ["14:15", "14:45", "SECRET DISKETTE"],
    ["15:00", "15:30", "LOBSTER EVERYDAY"],
    ["15:45", "16:15", "LITTLE ANGELS"],
    ["16:30", "17:00", "FAUVIS"],
    ["17:15", "18:15", "ครูตั้มสอนเต้น", ["ครูตั้มสอนเต้น"], "activity"],
    ["18:30", "19:00", "SLAMDUCK"],
    ["19:15", "19:45", "MICMAC"],
    ["20:00", "20:30", "JUICY TOMATOES"],
    ["21:00", "22:00", "Karaoke feat. PALANG", ["PALANG"], "activity"],
    ["22:30", "23:00", "JOOX ORIGINAL 100 แรงม้า (J JAZZSPER x SPRITE)", ["J JAZZSPER", "SPRITE"]],
    [
      "23:00", "01:00",
      "GUNNER x YOUNGGU x FIIXD x SPRITE x GUYGEEGEE x BIGSLP x MIXIEMIXX x JAYQ",
      ["GUNNER", "YOUNGGU", "FIIXD", "SPRITE", "GUYGEEGEE", "BIGSLP", "MIXIEMIXX", "JAYQ"],
    ],
  ]),

  // ---------------- หมู่ 2 ----------------
  ...build("moo2", "sat", [
    ["13:45", "14:15", "MURRPH"],
    ["14:30", "15:00", "SURFF"],
    ["15:30", "16:15", "ASIA7"],
    ["16:45", "17:30", "CAN'T BE BLUE (KR)"],
    ["18:00", "18:45", "JOKE ISCREAM"],
    ["19:15", "20:00", "AYLA's"],
    ["20:30", "21:15", "JAMES ALYN"],
    ["21:45", "22:30", "MAKARA"],
    ["23:00", "23:45", "JPBS"],
  ]),
  ...build("moo2", "sun", [
    ["13:30", "14:15", "BLACK MONKEY"],
    [
      "14:45", "15:30",
      "JOOX ORIGINAL 100 แรงม้า (FULL, ซะเอม BOVINI, เล็ก รัชเมศฐ์, แพร ชนา, ปลาย กนกพร)",
      ["FULL", "ซะเอม BOVINI", "เล็ก รัชเมศฐ์", "แพร ชนา", "ปลาย กนกพร"],
    ],
    ["16:00", "16:45", "LANDOKMAI"],
    ["17:15", "17:55", "THE DINOSAUR'S SKIN (TW)"],
    ["18:25", "19:10", "เขียนไขและวานิช"],
    ["19:40", "20:25", "เล็ก รัชเมศฐ์"],
    ["20:55", "21:25", "GX (TW)"],
    ["21:55", "22:40", "คณะขวัญใจ"],
    ["23:10", "23:55", "MANUTSAWEE"],
  ]),

  // ---------------- หมู่ 3 ----------------
  ...build("moo3", "sat", [
    ["14:30", "15:15", "FOOL STEP"],
    ["15:55", "16:40", "FREEHAND"],
    ["17:20", "18:05", "PAPER PLANES"],
    ["18:45", "19:30", "RETROSPECT"],
    ["20:10", "20:55", "BOWKYLION"],
    ["21:35", "22:20", "NONT TANONT"],
    ["23:00", "00:00", "TAITOSMITH"],
  ]),
  ...build("moo3", "sun", [
    ["14:30", "15:15", "GOODMOOD"],
    ["15:55", "16:40", "TILLY BIRDS"],
    ["17:20", "18:05", "FLURE"],
    ["18:45", "19:30", "DAX ROCK RIDER"],
    ["20:10", "20:55", "INK WARUNTORN"],
    ["21:35", "22:20", "JOEY PHUWASIT"],
    ["23:00", "00:00", "BANK PREETI"],
  ]),

  // ---------------- หมู่ 4 ----------------
  ...build("moo4", "sat", [
    ["14:45", "15:30", "LOMOSONIC"],
    ["16:10", "16:55", "THE DARKEST ROMANCE"],
    ["17:35", "18:20", "PARADOX"],
    ["19:00", "19:45", "LITTLE JOHN"],
    ["20:25", "21:10", "4EVE"],
    ["21:50", "22:35", "YOUNGOHM"],
    ["23:15", "00:00", "SLOT MACHINE"],
  ]),
  ...build("moo4", "sun", [
    ["14:45", "15:30", "MILLI"],
    ["16:10", "16:55", "PERSES"],
    ["17:35", "18:20", "PIXXIE"],
    ["19:00", "20:00", "SWEET MULLET"],
    ["20:40", "21:25", "อาย อาภาพร นครสวรรค์"],
    ["22:05", "22:50", "JEFF SATUR"],
    ["23:30", "00:15", "POTATO"],
  ]),

  // ---------------- หมู่ 5 ----------------
  ...build("moo5", "sat", [
    ["14:15", "14:45", "FAVIQ"],
    ["15:15", "15:45", "ALALA"],
    ["16:25", "17:10", "MEYOU"],
    ["17:50", "18:35", "YEW"],
    ["19:15", "20:00", "PURPEECH"],
    ["20:40", "21:25", "PROXIE"],
    ["22:05", "23:05", "PUN"],
    ["23:45", "00:30", "THREE MAN DOWN"],
  ]),
  ...build("moo5", "sun", [
    ["14:45", "15:15", "IZ"],
    ["15:55", "16:15", "CLO'VER", undefined, undefined, "เวลาตามโปสเตอร์ (สั้นกว่าปกติ) — ตรวจสอบกับประกาศทางการ"],
    ["16:15", "16:40", "FELIZZ", undefined, undefined, "เวลาตามโปสเตอร์ — ตรวจสอบกับประกาศทางการ"],
    ["17:20", "18:05", "POLYCAT"],
    ["18:45", "19:30", "PHUWIN"],
    ["19:30", "20:15", "LYKN"],
    ["20:55", "21:40", "PALMY"],
    ["22:20", "23:05", "NENE ROYAL x OZONE BAND", ["NENE ROYAL", "OZONE BAND"]],
    ["23:45", "00:30", "BIG ASS"],
  ]),

  // ---------------- Silence Disco (โซน Slow Bar & Silence Disco) ----------------
  // โปสเตอร์แสดง 2 ชื่อต่อช่วงเวลา จึงเก็บเป็น 1 สล็อตที่มีศิลปิน 2 คน
  ...build("silence", "sat", [
    ["18:00", "19:30", "OTTO / JUIINT", ["OTTO", "JUIINT"]],
    ["19:30", "21:00", "B-SET / OXYBOY", ["B-SET", "OXYBOY"]],
    ["21:00", "22:30", "OTTO / JUIINT", ["OTTO", "JUIINT"]],
    ["22:30", "00:00", "B-SET / OXYBOY", ["B-SET", "OXYBOY"]],
  ]),
  ...build("silence", "sun", [
    ["18:00", "19:30", "B-SET / OXYBOY", ["B-SET", "OXYBOY"]],
    ["19:30", "21:00", "OTTO / JUIINT", ["OTTO", "JUIINT"]],
    ["21:00", "22:30", "B-SET / OXYBOY", ["B-SET", "OXYBOY"]],
    ["22:30", "00:00", "OTTO / JUIINT", ["OTTO", "JUIINT"]],
  ]),
];

// จำนวนสล็อตที่ควรได้ (ใช้ตรวจความครบ): moo1 11/12, moo2 9/9, moo3 7/7, moo4 7/7, moo5 8/9, silence 4/4 = 94

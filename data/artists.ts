// ข้อมูลเสริมของศิลปิน (ไม่บังคับ) — key = slug จาก lib/artists.ts slugify()
// ใส่เฉพาะข้อมูลจริงจากช่องทางทางการของศิลปิน และใส่เครดิตรูปทุกครั้ง
// ตัวอย่าง:
// "tilly-birds": { image: "/artists/tilly-birds.jpg", imageCredit: "IG @tillybirds", bio: "..." },
export const ARTIST_EXTRAS: Record<string, { image?: string; imageCredit?: string; bio?: string }> = {};

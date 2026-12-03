# Big-Mountain-Music-Village-ShowTime

เว็บแฟนเมดสำหรับดูตารางเวลาแสดง (Showtime) ของ **Pepsi presents Big Mountain Village 2026**
เสาร์ 12 – อาทิตย์ 13 ธันวาคม 2569 · ฟาร์มโชคชัย 3

> ⚠️ เว็บไซต์แฟนเมด ไม่ใช่เว็บไซต์ทางการของผู้จัดงาน ข้อมูลอ้างอิงจากโปสเตอร์ที่ประกาศ อาจมีการเปลี่ยนแปลง
> ภาพโปสเตอร์ โลโก้ และมาสคอตเป็นลิขสิทธิ์ของผู้จัดงาน
> ซื้อบัตรทางการ: https://www.ticketier.com/events/bigmountainvillagesmartpay

## ฟีเจอร์

- ตาราง Showtime ครบทุกเวที หมู่ 1–5 + Silence Disco (94 โชว์) ทั้งแบบรายการและไทม์ไลน์
- เลือกวัน / เวที / ค้นหาศิลปิน และแชร์ลิงก์ตามตัวกรองได้
- "Now on stage" ระหว่างวันงาน บอกว่าใครกำลังเล่นและใครต่อไป
- ตารางของฉัน: กด ★ เพื่อเลือก เตือนเวลาชน แชร์เป็นลิงก์ และดาวน์โหลดเป็นรูป PNG (Story / Feed)
- หน้าศิลปินทุกคน พร้อมลิงก์ค้นหาใน Spotify / YouTube
- โปสเตอร์ต้นฉบับซูมและดาวน์โหลดได้ และแผนผังงานแบบซูมได้
- Responsive เต็มรูปแบบ ใช้งานบนมือถือกลางงานได้สะดวก

## License

All rights reserved — ดูไฟล์ [LICENSE](LICENSE) ห้ามคัดลอกหรือนำโค้ดไปใช้โดยไม่ได้รับอนุญาต

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- `html-to-image` สำหรับ export รูปตาราง

## เริ่มใช้งาน

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

ทดลองดูสถานะระหว่างวันงานได้ด้วย query `?now=` เช่น `/?now=2026-12-12T20:15`

## โครงสร้างข้อมูล

- `data/lineup.ts` — ข้อมูลเวที และรอบการแสดงทั้งหมด (เวลาข้ามเที่ยงคืนใช้ `toMinutes()`)
- `data/artists.ts` — ข้อมูลเสริมของศิลปิน (รูป / เครดิต / bio) ใส่เฉพาะข้อมูลจากช่องทางทางการ
- `public/posters`, `public/mascots`, `public/brand` — ภาพประกอบ

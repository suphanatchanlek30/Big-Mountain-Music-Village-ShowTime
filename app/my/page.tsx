import type { Metadata } from "next";
import MyPlan from "@/components/MyPlan";

export const metadata: Metadata = {
  title: "ตารางของฉัน",
  description: "ตาราง Showtime ส่วนตัวของคุณใน Big Mountain Village 2026 เช็กเวลาชน แชร์ และดาวน์โหลดเป็นรูป",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <MyPlan />;
}

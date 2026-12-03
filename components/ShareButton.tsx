"use client";

import { IconShare } from "./icons";
import { useUI } from "./UIProvider";

export default function ShareButton({
  title = "BMV Showtime",
  text = "ตาราง Showtime ทุกเวที Big Mountain Village 2026",
  url,
  className = "",
  label,
}: {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
  label?: string;
}) {
  const { toast } = useUI();
  return (
    <button
      type="button"
      className={className}
      aria-label={label ?? "แชร์"}
      onClick={async () => {
        const link = url ?? window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title, text, url: link });
            return;
          } catch {
            return;
          }
        }
        await navigator.clipboard.writeText(link);
        toast("คัดลอกลิงก์แล้ว");
      }}
    >
      <IconShare width={20} />
      {label && <span>{label}</span>}
    </button>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import { fetchBlob, saveImage } from "@/lib/save";
import { useUI } from "./UIProvider";

/** Download button for a same-origin image that also works on phones and in-app browsers. */
export default function SaveButton({
  src,
  filename,
  className,
  children,
  label,
}: {
  src: string;
  filename: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const { toast, showSave } = useUI();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      aria-busy={busy}
      disabled={busy}
      className={className}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        try {
          const blob = await fetchBlob(src);
          const r = await saveImage(blob, filename);
          if (r === "downloaded") toast("ดาวน์โหลดแล้ว");
          if (r === "shared") toast("บันทึกรูปแล้ว");
          if (r === "preview") showSave({ src, filename });
        } catch {
          showSave({ src, filename });
        } finally {
          setBusy(false);
        }
      }}
    >
      {children}
    </button>
  );
}

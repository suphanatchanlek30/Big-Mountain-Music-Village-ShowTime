"use client";

/* eslint-disable @next/next/no-img-element -- shows a blob/data URL the user can long-press to save */
import { useEffect, useRef } from "react";
import { isInAppBrowser } from "@/lib/save";
import { IconClose, IconDownload } from "./icons";

export interface SaveTarget {
  src: string;
  filename: string;
}

/** Fallback: show the image full size so it can be long-pressed → "Save to Photos". */
export default function SaveSheet({ target, onClose }: { target: SaveTarget | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (target && !d.open) d.showModal();
    if (!target && d.open) d.close();
  }, [target]);

  const inApp = typeof navigator !== "undefined" && isInAppBrowser();

  return (
    <dialog ref={ref} className="sheet" onClose={onClose} aria-label="บันทึกรูป">
      {target && (
        <div className="sheet-panel flex h-full flex-col" data-savable>
          <div className="flex items-center gap-3 px-4 py-3">
            <button onClick={onClose} autoFocus aria-label="ปิด" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
              <IconClose />
            </button>
            <p className="min-w-0 flex-1 font-display text-lg font-bold">บันทึกรูป</p>
            <a
              href={target.src}
              download={target.filename}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 font-display text-sm font-bold text-night"
            >
              <IconDownload width={18} /> ดาวน์โหลด
            </a>
          </div>
          <p className="mx-4 rounded-2xl bg-sun/15 px-4 py-3 text-sm leading-relaxed text-sun ring-1 ring-sun/30">
            <b>กดค้างที่รูป</b> แล้วเลือก “บันทึกรูปภาพ / Save Image”
            {inApp && (
              <>
                <br />
                ถ้ายังบันทึกไม่ได้ ให้กด ⋯ มุมขวาบน แล้วเลือก “เปิดในเบราว์เซอร์” (Safari / Chrome)
              </>
            )}
          </p>
          <div className="flex min-h-0 flex-1 items-center justify-center p-4">
            <img
              src={target.src}
              alt={target.filename}
              className="savable max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}

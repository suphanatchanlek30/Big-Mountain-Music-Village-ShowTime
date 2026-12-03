"use client";

import { useEffect, useState } from "react";
import { isInAppBrowser } from "@/lib/save";
import { IconClose } from "./icons";

/** Facebook/LINE/IG in-app browsers limit downloads — suggest opening in Safari/Chrome. */
export default function InAppNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only detection
    setShow(isInAppBrowser() && sessionStorage.getItem("bmv-inapp-dismissed") !== "1");
  }, []);
  if (!show) return null;
  return (
    <div className="relative z-[60] flex items-start gap-3 bg-sun px-4 py-2.5 text-sm font-medium leading-snug text-night">
      <p className="flex-1">
        เปิดจากแอปอยู่? ถ้าดาวน์โหลดรูปไม่ได้ กด <b>⋯</b> มุมขวาบน แล้วเลือก <b>“เปิดในเบราว์เซอร์”</b> จะใช้งานได้เต็มที่
      </p>
      <button
        onClick={() => {
          sessionStorage.setItem("bmv-inapp-dismissed", "1");
          setShow(false);
        }}
        aria-label="ปิดข้อความ"
        className="-m-1 grid size-8 shrink-0 place-items-center rounded-full hover:bg-black/10"
      >
        <IconClose width={18} />
      </button>
    </div>
  );
}

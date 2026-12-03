"use client";

import { useEffect } from "react";

/**
 * Light deterrent against casual copying of artwork:
 * blocks the right-click menu and drag-out on images.
 * Download buttons keep working because they are plain links.
 * (Anything a browser can display can still be saved by a determined user.)
 */
export default function ContentGuard() {
  useEffect(() => {
    const isImg = (t: EventTarget | null) =>
      t instanceof HTMLImageElement && !t.classList.contains("savable") && !t.closest("dialog, [data-savable]");
    const onMenu = (e: MouseEvent) => {
      if (isImg(e.target)) e.preventDefault();
    };
    const onDrag = (e: DragEvent) => {
      if (isImg(e.target)) e.preventDefault();
    };
    document.addEventListener("contextmenu", onMenu);
    document.addEventListener("dragstart", onDrag);
    return () => {
      document.removeEventListener("contextmenu", onMenu);
      document.removeEventListener("dragstart", onDrag);
    };
  }, []);
  return null;
}

"use client";

/** In-app browsers (Facebook, Messenger, Instagram, LINE, TikTok) ignore <a download>. */
export function isInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview/i.test(navigator.userAgent);
}

const isTouch = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

export type SaveResult = "shared" | "downloaded" | "cancelled" | "preview";

/**
 * Save an image in the most reliable way for the current browser:
 * 1. phones with Web Share (files) → native share sheet ("Save Image" / Photos)
 * 2. normal desktop/mobile browsers → regular file download
 * 3. in-app browsers or anything else → caller shows a long-press preview
 */
export async function saveImage(blob: Blob, filename: string): Promise<SaveResult> {
  const file = new File([blob], filename, { type: blob.type || "image/png" });

  if (isTouch() && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return "shared";
    } catch (e) {
      if ((e as DOMException)?.name === "AbortError") return "cancelled";
      // fall through
    }
  }

  if (!isInAppBrowser()) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return "downloaded";
  }

  return "preview";
}

export async function fetchBlob(src: string): Promise<Blob> {
  const res = await fetch(src, { cache: "force-cache" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.blob();
}

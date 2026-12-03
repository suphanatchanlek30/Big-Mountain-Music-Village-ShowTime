"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import ArtistSheet from "./ArtistSheet";
import SaveSheet, { type SaveTarget } from "./SaveSheet";

export type SheetTarget = { kind: "artist"; slug: string } | { kind: "slot"; id: string };

interface UI {
  openSheet: (t: SheetTarget) => void;
  toast: (msg: string) => void;
  showSave: (t: SaveTarget) => void;
}

const Ctx = createContext<UI | null>(null);

export function useUI() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useUI outside provider");
  return v;
}

export default function UIProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<SheetTarget | null>(null);
  const [save, setSave] = useState<SaveTarget | null>(null);
  const [toastMsg, setToastMsg] = useState<{ id: number; msg: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const toast = useCallback((msg: string) => {
    window.clearTimeout(timer.current);
    setToastMsg({ id: Date.now(), msg });
    timer.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const value = useMemo<UI>(() => ({ openSheet: setTarget, toast, showSave: setSave }), [toast]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <ArtistSheet target={target} onClose={() => setTarget(null)} />
      <SaveSheet target={save} onClose={() => setSave(null)} />
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-8"
      >
        {toastMsg && (
          <div
            key={toastMsg.id}
            className="animate-fade-up rounded-full border border-white/10 bg-ink px-5 py-2.5 text-sm font-medium text-night shadow-2xl"
          >
            {toastMsg.msg}
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}

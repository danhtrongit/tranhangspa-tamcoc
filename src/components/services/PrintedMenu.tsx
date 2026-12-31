"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useSheet } from "@/components/booking/useSheet";
import type { Dictionary } from "@/i18n/en";
import { fill } from "@/lib/format";

const PAGES = 12;
const src = (n: number) => `/images/menu/menu-${n}.webp`;

/** Photos of the printed menu, closed by default so nothing is downloaded until asked for. */
export default function PrintedMenu({ t, close }: { t: Dictionary["servicesPage"]; close: string }) {
  const sheet = useSheet();
  const [page, setPage] = useState(1);
  const turn = (step: number) => setPage((n) => ((n - 1 + step + PAGES) % PAGES) + 1);
  const alt = (n: number) => fill(t.printedMenuPage, { n });

  return (
    <div className="container pb-14 md:pb-20">
      <details className="group border-y border-line">
        <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
          {t.printedMenu}
          <ChevronDown className="h-5 w-5 shrink-0 group-open:rotate-180" aria-hidden />
        </summary>
        <ul className="grid grid-cols-3 gap-2 pb-5 sm:grid-cols-4 lg:grid-cols-6 lg:gap-3">
          {Array.from({ length: PAGES }, (_, i) => i + 1).map((n) => (
            <li key={n}>
              <a
                href={src(n)}
                className="block"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  setPage(n);
                  sheet.show();
                }}
              >
                <Image src={src(n)} alt={alt(n)} width={432} height={612} sizes="(min-width: 1024px) 170px, (min-width: 640px) 25vw, 33vw" className="aspect-[12/17] w-full object-cover" />
              </a>
            </li>
          ))}
        </ul>
      </details>

      <dialog
        ref={sheet.dialogRef}
        aria-label={alt(page)}
        onClose={sheet.onClose}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") turn(-1);
          if (e.key === "ArrowRight") turn(1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink p-0 text-white open:flex"
      >
        <div ref={sheet.panelRef} className="flex min-h-0 flex-1 flex-col">
          <div className="flex justify-end p-1.5">
            <ViewerButton label={close} onClick={sheet.close}><X className="h-7 w-7" aria-hidden /></ViewerButton>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- shows the original file, and only once opened */}
          <img src={src(page)} alt={alt(page)} loading="lazy" className="min-h-0 w-full flex-1 object-contain" />
          <div className="pb-safe flex items-center justify-between px-1.5 pt-1.5">
            <ViewerButton label={t.prevPage} onClick={() => turn(-1)}><ChevronLeft className="h-8 w-8" aria-hidden /></ViewerButton>
            <span aria-hidden className="font-semibold tabular-nums">{page} / {PAGES}</span>
            <span aria-live="polite" className="sr-only">{alt(page)}</span>
            <ViewerButton label={t.nextPage} onClick={() => turn(1)}><ChevronRight className="h-8 w-8" aria-hidden /></ViewerButton>
          </div>
        </div>
      </dialog>
    </div>
  );
}

function ViewerButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid h-12 w-12 place-items-center rounded-ctl hover:bg-white/15 focus-visible:outline-white">
      {children}
    </button>
  );
}

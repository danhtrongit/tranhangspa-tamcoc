"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Native swipe row on phones and tablets, plain columns from lg up. The arrows only scroll the row. */
export default function ReviewRow({ label, prev, next, children }: { label: string; prev: string; next: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = () => {
    const el = row.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const move = (direction: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild;
    if (!el || !card || (direction === 1 ? edge.end : edge.start)) return;
    const step = card.clientWidth + 8;
    el.scrollTo({ left: (Math.round(el.scrollLeft / step) + direction) * step });
  };
  const arrow = "btn-line h-12 w-12 px-0 aria-disabled:border-line aria-disabled:text-[#8C8076]";

  return (
    <div className="max-lg:mt-6">
      <div
        ref={row}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-2.5 gap-2 overflow-x-auto px-2.5 motion-safe:scroll-smooth lg:mx-0 lg:block lg:columns-2 lg:gap-4 lg:overflow-visible lg:px-0"
      >
        {children}
      </div>
      <div className="mt-4 flex gap-2 lg:hidden">
        <button type="button" aria-label={prev} aria-disabled={edge.start} onClick={() => move(-1)} className={arrow}>
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" aria-label={next} aria-disabled={edge.end} onClick={() => move(1)} className={arrow}>
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

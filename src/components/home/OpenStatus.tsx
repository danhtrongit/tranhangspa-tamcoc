"use client";

import { useEffect, useState } from "react";
import { isOpenNow } from "@/lib/booking/time";

/**
 * The server prints the daily hours; the browser swaps in the live state once it knows the time.
 * All texts are one line high, so nothing moves.
 */
export default function OpenStatus({ daily, open, closed }: { daily: string; open: string; closed: string }) {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpen(isOpenNow());
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="flex min-h-[28px] items-center gap-2 text-[15px] font-semibold leading-snug min-[380px]:text-[17px]">
      <span
        aria-hidden="true"
        className={`mx-1 h-3 w-3 shrink-0 rounded-full border-2 border-ink ${isOpen ? "bg-leaf" : isOpen === false ? "bg-white" : "bg-ink"}`}
      />
      {isOpen === null ? daily : isOpen ? open : closed}
    </p>
  );
}

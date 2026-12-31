"use client";

import { useEffect, useRef, useState } from "react";
import HashLink from "@/components/layout/HashLink";

/**
 * Anchor links that work without JavaScript; with it, the section you are reading is highlighted.
 * HashLink instead of <a>: Next cannot go back to history entries made by a plain hash link.
 */
export default function CategoryNav({ label, items }: { label: string; items: { id: string; name: string }[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = [...(listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])]
      .flatMap((a) => document.getElementById(a.hash.slice(1)) ?? []);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (listRef.current?.getBoundingClientRect().bottom ?? 0) + 40;
      setCurrent(sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1)?.id ?? null);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Keep the highlighted pill in view. Moves only the row, never the page.
  useEffect(() => {
    const list = listRef.current;
    const pill = list?.querySelector<HTMLElement>("[aria-current]");
    if (list && pill) list.scrollTo({ left: pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2 });
  }, [current]);

  return (
    <nav aria-label={label} className="sticky top-14 z-30 border-b border-line bg-white lg:top-[72px]">
      {/* Full width, so a cut-off pill at the screen edge shows there is more; the padding lines it up with the page */}
      <ul
        ref={listRef}
        className="no-scrollbar relative flex gap-2 overflow-x-auto px-[max(1.25rem,calc((100%-1140px)/2+1.25rem))] py-1.5"
      >
        {items.map(({ id, name }) => (
          <li key={id} className="shrink-0">
            <HashLink href={`#${id}`} replace prefetch={false} aria-current={id === current || undefined} className={`chip whitespace-nowrap ${id === current ? "chip-on" : ""}`}>
              {name}
            </HashLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

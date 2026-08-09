"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/en";
import Reveal from "./Reveal";
import { CloseIcon, SparkleIcon } from "./icons";

const pages = Array.from({ length: 9 }, (_, i) => `/images/menu/menu-${i + 1}.webp`);

export default function MenuGallery({
  t,
}: {
  t: Dictionary["servicesPage"]["menu"];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const isOpen = open !== null;

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (dir: number) =>
      setOpen((cur) =>
        cur === null ? cur : (cur + dir + pages.length) % pages.length,
      ),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, go]);

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">{t.eyebrow}</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="heading-lg mt-4">{t.title}</h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="lead mt-4">{t.subtitle}</p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {pages.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`${t.view} — ${i + 1}/9`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-cream shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
                >
                  <Image
                    src={src}
                    alt={`Tran Hang Spa menu — page ${i + 1}`}
                    width={1055}
                    height={1491}
                    className="aspect-[71/100] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[0.7rem] font-semibold text-gold-700 shadow">
                      <SparkleIcon className="h-3.5 w-3.5" />
                      {t.hint}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Lightbox */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label={t.close}
            className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <CloseIcon className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={t.prev}
            className="absolute left-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
          >
            <span className="text-2xl leading-none">‹</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={t.next}
            className="absolute right-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
          >
            <span className="text-2xl leading-none">›</span>
          </button>

          <div
            className="relative max-h-[90vh] w-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={pages[open]}
              alt={`Tran Hang Spa menu — page ${open + 1}`}
              width={1055}
              height={1491}
              className="max-h-[90vh] w-auto rounded-xl object-contain shadow-2xl"
              priority
            />
          </div>

          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            {open + 1} / {pages.length}
          </span>
        </div>
      )}
    </section>
  );
}

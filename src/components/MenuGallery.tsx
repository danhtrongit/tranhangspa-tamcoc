"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/en";
import Reveal from "./Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  BookOpen,
} from "lucide-react";

const pages = Array.from({ length: 12 }, (_, i) => `/images/menu/menu-${i + 1}.webp`);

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
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {pages.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`${t.view} — ${i + 1}/${pages.length}`}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-cream shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
                >
                  <Image
                    src={src}
                    alt={`Tran Hang Spa menu — page ${i + 1}`}
                    width={1055}
                    height={1491}
                    className="aspect-[71/100] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="rounded-full bg-ink/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                      P.{i + 1}
                    </span>
                  </div>
                  <span className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[0.7rem] font-semibold text-gold-700 shadow">
                      <ZoomIn className="h-3.5 w-3.5" />
                      {t.hint || "Phóng to"}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Accessible Lightbox Modal */}
      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md animate-fade-in"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          {/* Close button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label={t.close}
            className="absolute right-4 top-4 z-10 h-12 w-12 rounded-full bg-white/15 text-white hover:bg-white/25 hover:text-white border-0 shadow-lg"
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Navigation Previous */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={t.prev}
            className="absolute left-3 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-white hover:bg-white/25 hover:text-white border-0 sm:left-6 shadow-lg"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          {/* Navigation Next */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={t.next}
            className="absolute right-3 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full bg-white/15 text-white hover:bg-white/25 hover:text-white border-0 sm:right-6 shadow-lg"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          {/* Full-size Menu Image */}
          <div
            className="relative max-h-[85vh] w-auto overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={pages[open]}
              alt={`Tran Hang Spa menu — page ${open + 1}`}
              width={1055}
              height={1491}
              className="max-h-[85vh] w-auto object-contain"
              priority
            />
          </div>

          {/* Counter badge */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <Badge variant="secondary" className="bg-ink/80 text-white border border-white/20 text-xs px-4 py-1">
              <BookOpen className="h-3.5 w-3.5 mr-1.5 text-gold-400" />
              {open + 1} / {pages.length}
            </Badge>
          </div>
        </div>
      )}
    </section>
  );
}

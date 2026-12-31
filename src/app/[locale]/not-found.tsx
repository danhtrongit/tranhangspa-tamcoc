"use client";

import { useMessages } from "@/components/layout/Messages";

export default function NotFound() {
  const { locale, notFound: t, prices } = useMessages();
  return (
    <section className="bg-sun">
      <div className="container flex min-h-[60vh] flex-col items-start justify-center py-16">
        <h1 className="h1 max-w-2xl">{t.title}</h1>
        <p className="mt-4 max-w-xl text-lg">{t.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`/${locale}/services`} className="btn bg-ink text-white">{prices}</a>
          <a href={`/${locale}`} className="btn-line">{t.home}</a>
        </div>
      </div>
    </section>
  );
}

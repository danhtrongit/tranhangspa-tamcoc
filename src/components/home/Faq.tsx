import { Plus } from "lucide-react";
import type { Dictionary } from "@/i18n/en";

export default function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <h2 id="faq-title" className="h2">{t.title}</h2>
        <div className="divide-y divide-line border-y border-line max-lg:mt-6">
          {t.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus aria-hidden="true" className="h-6 w-6 shrink-0 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-5 pr-8 text-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

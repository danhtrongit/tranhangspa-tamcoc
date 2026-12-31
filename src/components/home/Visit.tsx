import Image from "next/image";
import type { Dictionary } from "@/i18n/en";

export default function Visit({ t, photoAlt }: { t: Dictionary["visit"]; photoAlt: string }) {
  return (
    <section className="section" aria-labelledby="visit-title">
      <div className="container md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-12 lg:gap-20">
        <Image
          src="/images/photos/tea-menu.webp"
          alt={photoAlt}
          width={960}
          height={1200}
          sizes="(min-width: 1140px) 460px, 42vw"
          className="aspect-[4/5] w-full object-cover max-md:hidden"
        />
        <div>
          <h2 id="visit-title" className="h2">{t.title}</h2>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {t.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_1fr] py-5 md:py-7">
                <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-rug">{i + 1}</span>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="mt-1 text-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

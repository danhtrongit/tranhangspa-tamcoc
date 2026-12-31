import Image from "next/image";
import type { Dictionary } from "@/i18n/en";

type Items = Dictionary["gallery"]["items"];

function Photo({ src, caption, className, ratio, sizes }: { src: string; caption: string; className?: string; ratio: string; sizes: string }) {
  return (
    <figure className={`flex flex-col ${className ?? ""}`}>
      <div className={`relative ${ratio}`}>
        <Image src={`/images/photos/${src}.webp`} alt={caption} fill sizes={sizes} className="object-cover" />
      </div>
      <figcaption aria-hidden="true" className="mt-2 text-[15px] leading-snug text-soft">{caption}</figcaption>
    </figure>
  );
}

export default function Gallery({ t }: { t: { title: string; items: Items } }) {
  return (
    <section className="pb-14 md:pb-20" aria-labelledby="gallery-title">
      <div className="container">
        <h2 id="gallery-title" className="h2">{t.title}</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-[2fr_1fr_1fr] md:gap-x-5">
          <Photo src="foot-massage" caption={t.items.footMassage} ratio="aspect-[4/5] md:aspect-auto md:flex-1" sizes="(min-width: 1140px) 540px, (min-width: 768px) 50vw, 100vw" className="col-span-2 md:col-span-1 md:row-span-2" />
          <Photo src="lounge" caption={t.items.lounge} ratio="aspect-[1200/628]" sizes="(min-width: 1140px) 540px, (min-width: 768px) 50vw, 100vw" className="col-span-2" />
          <Photo src="nails-mint" caption={t.items.nailsMint} ratio="aspect-square" sizes="(min-width: 1140px) 260px, (min-width: 768px) 25vw, 50vw" />
          <Photo src="nails-french" caption={t.items.nailsFrench} ratio="aspect-square" sizes="(min-width: 1140px) 260px, (min-width: 768px) 25vw, 50vw" />
        </div>
      </div>
    </section>
  );
}

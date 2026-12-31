import { site } from "@/data/site";

/** Always shown. The browser only fetches it once the visitor scrolls near it. */
export default function MapFrame({ title }: { title: string }) {
  return (
    <iframe
      src={site.mapsEmbed}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="h-full min-h-[320px] w-full border-0 bg-sun-light"
    />
  );
}

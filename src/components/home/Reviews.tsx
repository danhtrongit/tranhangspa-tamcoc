import { Star } from "lucide-react";
import Image from "next/image";
import TrackedLink from "@/components/analytics/TrackedLink";
import ReviewRow from "@/components/home/ReviewRow";
import { googleReviews, type GoogleReview } from "@/data/reviews";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { fill, ratingText } from "@/lib/format";

/** Long review + short review per column, so columns end at about the same height. */
function pairs(reviews: GoogleReview[]): GoogleReview[][] {
  const sorted = [...reviews].sort((a, b) => b.height - a.height);
  return sorted
    .slice(0, Math.ceil(sorted.length / 2))
    .map((tall, i) => [...new Set([tall, sorted[sorted.length - 1 - i]])]);
}

export default function Reviews({ locale, t }: { locale: Locale; t: Dictionary["reviews"] }) {
  const values = ratingText(locale);
  return (
    <section id="reviews" className="section bg-shell" aria-labelledby="reviews-title">
      <div className="container lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="reviews-title" className="h2">{t.title}</h2>
          <p aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="text-6xl font-extrabold leading-none tracking-tight lg:text-7xl">{values.rating}</span>
            <span className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-7 w-7 fill-sun stroke-sun-deep stroke-1" />
              ))}
            </span>
          </p>
          <p className="mt-3 text-soft">{fill(t.subtitle, values)}</p>
          <div className="mt-5 flex flex-col items-start gap-2 max-lg:hidden">
            <ReviewLinks t={t} />
          </div>
        </div>
        <ReviewRow label={t.title} prev={t.prev} next={t.next}>
          {pairs(googleReviews).map((pair) => (
            <div key={pair[0].id} className="w-[calc(100vw-2.25rem)] max-w-[440px] shrink-0 snap-start space-y-2 lg:mb-4 lg:w-auto lg:max-w-none lg:break-inside-avoid lg:space-y-4">
              {pair.map((r) => (
                <figure key={r.id} lang="en" className="overflow-hidden rounded-ctl border border-line bg-white px-1.5 pb-1.5 pt-3">
                  {/* The screenshots have 24-46px of empty white on each side: trimming part of it makes the text larger. */}
                  <Image
                    src={r.image}
                    alt={fill(t.screenshotAlt, { name: r.name, text: r.text })}
                    width={r.width}
                    height={r.height}
                    unoptimized
                    className="-ml-[2%] h-auto w-[106%] max-w-none"
                  />
                </figure>
              ))}
            </div>
          ))}
        </ReviewRow>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 lg:hidden">
          <ReviewLinks t={t} />
        </div>
      </div>
    </section>
  );
}

function ReviewLinks({ t }: { t: Dictionary["reviews"] }) {
  return (
    <>
      <TrackedLink event="review_click" source="reviews_read" href={site.reviewsUrl} className="btn-line text-center leading-tight">
        {t.readAll}
      </TrackedLink>
      <TrackedLink event="review_click" source="reviews_write" href={site.writeReviewUrl} className="link inline-flex min-h-[44px] items-center">
        {t.write}
      </TrackedLink>
    </>
  );
}

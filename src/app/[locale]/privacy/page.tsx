import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TrackedLink from "@/components/analytics/TrackedLink";
import { site } from "@/data/site";
import { intlLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

/** Change this date whenever the privacy text in src/i18n changes. */
const UPDATED = "2026-12-31";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale, "privacy") : {};
}

/** Turns {email} and {phone} into links. */
function Paragraph({ text }: { text: string }) {
  return (
    <p>
      {text.split(/(\{email\}|\{phone\})/).map((part, i) =>
        part === "{email}" ? (
          <a key={i} href={`mailto:${site.email}`} className="link break-words">
            {site.email}
          </a>
        ) : part === "{phone}" ? (
          <TrackedLink key={i} event="whatsapp_click" source="privacy" href={site.whatsapp} className="link whitespace-nowrap">
            {site.phoneDisplay}
          </TrackedLink>
        ) : (
          part
        ),
      )}
    </p>
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale).privacy;
  const date = new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: "long", timeZone: "UTC" }).format(new Date(UPDATED));

  return (
    <div className="container section">
      <div className="max-w-[65ch]">
        <h1 className="h1">{t.title}</h1>
        <p className="mt-3 text-soft">{fill(t.updated, { date })}</p>
        {t.sections.map((section) => (
          <section key={section.title} className="mt-9">
            <h2 className="h3">{section.title}</h2>
            <div className="mt-2 space-y-3">
              {section.body.map((text) => (
                <Paragraph key={text} text={text} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

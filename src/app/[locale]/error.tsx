"use client";

import { useEffect } from "react";
import TrackedLink from "@/components/analytics/TrackedLink";
import { WhatsappIcon } from "@/components/icons";
import { useMessages } from "@/components/layout/Messages";
import { site } from "@/data/site";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { error: t } = useMessages();
  useEffect(() => console.error(error), [error]);
  return (
    <section className="bg-sun">
      <div className="container flex min-h-[60vh] flex-col items-start justify-center py-16" role="alert">
        <h1 className="h1 max-w-2xl">{t.title}</h1>
        <p className="mt-4 max-w-xl text-lg">{t.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn-line">{t.retry}</button>
          <TrackedLink event="whatsapp_click" source="error" href={site.whatsapp} className="btn-wa">
            <WhatsappIcon className="h-5 w-5" />
            WhatsApp
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}

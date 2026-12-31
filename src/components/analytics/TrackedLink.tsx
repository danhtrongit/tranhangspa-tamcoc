"use client";

import type { AnchorHTMLAttributes } from "react";
import { track, type EventType } from "@/lib/analytics";

/** Plain <a> that logs a click. Opens http(s) links in a new tab. */
export default function TrackedLink({
  event,
  source,
  href,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: EventType; source: string; href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
      onClick={(e) => {
        track(event, source);
        onClick?.(e);
      }}
    />
  );
}

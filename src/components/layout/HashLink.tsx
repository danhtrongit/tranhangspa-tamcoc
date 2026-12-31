"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & { href: string };

/**
 * Link to a section ("/en#reviews") or to the top of a page ("/en").
 * When the target is on the page already open, it scrolls at once. next/link alone asks the server first,
 * so on a slow connection the tap seems to do nothing. Next keeps its router in step with pushState/replaceState.
 */
export default function HashLink({ href, replace, ...rest }: Props) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(e.currentTarget.href);
    if (url.pathname !== location.pathname) return;
    const target = url.hash ? document.getElementById(url.hash.slice(1)) : document.body;
    if (!target) return;
    e.preventDefault();
    const next = location.pathname + location.search + url.hash;
    if (replace || url.hash === location.hash) history.replaceState(null, "", next);
    else history.pushState(null, "", next);
    if (url.hash) target.scrollIntoView();
    else scrollTo({ top: 0 });
    // Keyboard and screen reader users continue from the section, as with a native anchor
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };
  return <Link href={href} replace={replace} onClick={onClick} {...rest} />;
}

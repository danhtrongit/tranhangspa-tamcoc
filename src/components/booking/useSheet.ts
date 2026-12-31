import { useCallback, useEffect, useRef } from "react";

const FLAG = "bookingSheet";
const isFlagged = () => Boolean((history.state as Record<string, unknown> | null)?.[FLAG]);

/** Keeps Next's router data in the entry: without it Next reloads the page when the guest returns to it. */
const pushEntry = () => history.pushState({ ...history.state, [FLAG]: true }, "");

/**
 * Native modal <dialog> behaving like a phone sheet:
 * - the back button closes it (one extra history entry while it is open, removed again on close)
 * - the page behind does not scroll
 * - it shrinks to the space above the on-screen keyboard
 */
export function useSheet() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  /** we called history.back() ourselves and its popstate has not arrived yet */
  const leaving = useRef(false);

  const show = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;
    dialog.showModal();
    if (!isFlagged()) pushEntry();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const phone = !matchMedia("(min-width: 768px)").matches;
      panelRef.current?.animate(
        [{ transform: phone ? "translateY(100%)" : "translateY(16px)", opacity: phone ? 1 : 0 }, { transform: "none", opacity: 1 }],
        { duration: 220, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  /** Runs after every way of closing: X, backdrop, Esc, Android back gesture, back button. */
  const onClose = useCallback(() => {
    document.documentElement.style.overflow = "";
    document.documentElement.style.paddingRight = "";
    dialogRef.current?.removeAttribute("data-keyboard");
    dialogRef.current?.removeAttribute("style");
    if (isFlagged()) {
      leaving.current = true;
      history.back();
    }
  }, []);

  useEffect(() => {
    // Page reloaded while the sheet was open: the entry stays, but it no longer means anything.
    if (isFlagged()) history.replaceState({ ...history.state, [FLAG]: false }, "");

    const onPopState = () => {
      const open = dialogRef.current?.open;
      if (leaving.current) {
        leaving.current = false;
        if (open) pushEntry(); // reopened in the meantime
      } else if (open && !isFlagged()) {
        dialogRef.current?.close();
      }
    };
    window.addEventListener("popstate", onPopState);

    const vv = window.visualViewport;
    const onViewport = () => {
      const dialog = dialogRef.current;
      if (!vv || !dialog?.open || vv.scale > 1.05) return;
      const keyboard = window.innerHeight - vv.height > 120;
      dialog.style.height = keyboard ? `${vv.height}px` : "";
      dialog.style.top = keyboard ? `${vv.offsetTop}px` : "";
      const changed = keyboard !== dialog.hasAttribute("data-keyboard");
      dialog.toggleAttribute("data-keyboard", keyboard);
      if (keyboard && changed) document.activeElement?.scrollIntoView({ block: "center" });
    };
    vv?.addEventListener("resize", onViewport);
    vv?.addEventListener("scroll", onViewport);
    return () => {
      window.removeEventListener("popstate", onPopState);
      vv?.removeEventListener("resize", onViewport);
      vv?.removeEventListener("scroll", onViewport);
      document.documentElement.style.overflow = "";
      document.documentElement.style.paddingRight = "";
    };
  }, []);

  return { dialogRef, panelRef, show, close, onClose };
}

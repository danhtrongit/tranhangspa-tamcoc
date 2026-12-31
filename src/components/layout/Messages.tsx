"use client";

import { createContext, use, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

// not-found.tsx and error.tsx get no route params from Next, so the layout hands them their copy here.
type Messages = Pick<Dictionary, "notFound" | "error"> & { locale: Locale; prices: string };

const Ctx = createContext<Messages | null>(null);

export function MessagesProvider({ value, children }: { value: Messages; children: ReactNode }) {
  return <Ctx value={value}>{children}</Ctx>;
}

export function useMessages(): Messages {
  const messages = use(Ctx);
  if (!messages) throw new Error("useMessages must be used inside MessagesProvider");
  return messages;
}

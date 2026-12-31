import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "@/server/auth";

export async function isSignedIn(): Promise<boolean> {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** First line of every admin page and action. */
export async function requireSession() {
  if (!(await isSignedIn())) redirect("/admin/login");
}

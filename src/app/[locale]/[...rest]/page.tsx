import { notFound } from "next/navigation";

// Unknown addresses such as /en/old-page land here, so they get our own 404 page (../not-found.tsx).
export default function UnknownPage() {
  notFound();
}

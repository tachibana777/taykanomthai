import { notFound } from 'next/navigation';

// Every address that does not exist comes here, so the visitor reads about it in their own language (not-found.tsx).
// Made anew each time, so wrong addresses do not pile up on the server.
export const dynamic = 'force-dynamic';

export default function Missing() {
  notFound();
}

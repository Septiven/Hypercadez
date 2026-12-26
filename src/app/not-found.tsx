import type { Metadata } from "next";

import { ButtonLink } from "@/components/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-6 bg-gold px-4 py-16 sm:px-8">
      <h1 className="text-5xl display sm:text-7xl">No game here</h1>
      <p className="text-lg font-medium">This page does not exist, but the games do.</p>
      <ButtonLink href="/">See all games</ButtonLink>
    </main>
  );
}

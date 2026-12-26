"use client";

import { useBestScore } from "@/lib/storage";

export function BestScore({ slug }: { slug: string }) {
  return useBestScore(slug) ?? "None";
}

import { useSyncExternalStore } from "react";

import { cleanName, isBetterScore, parseBestScores, type ScoreOrder } from "@/lib/player";

const NAME_KEY = "arcade:player-name";
const SCORES_KEY = "arcade:best-scores";

const listeners = new Set<() => void>();
/** Holds values the browser refused to save, so they still last until the page is closed. */
const unsaved = new Map<string, string>();

function read(key: string): string | null {
  const value = unsaved.get(key);
  if (value !== undefined) return value;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
    unsaved.delete(key);
  } catch {
    unsaved.set(key, value);
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Returns null on the server and while hydrating, so both render the same markup. */
function useStoredValue(key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
}

/** The saved name, or an empty string when there is none. */
export function usePlayerName(): string {
  return cleanName(useStoredValue(NAME_KEY) ?? "");
}

export function savePlayerName(name: string) {
  write(NAME_KEY, cleanName(name));
}

export function useBestScore(slug: string): number | undefined {
  return parseBestScores(useStoredValue(SCORES_KEY))[slug];
}

export function saveIfBest(slug: string, score: number, order: ScoreOrder) {
  const scores = parseBestScores(read(SCORES_KEY));
  if (!isBetterScore(score, scores[slug], order)) return;
  write(SCORES_KEY, JSON.stringify({ ...scores, [slug]: score }));
}

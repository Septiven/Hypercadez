export type ScoreOrder = "highest" | "lowest";
type BestScores = Record<string, number>;

export const NAME_MAX_LENGTH = 16;

export function cleanName(name: string): string {
  return name.replace(/\s+/g, " ").trim().slice(0, NAME_MAX_LENGTH).trim();
}

/** Reads saved scores, dropping anything that is missing, corrupt or not a real score. */
export function parseBestScores(raw: string | null): BestScores {
  if (!raw) return {};
  try {
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, score]) => Number.isSafeInteger(score) && score > 0),
    );
  } catch {
    return {};
  }
}

export function isBetterScore(score: number, best: number | undefined, order: ScoreOrder): boolean {
  if (score <= 0) return false;
  if (best === undefined) return true;
  return order === "highest" ? score > best : score < best;
}

import type { ComponentType } from "react";

import type { ScoreOrder } from "@/lib/player";

/** Plain data only, because it is passed from server to client components. */
export interface GameInfo {
  /** Used in the URL and as the key for the saved best score. */
  slug: string;
  title: string;
  tagline: string;
  howToPlay: string[];
  scoreLabel: string;
  bestLabel: string;
  /** Whether a higher or a lower score is better. */
  scoreOrder: ScoreOrder;
}

export interface Game {
  info: GameInfo;
  /** Decorative picture for the game picker. */
  Art: ComponentType;
  Play: ComponentType<{ info: GameInfo }>;
}

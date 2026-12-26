export type Direction = "up" | "down" | "left" | "right";

const SWIPE_THRESHOLD_PX = 24;

const KEY_DIRECTIONS = new Map<string, Direction>([
  ["arrowup", "up"],
  ["arrowdown", "down"],
  ["arrowleft", "left"],
  ["arrowright", "right"],
  ["w", "up"],
  ["s", "down"],
  ["a", "left"],
  ["d", "right"],
]);

export function directionFromKey(key: string): Direction | undefined {
  return KEY_DIRECTIONS.get(key.toLowerCase());
}

/** Returns undefined until the finger has travelled far enough to count as a swipe. */
export function directionFromSwipe(deltaX: number, deltaY: number): Direction | undefined {
  if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < SWIPE_THRESHOLD_PX) return undefined;
  if (Math.abs(deltaX) > Math.abs(deltaY)) return deltaX > 0 ? "right" : "left";
  return deltaY > 0 ? "down" : "up";
}

import { useEffect, useEffectEvent, useRef, type PointerEvent } from "react";

import { directionFromKey, directionFromSwipe, type Direction } from "@/lib/direction";

/**
 * Reports arrow keys, WASD and swipes while enabled.
 * Spread the returned handlers on the element that should accept swipes.
 */
export function useDirectionInput(enabled: boolean, onDirection: (direction: Direction) => void) {
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const direction = directionFromKey(event.key);
    if (!direction) return;
    event.preventDefault();
    onDirection(direction);
  });

  useEffect(() => {
    if (!enabled) return;
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [enabled]);

  const endSwipe = () => {
    swipeStart.current = null;
  };

  return {
    onPointerDown(event: PointerEvent) {
      if (enabled && event.isPrimary) swipeStart.current = { x: event.clientX, y: event.clientY };
    },
    onPointerMove(event: PointerEvent) {
      const start = swipeStart.current;
      if (!enabled || !start || !event.isPrimary) return;
      const direction = directionFromSwipe(event.clientX - start.x, event.clientY - start.y);
      if (!direction) return;
      endSwipe();
      onDirection(direction);
    },
    onPointerUp: endSwipe,
    onPointerCancel: endSwipe,
  };
}

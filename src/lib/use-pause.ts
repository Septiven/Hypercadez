import { useEffect, useState } from "react";

/** Pauses a real-time game on P, Escape or when the window loses focus. */
export function usePause(isActive: boolean) {
  const [isPaused, setIsPaused] = useState(false);
  const isRunning = isActive && !isPaused;

  useEffect(() => {
    if (!isRunning) return;
    const pause = () => setIsPaused(true);
    const pauseOnKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "p" || event.key === "Escape") pause();
    };
    window.addEventListener("blur", pause);
    window.addEventListener("keydown", pauseOnKey);
    return () => {
      window.removeEventListener("blur", pause);
      window.removeEventListener("keydown", pauseOnKey);
    };
  }, [isRunning]);

  return {
    isRunning,
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  };
}

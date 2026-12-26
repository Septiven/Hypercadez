import type { Mark } from "./logic";

export function MarkShape({ mark }: { mark: Mark }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3/5 fill-none stroke-current stroke-6"
      aria-hidden="true"
    >
      {mark === "X" ? <path d="M3 3l18 18M21 3L3 21" /> : <circle cx="12" cy="12" r="8.5" />}
    </svg>
  );
}

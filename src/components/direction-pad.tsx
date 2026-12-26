import type { Direction } from "@/lib/direction";

const BUTTONS: { direction: Direction; label: string; className: string }[] = [
  { direction: "up", label: "Up", className: "col-start-2" },
  { direction: "left", label: "Left", className: "col-start-1 row-start-2 -rotate-90" },
  { direction: "down", label: "Down", className: "col-start-2 row-start-2 rotate-180" },
  { direction: "right", label: "Right", className: "col-start-3 row-start-2 rotate-90" },
];

interface DirectionPadProps {
  onDirection: (direction: Direction) => void;
}

/** On-screen arrows, shown only on devices without a mouse. */
export function DirectionPad({ onDirection }: DirectionPadProps) {
  return (
    <div
      role="group"
      aria-label="Direction buttons"
      className="mx-auto mt-4 hidden w-fit grid-cols-3 gap-1.5 pointer-coarse:grid"
    >
      {BUTTONS.map(({ direction, label, className }) => (
        <button
          key={direction}
          type="button"
          aria-label={label}
          onClick={() => onDirection(direction)}
          className={`grid size-14 touch-manipulation place-items-center border-4 border-ink bg-gold select-none active:bg-ink active:text-gold ${className}`}
        >
          <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
            <path d="M12 4 22 19H2z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

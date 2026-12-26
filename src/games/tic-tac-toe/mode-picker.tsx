import type { Mode } from "./logic";

const MODES: { mode: Mode; label: string }[] = [
  { mode: "easy", label: "Easy" },
  { mode: "unbeatable", label: "Unbeatable" },
  { mode: "friend", label: "Two players" },
];

interface ModePickerProps {
  value: Mode;
  onChange: (mode: Mode) => void;
}

export function ModePicker({ value, onChange }: ModePickerProps) {
  return (
    <fieldset className="mx-auto mt-6 w-full max-w-md">
      <legend className="mb-2 font-extrabold">Play against</legend>
      <div className="grid grid-cols-3 divide-x-4 divide-ink border-4 border-ink">
        {MODES.map(({ mode, label }) => (
          <label
            key={mode}
            className="relative grid min-h-12 cursor-pointer place-items-center bg-paper px-1 text-center text-sm font-extrabold has-checked:bg-ink has-checked:text-gold has-focus-visible:z-10 has-focus-visible:outline-4 has-focus-visible:outline-offset-4 has-focus-visible:outline-ink sm:text-base"
          >
            <input
              type="radio"
              name="mode"
              value={mode}
              checked={mode === value}
              onChange={() => onChange(mode)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

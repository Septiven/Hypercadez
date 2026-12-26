const ICONS = {
  flag: "M5 2h3v20H5zM8 3l12 6-12 6z",
  mine: "M10.5 1h3v3.2a8 8 0 0 1 3 1.2l2.3-2.3 2.1 2.1-2.3 2.3a8 8 0 0 1 1.2 3H23v3h-3.2a8 8 0 0 1-1.2 3l2.3 2.3-2.1 2.1-2.3-2.3a8 8 0 0 1-3 1.2V23h-3v-3.4a8 8 0 0 1-3-1.2l-2.3 2.3-2.1-2.1 2.3-2.3a8 8 0 0 1-1.2-3H1v-3h3.2a8 8 0 0 1 1.2-3L3.1 5.2l2.1-2.1 2.3 2.3a8 8 0 0 1 3-1.2z",
};

export function FieldIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" className="size-3/5 fill-current" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

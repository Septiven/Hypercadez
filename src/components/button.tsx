import Link from "next/link";
import type { ComponentProps } from "react";

const VARIANTS = {
  gold: "bg-gold text-ink",
  paper: "bg-paper text-ink",
};

function buttonClass(variant: keyof typeof VARIANTS) {
  return `inline-flex min-h-12 cursor-pointer touch-manipulation items-center justify-center border-4 border-ink px-5 py-2 font-extrabold shadow-hard-sm transition-[translate,box-shadow] duration-100 select-none hover:translate-0.5 hover:shadow-none active:translate-[3px] active:shadow-none disabled:pointer-events-none disabled:border-dashed disabled:shadow-none ${VARIANTS[variant]}`;
}

interface VariantProps {
  variant?: keyof typeof VARIANTS;
}

export function Button({
  variant = "gold",
  type = "button",
  ...props
}: Omit<ComponentProps<"button">, "className"> & VariantProps) {
  return <button type={type} className={buttonClass(variant)} {...props} />;
}

export function ButtonLink({
  variant = "paper",
  ...props
}: Omit<ComponentProps<typeof Link>, "className"> & VariantProps) {
  return <Link className={buttonClass(variant)} {...props} />;
}

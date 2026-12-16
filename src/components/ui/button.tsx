import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "navy" | "outline" | "outline-light" | "whatsapp" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-xs font-heading font-semibold tracking-wide transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 select-none";

const variants: Record<ButtonVariant, string> = {
  // Navy text on orange keeps contrast above 5:1.
  primary: "bg-orange text-navy hover:bg-[#f08a32] active:bg-orange-600",
  navy: "bg-navy text-white hover:bg-navy-700",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  "outline-light": "border-2 border-white/70 text-white hover:bg-white hover:text-navy",
  whatsapp: "bg-whatsapp text-white hover:bg-[#187040]",
  ghost: "text-navy underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[0.95rem]",
  lg: "min-h-14 px-7 text-base",
};

export const buttonClass = (variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") =>
  `${base} ${variants[variant]} ${sizes[size]} ${extra}`;

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className = "", children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

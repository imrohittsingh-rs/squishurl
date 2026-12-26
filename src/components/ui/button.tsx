import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { Spinner } from "@/components/ui/Loader";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

const variants = {
  primary: "btn-tactile-primary",
  secondary: "btn-tactile-secondary",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-[10px]",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-sm md:text-base rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  type = "button",
  fullWidth = false,
  loading = false,
  disabled = false,
  className = "",
  onClick,
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 font-normal select-none cursor-pointer transition-all duration-200 ease-out",
    "active:translate-y-[0.5px] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-950/10",
    "disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 disabled:active:translate-y-0",
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={classes}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
}

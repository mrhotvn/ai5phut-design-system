"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import type { Size, Variant } from "@/types";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const sizeClasses: Record<Size, string> = {
  xs: "px-3 py-1.5 text-xs",
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  xl: "px-10 py-5 text-lg",
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#f5c518] text-black font-bold hover:bg-[#e6b800] active:scale-95 shadow-[0_0_20px_rgba(245,197,24,0.3)] hover:shadow-[0_0_30px_rgba(245,197,24,0.5)]",
  secondary:
    "bg-[#1a1a1a] text-white border border-[#2a2a2a] hover:border-[#444] hover:bg-[#222] active:scale-95",
  ghost:
    "bg-transparent text-white hover:bg-white/5 active:scale-95",
  outline:
    "bg-transparent text-[#f5c518] border border-[#f5c518]/40 hover:border-[#f5c518] hover:bg-[#f5c518]/5 active:scale-95",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-[4px] font-semibold transition-all duration-200 cursor-pointer select-none",
          sizeClasses[size],
          variantClasses[variant],
          fullWidth && "w-full",
          (disabled || loading) && "opacity-50 cursor-not-allowed",
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

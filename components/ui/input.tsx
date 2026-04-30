import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftAddon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, leftAddon, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-[#a0a0a0]">{label}</label>
        )}
        <div className="relative">
          {leftAddon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#666]">
              {leftAddon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-[4px] px-4 py-3 text-sm text-white placeholder:text-[#555]",
              "transition-all duration-200",
              "focus:outline-none focus:border-[#f5c518]/50 focus:shadow-[0_0_0_3px_rgba(245,197,24,0.08)]",
              error && "border-[#c41212]/50 focus:border-[#c41212]/70",
              leftAddon && "pl-10",
              className
            )}
            {...props}
          />
        </div>
        {hint && !error && (
          <p className="text-xs text-[#666]">{hint}</p>
        )}
        {error && (
          <p className="text-xs text-[#f87171]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

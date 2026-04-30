import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  accent?: AccentColor;
  className?: string;
}

const accentClasses: Record<AccentColor, string> = {
  yellow: "bg-[#f5c518]/10 text-[#f5c518] border-[#f5c518]/20",
  purple: "bg-[#7c3aed]/10 text-[#a78bfa] border-[#7c3aed]/20",
  green: "bg-[#10b981]/10 text-[#34d399] border-[#10b981]/20",
  red: "bg-[#c41212]/10 text-[#f87171] border-[#c41212]/20",
  blue: "bg-[#3b82f6]/10 text-[#60a5fa] border-[#3b82f6]/20",
};

export function Badge({ children, accent = "yellow", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-[9999px] text-xs font-medium border",
        accentClasses[accent],
        className
      )}
    >
      {children}
    </span>
  );
}

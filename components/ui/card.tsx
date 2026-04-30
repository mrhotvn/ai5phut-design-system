"use client";

import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: AccentColor | false;
  gradient?: boolean;
}

const glowClasses: Record<AccentColor, string> = {
  yellow: "hover:shadow-[0_0_40px_rgba(245,197,24,0.1)] hover:border-[#f5c518]/20",
  purple: "hover:shadow-[0_0_40px_rgba(124,58,237,0.1)] hover:border-[#7c3aed]/20",
  green: "hover:shadow-[0_0_40px_rgba(16,185,129,0.1)] hover:border-[#10b981]/20",
  red: "hover:shadow-[0_0_40px_rgba(196,18,18,0.1)] hover:border-[#c41212]/20",
  blue: "hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] hover:border-[#3b82f6]/20",
};

export function Card({ children, className, hover = false, glow = false, gradient = false }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[8px] border border-[#2a2a2a] bg-[#1a1a1a] p-6",
        gradient && "bg-gradient-to-br from-[#1a1a1a] to-[#111111]",
        hover && "transition-all duration-300 cursor-pointer",
        glow && hover && glowClasses[glow],
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("mb-4", className)}>{children}</div>
  );
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn("text-lg font-semibold text-white leading-snug", className)}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn("text-sm text-[#a0a0a0] leading-relaxed", className)}>
      {children}
    </p>
  );
}

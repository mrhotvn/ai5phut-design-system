"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tight?: boolean;
}

export function Section({ children, className, id, tight = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full",
        tight ? "py-12 md:py-16" : "py-20 md:py-24",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-12 md:mb-16",
        centered && "text-center",
        className
      )}
    >
      {badge && (
        <div className={cn("mb-4", centered && "flex justify-center")}>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[9999px] text-xs font-medium border bg-[#f5c518]/10 text-[#f5c518] border-[#f5c518]/20">
            {badge}
          </span>
        </div>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className={cn(
          "text-[#a0a0a0] text-lg leading-relaxed",
          centered && "mx-auto max-w-2xl"
        )}>
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("border-t border-[#2a2a2a]", className)} />
  );
}

"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types";

interface StatCardProps {
  value: string;
  label: string;
  description?: string;
  accent?: AccentColor;
  index?: number;
}

const accentColor: Record<AccentColor, string> = {
  yellow: "text-[#f5c518]",
  purple: "text-[#a78bfa]",
  green: "text-[#34d399]",
  red: "text-[#f87171]",
  blue: "text-[#60a5fa]",
};

export function StatCard({ value, label, description, accent = "yellow", index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[8px] p-6 text-center"
    >
      <div className={cn("font-display text-4xl md:text-5xl font-bold mb-2", accentColor[accent])}>
        {value}
      </div>
      <div className="text-white font-semibold text-lg mb-1">{label}</div>
      {description && (
        <div className="text-[#666] text-sm">{description}</div>
      )}
    </motion.div>
  );
}

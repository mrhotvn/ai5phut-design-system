"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <Section className="bg-[#0a0a0a]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[12px] bg-[#111111] border border-[#2a2a2a] p-12 md:p-16 text-center"
      >
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-[#f5c518]/5 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[9999px] text-xs font-medium border bg-[#f5c518]/10 text-[#f5c518] border-[#f5c518]/20 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
            Đang nhận dự án mới
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Sẵn sàng ứng dụng AI
            <br />
            <span className="gradient-text-yellow">vào doanh nghiệp?</span>
          </h2>

          <p className="text-[#a0a0a0] text-lg mb-8 leading-relaxed">
            30 phút tư vấn miễn phí. Không commit, không áp lực.
            <br />
            Chỉ cần nói về quy trình của bạn.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" rightIcon={<ArrowRight size={18} />}>
              Đặt lịch tư vấn miễn phí
            </Button>
            <Button variant="secondary" size="lg" leftIcon={<Calendar size={16} />}>
              Xem case studies
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

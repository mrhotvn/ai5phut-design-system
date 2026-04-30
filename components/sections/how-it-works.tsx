"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cpu, Rocket } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Tư vấn & Phân tích",
    description:
      "30 phút call miễn phí để hiểu rõ quy trình, vấn đề, và mục tiêu cụ thể của doanh nghiệp bạn.",
    accent: "#f5c518",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Thiết kế & Build",
    description:
      "Thiết kế kiến trúc AI phù hợp, build và test trên môi trường staging trước khi deploy thực tế.",
    accent: "#7c3aed",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deploy & Vận hành",
    description:
      "Go-live trong vài ngày. Hỗ trợ vận hành, monitoring, và tối ưu liên tục theo dữ liệu thực.",
    accent: "#10b981",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-[#050505]">
      <SectionHeader
        badge="Quy trình"
        title={
          <>
            Bắt đầu{" "}
            <span className="gradient-text-purple">trong 3 bước</span>
          </>
        }
        description="Không phức tạp, không lý thuyết. Từ cuộc gọi đầu tiên đến hệ thống AI chạy thực tế."
      />

      <div className="relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-14 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-px bg-gradient-to-r from-[#f5c518]/30 via-[#7c3aed]/30 to-[#10b981]/30" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Icon circle */}
                <div
                  className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center mb-6 border"
                  style={{
                    backgroundColor: `${step.accent}10`,
                    borderColor: `${step.accent}30`,
                    boxShadow: `0 0 30px ${step.accent}15`,
                  }}
                >
                  <Icon size={24} style={{ color: step.accent }} />
                </div>

                {/* Step number */}
                <div
                  className="text-xs font-bold font-display mb-2"
                  style={{ color: `${step.accent}60` }}
                >
                  {step.number}
                </div>

                <h3 className="text-lg font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#a0a0a0] leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

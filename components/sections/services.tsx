"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, Brain, GraduationCap, ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import type { AccentColor } from "@/types";

const services = [
  {
    id: "agents",
    icon: Bot,
    title: "AI Agents Consulting",
    subtitle: "Tư vấn & triển khai AI Agents",
    description:
      "Triển khai AI Agents thực tế vào quy trình vận hành. Từ phân tích nhu cầu đến go-live — không lý thuyết.",
    accent: "yellow" as AccentColor,
    tags: ["Agent Design", "Integration", "Monitoring"],
  },
  {
    id: "automation",
    icon: Workflow,
    title: "Automation System",
    subtitle: "Thiết kế hệ thống tự động hóa",
    description:
      "Thiết kế và triển khai workflow automation với n8n, kết nối CRM, Zalo, Google Sheets, Notion, Slack.",
    accent: "purple" as AccentColor,
    tags: ["n8n", "Multi-platform", "No-code"],
  },
  {
    id: "internal-ai",
    icon: Brain,
    title: "Internal AI Build",
    subtitle: "Xây dựng AI nội bộ",
    description:
      "Chatbot, trợ lý AI, knowledge base riêng chạy trên dữ liệu và quy trình của chính công ty bạn.",
    accent: "green" as AccentColor,
    tags: ["RAG", "Fine-tuning", "Private Data"],
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "AI Training",
    subtitle: "Đào tạo thực chiến",
    description:
      "Chương trình đào tạo AI ứng dụng cho đội ngũ doanh nghiệp. Học thực hành, có output cụ thể sau mỗi buổi.",
    accent: "blue" as AccentColor,
    tags: ["Workshop", "Hands-on", "Certification"],
  },
];

const accentIconBg: Record<AccentColor, string> = {
  yellow: "bg-[#f5c518]/10 text-[#f5c518]",
  purple: "bg-[#7c3aed]/10 text-[#a78bfa]",
  green: "bg-[#10b981]/10 text-[#34d399]",
  red: "bg-[#c41212]/10 text-[#f87171]",
  blue: "bg-[#3b82f6]/10 text-[#60a5fa]",
};

const accentTagBg: Record<AccentColor, string> = {
  yellow: "bg-[#f5c518]/5 text-[#f5c518]/70 border border-[#f5c518]/10",
  purple: "bg-[#7c3aed]/5 text-[#a78bfa]/70 border border-[#7c3aed]/10",
  green: "bg-[#10b981]/5 text-[#34d399]/70 border border-[#10b981]/10",
  red: "bg-[#c41212]/5 text-[#f87171]/70 border border-[#c41212]/10",
  blue: "bg-[#3b82f6]/5 text-[#60a5fa]/70 border border-[#3b82f6]/10",
};

export function Services() {
  return (
    <Section id="services" className="bg-[#0a0a0a]">
      <SectionHeader
        badge="Dịch vụ"
        title={
          <>
            Mọi thứ bạn cần để{" "}
            <span className="gradient-text-yellow">ứng dụng AI</span>
          </>
        }
        description="Từ tư vấn chiến lược đến triển khai và vận hành — chúng tôi đồng hành xuyên suốt."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                hover
                glow={service.accent}
                gradient
                className="group h-full flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-[8px] flex items-center justify-center ${accentIconBg[service.accent]}`}
                  >
                    <Icon size={22} />
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[#333] group-hover:text-[#666] group-hover:translate-x-1 transition-all"
                  />
                </div>

                <CardTitle className="mb-1">{service.title}</CardTitle>
                <p className="text-xs text-[#555] mb-3">{service.subtitle}</p>
                <CardDescription className="flex-1 mb-5">
                  {service.description}
                </CardDescription>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-[4px] font-medium ${accentTagBg[service.accent]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

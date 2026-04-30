"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

const testimonials = [
  {
    id: "1",
    name: "Nguyễn Minh Khoa",
    role: "CEO",
    company: "TechViet Solutions",
    content:
      "AI 5 Phút triển khai cho chúng tôi hệ thống chatbot xử lý 80% câu hỏi khách hàng tự động. Giờ team CS chỉ tập trung vào case phức tạp. Tuyệt vời.",
    avatar: "NK",
    accent: "#f5c518",
  },
  {
    id: "2",
    name: "Trần Thị Lan",
    role: "Operations Manager",
    company: "FoodExpress",
    content:
      "Hệ thống automation với n8n do AI 5 Phút thiết kế đã tiết kiệm cho chúng tôi 40 giờ công/tuần. ROI trong tháng đầu tiên.",
    avatar: "TL",
    accent: "#7c3aed",
  },
  {
    id: "3",
    name: "Lê Văn Đức",
    role: "Founder",
    company: "EduTech VN",
    content:
      "Knowledge base AI nội bộ giúp đội ngũ 50 người tra cứu thông tin chính xác trong vài giây. Không còn 'hỏi nhau' nữa.",
    avatar: "LĐ",
    accent: "#10b981",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-[#050505]">
      <SectionHeader
        badge="Khách hàng nói gì"
        title={
          <>
            Kết quả{" "}
            <span className="gradient-text-green">nói lên tất cả</span>
          </>
        }
        description="Không phải lời hứa — đây là kết quả thực từ doanh nghiệp Việt Nam."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, index) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-[#111111] border border-[#2a2a2a] rounded-[8px] p-6 flex flex-col"
          >
            <Quote
              size={20}
              style={{ color: `${t.accent}40` }}
              className="mb-4 flex-shrink-0"
            />
            <p className="text-sm text-[#a0a0a0] leading-relaxed flex-1 mb-6">
              {t.content}
            </p>
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-black flex-shrink-0"
                style={{ backgroundColor: t.accent }}
              >
                {t.avatar}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-[#555]">
                  {t.role} · {t.company}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

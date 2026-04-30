"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";

const problems = [
  "Nghe nhiều về AI nhưng không biết bắt đầu từ đâu",
  "Thử tự làm nhưng tốn thời gian, không ra kết quả",
  "Thuê tư vấn nước ngoài, không hiểu ngữ cảnh thị trường Việt",
  "Sợ tốn kém nhưng không đo được ROI cụ thể",
];

const solutions = [
  "Roadmap AI rõ ràng, ưu tiên theo impact thực tế",
  "Triển khai nhanh trong ngày, thấy kết quả ngay tuần đầu",
  "Team hiểu sâu thị trường Việt, hỗ trợ tiếng Việt 100%",
  "Cam kết ROI measurable trước khi ký hợp đồng",
];

export function ProblemSolution() {
  return (
    <Section className="bg-[#060606]" id="problem">
      <SectionHeader
        badge="Vì sao AI 5 Phút?"
        title={
          <>
            Vấn đề thực tế —{" "}
            <span className="gradient-text-yellow">giải pháp thực tế</span>
          </>
        }
        description="Hầu hết doanh nghiệp gặp cùng 4 rào cản khi triển khai AI. Đây là cách chúng tôi phá bỏ từng cái."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Problems */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#1a1a1a] border border-[#c41212]/20 rounded-[8px] p-6"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-[6px] bg-[#c41212]/10 flex items-center justify-center">
              <X size={16} className="text-[#f87171]" />
            </div>
            <h3 className="font-semibold text-[#f87171]">Thực trạng</h3>
          </div>
          <ul className="space-y-3">
            {problems.map((problem) => (
              <li key={problem} className="flex items-start gap-3 text-sm text-[#a0a0a0]">
                <div className="mt-0.5 w-4 h-4 rounded-full bg-[#c41212]/10 flex items-center justify-center flex-shrink-0">
                  <X size={10} className="text-[#f87171]" />
                </div>
                {problem}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Solutions */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#1a1a1a] border border-[#10b981]/20 rounded-[8px] p-6"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-[6px] bg-[#10b981]/10 flex items-center justify-center">
              <Check size={16} className="text-[#34d399]" />
            </div>
            <h3 className="font-semibold text-[#34d399]">AI 5 Phút giải quyết</h3>
          </div>
          <ul className="space-y-3">
            {solutions.map((solution) => (
              <li key={solution} className="flex items-start gap-3 text-sm text-[#a0a0a0]">
                <div className="mt-0.5 w-4 h-4 rounded-full bg-[#10b981]/10 flex items-center justify-center flex-shrink-0">
                  <Check size={10} className="text-[#34d399]" />
                </div>
                {solution}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}

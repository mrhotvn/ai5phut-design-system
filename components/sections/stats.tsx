"use client";

import { Section } from "@/components/ui/section";
import { StatCard } from "@/components/ui/stat-card";
import type { AccentColor } from "@/types";

const stats: { value: string; label: string; description: string; accent: AccentColor }[] = [
  {
    value: "500+",
    label: "Doanh nghiệp",
    description: "đã triển khai AI thành công",
    accent: "yellow",
  },
  {
    value: "98%",
    label: "Hài lòng",
    description: "khách hàng đánh giá tích cực",
    accent: "green",
  },
  {
    value: "5 phút",
    label: "Time-to-value",
    description: "thấy kết quả đầu tiên ngay sau setup",
    accent: "purple",
  },
  {
    value: "10x",
    label: "Năng suất",
    description: "tăng trung bình cho đội ngũ",
    accent: "blue",
  },
];

export function Stats() {
  return (
    <Section className="bg-[#0a0a0a]" tight>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            description={stat.description}
            accent={stat.accent}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}

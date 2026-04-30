"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatCard } from "@/components/ui/stat-card";
import { Section, SectionHeader, Divider } from "@/components/ui/section";
import { Bot, Zap, ArrowRight, Search } from "lucide-react";

function DSSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-16">
      <h2 className="font-display text-xl font-bold text-white mb-2">{title}</h2>
      <Divider className="mb-8" />
      {children}
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-20">
          <Badge accent="yellow" className="mb-4">Design System v1.0</Badge>
          <h1 className="font-display text-5xl font-bold text-white mb-4">
            AI 5 Phút
            <br />
            <span className="gradient-text-yellow">Design System</span>
          </h1>
          <p className="text-[#a0a0a0] text-lg max-w-xl">
            Bộ component và token thiết kế chính thức cho toàn bộ hệ sinh thái FiveMinutes AI.
          </p>
        </div>

        {/* Colors */}
        <DSSection title="Color Palette">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { name: "Yellow (Primary CTA)", hex: "#f5c518", cls: "bg-[#f5c518]" },
              { name: "Purple (Feature)", hex: "#7c3aed", cls: "bg-[#7c3aed]" },
              { name: "Green (Success)", hex: "#10b981", cls: "bg-[#10b981]" },
              { name: "Red (Warning)", hex: "#c41212", cls: "bg-[#c41212]" },
              { name: "Blue (Info)", hex: "#3b82f6", cls: "bg-[#3b82f6]" },
            ].map((color) => (
              <div key={color.name}>
                <div className={`h-16 rounded-[8px] mb-2 ${color.cls}`} />
                <div className="text-xs font-medium text-white">{color.name}</div>
                <div className="text-xs text-[#555] font-mono">{color.hex}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {[
              { name: "BG Primary", hex: "#0a0a0a", cls: "bg-[#0a0a0a] border border-[#2a2a2a]" },
              { name: "BG Secondary", hex: "#111111", cls: "bg-[#111111] border border-[#2a2a2a]" },
              { name: "BG Card", hex: "#1a1a1a", cls: "bg-[#1a1a1a] border border-[#2a2a2a]" },
              { name: "Border", hex: "#2a2a2a", cls: "bg-[#2a2a2a]" },
            ].map((color) => (
              <div key={color.name}>
                <div className={`h-12 rounded-[8px] mb-2 ${color.cls}`} />
                <div className="text-xs font-medium text-white">{color.name}</div>
                <div className="text-xs text-[#555] font-mono">{color.hex}</div>
              </div>
            ))}
          </div>
        </DSSection>

        {/* Typography */}
        <DSSection title="Typography">
          <div className="space-y-6">
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Space Grotesk — Display</div>
              <div className="font-display text-6xl font-bold text-white">AI 5 Phút</div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Space Grotesk 48px / Bold</div>
              <div className="font-display text-5xl font-bold text-white">Applied AI for Real Work</div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Inter 32px / Bold</div>
              <div className="text-4xl font-bold text-white">Triển khai AI thực chiến</div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Inter 20px / Semibold</div>
              <div className="text-xl font-semibold text-white">Dịch vụ AI cho doanh nghiệp</div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Inter 16px / Regular — Body</div>
              <div className="text-base text-[#a0a0a0] max-w-xl">
                Tư vấn và triển khai AI Agents thực tế cho doanh nghiệp vừa và nhỏ.
                Giúp doanh nghiệp ứng dụng AI vào quy trình vận hành cụ thể, không lý thuyết.
              </div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-2 font-mono">Gradient Text</div>
              <div className="flex gap-6 flex-wrap">
                <span className="font-display text-4xl font-bold gradient-text-yellow">Yellow</span>
                <span className="font-display text-4xl font-bold gradient-text-purple">Purple</span>
                <span className="font-display text-4xl font-bold gradient-text-multi">Multi</span>
              </div>
            </div>
          </div>
        </DSSection>

        {/* Buttons */}
        <DSSection title="Buttons">
          <div className="space-y-6">
            <div>
              <div className="text-xs text-[#555] mb-3 font-mono">Variants</div>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="outline">Outline</Button>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-3 font-mono">Sizes</div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="xs">XSmall</Button>
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">XLarge</Button>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#555] mb-3 font-mono">With Icons</div>
              <div className="flex flex-wrap gap-3">
                <Button leftIcon={<Bot size={16} />}>AI Agent</Button>
                <Button rightIcon={<ArrowRight size={16} />}>Tiếp tục</Button>
                <Button loading>Đang xử lý</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </div>
        </DSSection>

        {/* Badges */}
        <DSSection title="Badges">
          <div className="flex flex-wrap gap-3">
            <Badge accent="yellow"><Zap size={11} /> Yellow</Badge>
            <Badge accent="purple">Purple</Badge>
            <Badge accent="green">Green</Badge>
            <Badge accent="red">Red</Badge>
            <Badge accent="blue">Blue</Badge>
          </div>
        </DSSection>

        {/* Cards */}
        <DSSection title="Cards">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardTitle>Basic Card</CardTitle>
              <CardDescription>Default card với border và dark background.</CardDescription>
            </Card>
            <Card hover glow="yellow">
              <CardTitle>Hover Glow Yellow</CardTitle>
              <CardDescription>Card với hover glow effect màu vàng.</CardDescription>
            </Card>
            <Card hover glow="purple" gradient>
              <CardTitle>Hover Glow Purple</CardTitle>
              <CardDescription>Card với gradient background và purple glow.</CardDescription>
            </Card>
          </div>
        </DSSection>

        {/* Inputs */}
        <DSSection title="Form Inputs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            <Input label="Tên công ty" placeholder="VD: TechViet Solutions" />
            <Input
              label="Email"
              placeholder="email@company.com"
              leftAddon={<Search size={14} />}
            />
            <Input
              label="Với hint"
              placeholder="Nhập thông tin"
              hint="Thông tin này sẽ được bảo mật"
            />
            <Input
              label="Với lỗi"
              placeholder="Nhập email"
              error="Email không hợp lệ"
            />
          </div>
        </DSSection>

        {/* Stat Cards */}
        <DSSection title="Stat Cards">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard value="500+" label="Doanh nghiệp" description="đã triển khai" accent="yellow" index={0} />
            <StatCard value="98%" label="Hài lòng" description="satisfaction rate" accent="green" index={1} />
            <StatCard value="5 phút" label="Time-to-value" accent="purple" index={2} />
            <StatCard value="10x" label="Năng suất" description="tăng trung bình" accent="blue" index={3} />
          </div>
        </DSSection>

        {/* Section Header */}
        <DSSection title="Section Header Pattern">
          <div className="bg-[#111111] border border-[#2a2a2a] rounded-[8px] p-8">
            <SectionHeader
              badge="Preview"
              title={<>Section Header với <span className="gradient-text-yellow">gradient text</span></>}
              description="Đây là pattern dùng cho tất cả section headers. Có badge optional, title với gradient, và description text."
            />
          </div>
        </DSSection>

        {/* Spacing */}
        <DSSection title="Spacing & Layout">
          <div className="space-y-3 text-sm">
            {[
              { label: "Max Width", value: "1200px" },
              { label: "Container Padding", value: "24px (1.5rem)" },
              { label: "Section Padding Desktop", value: "80–96px (5–6rem)" },
              { label: "Section Padding Mobile", value: "48px (3rem)" },
              { label: "Card Padding", value: "24px" },
              { label: "Grid Gap", value: "24px" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 py-2 border-b border-[#1a1a1a]">
                <span className="text-[#666] w-56">{item.label}</span>
                <span className="text-white font-mono text-xs bg-[#1a1a1a] px-2 py-1 rounded-[4px]">{item.value}</span>
              </div>
            ))}
          </div>
        </DSSection>
      </div>
    </div>
  );
}

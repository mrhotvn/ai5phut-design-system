"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#f5c518]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7c3aed]/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pt-32 pb-24">
        <div className="max-w-[800px] mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <Badge accent="yellow">
              <Zap size={12} />
              Triển khai AI trong 5 phút
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            AI thực chiến
            <br />
            <span className="gradient-text-yellow">cho doanh nghiệp</span>
            <br />
            của bạn
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[#a0a0a0] leading-relaxed mb-10 max-w-[600px] mx-auto"
          >
            Tư vấn, triển khai, và vận hành hệ thống AI — automation, AI agents,
            chatbot nội bộ — trong thời gian nhanh nhất.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button size="lg" rightIcon={<ArrowRight size={18} />}>
              Bắt đầu miễn phí
            </Button>
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Play size={16} />}
            >
              Xem demo
            </Button>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-[#555]"
          >
            <span>✓ Không cần thẻ tín dụng</span>
            <span className="hidden sm:block w-px h-4 bg-[#2a2a2a]" />
            <span>✓ Setup trong 5 phút</span>
            <span className="hidden sm:block w-px h-4 bg-[#2a2a2a]" />
            <span>✓ Hỗ trợ tiếng Việt</span>
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 relative"
        >
          <div className="relative mx-auto max-w-[900px]">
            {/* Browser mockup */}
            <div className="bg-[#111111] border border-[#2a2a2a] rounded-[12px] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2a2a2a] bg-[#0f0f0f]">
                <div className="w-3 h-3 rounded-full bg-[#c41212]/60" />
                <div className="w-3 h-3 rounded-full bg-[#f5c518]/60" />
                <div className="w-3 h-3 rounded-full bg-[#10b981]/60" />
                <div className="flex-1 mx-4 bg-[#1a1a1a] rounded-[4px] px-3 py-1 text-xs text-[#555]">
                  ai5phut.com/dashboard
                </div>
              </div>
              {/* Dashboard mockup content */}
              <div className="p-6 min-h-[300px] bg-[#0d0d0d]">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "AI Tasks Today", value: "1,284", color: "text-[#f5c518]" },
                    { label: "Automation Runs", value: "342", color: "text-[#a78bfa]" },
                    { label: "Time Saved", value: "48h", color: "text-[#34d399]" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[8px] p-4">
                      <div className={`text-2xl font-bold font-display mb-1 ${stat.color}`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-[#555]">{stat.label}</div>
                    </div>
                  ))}
                </div>
                {/* Activity list */}
                <div className="space-y-2">
                  {[
                    { name: "AI Agent: Xử lý đơn hàng", status: "completed", time: "2 phút trước" },
                    { name: "Automation: Sync CRM → Zalo", status: "running", time: "đang chạy" },
                    { name: "Chatbot: Trả lời khách hàng", status: "completed", time: "5 phút trước" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between bg-[#1a1a1a] border border-[#1f1f1f] rounded-[8px] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            item.status === "running"
                              ? "bg-[#f5c518] animate-pulse"
                              : "bg-[#10b981]"
                          }`}
                        />
                        <span className="text-sm text-[#a0a0a0]">{item.name}</span>
                      </div>
                      <span className="text-xs text-[#555]">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -left-12 top-1/3 hidden lg:block">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[8px] p-4 shadow-xl w-48">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-[#f5c518]/20 flex items-center justify-center">
                    <Zap size={12} className="text-[#f5c518]" />
                  </div>
                  <span className="text-xs font-medium text-white">AI Agent</span>
                </div>
                <p className="text-xs text-[#666]">Vừa xử lý 12 đơn hàng tự động</p>
              </div>
            </div>

            <div className="absolute -right-12 top-1/4 hidden lg:block">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[8px] p-4 shadow-xl w-52">
                <div className="text-2xl font-bold text-[#f5c518] font-display mb-1">98%</div>
                <div className="text-xs text-[#666]">Khách hàng hài lòng</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

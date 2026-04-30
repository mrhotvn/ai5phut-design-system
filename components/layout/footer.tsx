import { Divider } from "@/components/ui/section";

const footerLinks = {
  "Dịch vụ": [
    { label: "AI Agents", href: "#" },
    { label: "Automation", href: "#" },
    { label: "Internal AI", href: "#" },
    { label: "Đào tạo", href: "#" },
  ],
  "Công ty": [
    { label: "Về chúng tôi", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Liên hệ", href: "#" },
    { label: "Careers", href: "#" },
  ],
  "Pháp lý": [
    { label: "Chính sách bảo mật", href: "#" },
    { label: "Điều khoản sử dụng", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1f1f1f]">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-[4px] bg-[#f5c518] flex items-center justify-center">
                <span className="text-black font-bold text-sm">AI</span>
              </div>
              <span className="font-display font-bold text-white text-lg">5 Phút</span>
            </div>
            <p className="text-sm text-[#666] leading-relaxed">
              Applied AI for Real Work.
              <br />
              Triển khai AI thực chiến cho doanh nghiệp.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#666] hover:text-[#a0a0a0] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Divider />

        <div className="flex flex-col md:flex-row items-center justify-between pt-6 gap-4">
          <p className="text-sm text-[#444]">
            © 2024 FiveMinutes AI. All rights reserved.
          </p>
          <p className="text-xs text-[#333]">ai5phut.com</p>
        </div>
      </div>
    </footer>
  );
}

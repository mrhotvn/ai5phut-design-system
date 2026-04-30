import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 5 Phút — Design System",
  description: "Design System chính thức của FiveMinutes AI. Applied AI for Real Work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}

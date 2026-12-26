import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "北京理工大学李泽湘双创特色班", template: "%s | 李泽湘双创特色班" },
  description: "以真实工程实践为特色，支持学生主动探索与多元成长的创新人才培养共同体。",
  openGraph: {
    type: "website",
    siteName: "北京理工大学李泽湘双创特色班",
    title: "北京理工大学李泽湘双创特色班 | 自主卓越，自驱有为。",
    description: "以真实工程实践为特色，支持学生主动探索与多元成长。",
    locale: "zh_CN",
    images: [{ url: "/photos/hero-group.jpg", width: 1200, height: 630, alt: "李泽湘双创特色班同学合影" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="zh-CN" className="h-full antialiased"><body className="flex min-h-full flex-col text-ink"><Navbar />{children}<Footer /></body></html>;
}

import type { Metadata } from "next";
import { Inter, Sarabun } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "XETA Pay - Payment Gateway สำหรับธุรกิจไทย",
  description: "รับเงินจากทั่ว ASEAN ผ่าน PromptPay ทันที - Payment Gateway สำหรับธุรกิจไทย รองรับ Myanmar, Laos, Cambodia, Vietnam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${inter.variable} ${sarabun.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sarabun">{children}</body>
    </html>
  );
}

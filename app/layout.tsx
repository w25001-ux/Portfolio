import type { Metadata } from "next";
import { Noto_Sans_JP, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({ variable: "--font-jp", subsets: ["latin"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  title: "AUNG THI HA | Portfolio",
  description: "デザインとITを学びながら成長を続ける、AUNG THI HAのポートフォリオサイトです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body className={`${noto.variable} ${cormorant.variable}`}>{children}</body></html>;
}

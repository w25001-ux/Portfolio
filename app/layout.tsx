import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({ variable: "--font-jp", subsets: ["latin"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-neon-gamma-92.vercel.app"),
  title: "AUNG THI HA | System Engineer Portfolio",
  description: "システムエンジニアを目指してプログラミングを学ぶ、AUNG THI HAのポートフォリオ。制作作品、スキル、資格、強みを紹介します。",
  keywords: ["AUNG THI HA", "ポートフォリオ", "システムエンジニア", "Java", "Next.js"],
  authors: [{ name: "AUNG THI HA" }],
  creator: "AUNG THI HA",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: "AUNG THI HA Portfolio",
    title: "AUNG THI HA | System Engineer Portfolio",
    description: "システムエンジニアを目指してプログラミングを学ぶ、AUNG THI HAのポートフォリオ。",
    images: [{ url: "/og.png", width: 1728, height: 972, alt: "AUNG THI HA System Engineer Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AUNG THI HA | System Engineer Portfolio",
    description: "システムエンジニアを目指してプログラミングを学ぶ、AUNG THI HAのポートフォリオ。",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#11110f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body className={`${noto.variable} ${cormorant.variable}`}>{children}</body></html>;
}

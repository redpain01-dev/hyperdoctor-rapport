import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_KR } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AudioPlaybackStatus from "@/components/AudioPlaybackStatus";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hyperdoctor Rapport — 진료 영어, 발음부터 통하게",
  description:
    "개원의·전공의·의대생을 위한 마이크 기반 진료 영어 쉐도잉 트레이닝. 이미 아는 표현을 원어민 발음으로 다시 연습하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <AudioPlaybackStatus />
        <Footer />
      </body>
    </html>
  );
}

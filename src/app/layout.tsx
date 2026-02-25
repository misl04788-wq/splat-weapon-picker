import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "SplatPicker - スプラトゥーン3 ブキ診断",
  description: "スプラトゥーン3で最適なブキをAIが提案！得意武器を登録して、ルール・ステージに合った最強のブキを見つけよう。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className={`${geistSans.variable} antialiased bg-slate-950 text-gray-100 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}

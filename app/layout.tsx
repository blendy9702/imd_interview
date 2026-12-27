import type { Metadata, Viewport } from "next";
import { Kirang_Haerang } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

const kirangHaerang = Kirang_Haerang({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-kirang",
});

export const metadata: Metadata = {
  title: "IMD STUDIO | Street Interview",
  description: "IMD STUDIO가 제작하는 패션 잡지를 위한 길거리 패션 인터뷰",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#efe8dc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${kirangHaerang.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">
        <div className="grain" aria-hidden />
        <Analytics />
        {children}
      </body>
    </html>
  );
}

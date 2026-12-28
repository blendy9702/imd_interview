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

const latin = localFont({
  src: [
    {
      path: "./fonts/texgyreheros-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/texgyreheros-regular.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/texgyreheros-bold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/texgyreheros-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-latin",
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
  themeColor: "#f1f1ed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${latin.variable} ${pretendard.variable} ${kirangHaerang.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-ink">
        <Analytics />
        {children}
      </body>
    </html>
  );
}

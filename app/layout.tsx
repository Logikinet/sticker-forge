import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DebugPanel } from "./DebugPanel";
import { MobileDemoMode } from "./MobileDemoMode";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aqualeap.dev/lab/sticker-forge";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sticker Forge · AquaLeap Lab",
    template: "%s · Sticker Forge",
  },
  description:
    "可触摸的 WebGL 贴纸工坊：文字或上传图片生成贴纸，拖拽边缘即可揭起。AquaLeap 实验室 Demo。",
  applicationName: "Sticker Forge",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sticker Forge",
  },
  keywords: [
    "sticker",
    "贴纸",
    "WebGL",
    "AquaLeap",
    "lab",
    "interactive",
    "generator",
  ],
  openGraph: {
    type: "website",
    title: "Sticker Forge · AquaLeap Lab",
    description: "文字或图片生成可揭起的 WebGL 贴纸 — AquaLeap 实验室。",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "STICKER FORGE vinyl sticker peeling from a pale studio surface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sticker Forge · AquaLeap Lab",
    description: "文字或图片生成可揭起的 WebGL 贴纸 — AquaLeap 实验室。",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ecebe7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
      </head>
      <body>
        {children}
        <DebugPanel />
        <MobileDemoMode />
      </body>
    </html>
  );
}

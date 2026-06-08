import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Prompt } from "next/font/google";
import "../styles/globals.css";

const ibm = IBM_Plex_Sans_Thai({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechHub - ช้อปปิ้งอุปกรณ์ไอที คุณภาพสูง ของแท้ 100%",
  description: "ร้านค้าอุปกรณ์ไอทีที่เชื่อถือได้ สินค้าแท้ 100% จัดส่งทั่วไทยภายใน 24 ชม. ผ่อน 0% คืนสินค้าได้ 7 วัน รับประกันศูนย์ไทย",
  keywords: [
    "notebook",
    "laptop",
    "คอมพิวเตอร์",
    "จอภาพ",
    "monitor",
    "เมาส์",
    "mouse",
    "คีย์บอร์ด",
    "keyboard",
    "หูฟัง",
    "headset",
    "เกมมิ่ง",
    "gaming",
    "อุปกรณ์ไอที",
    "IT equipment",
    "MacBook",
    "ASUS",
    "Dell",
    "Samsung",
    "LG",
    "Logitech",
  ],
  authors: [{ name: "TechHub Team" }],
  creator: "TechHub",
  publisher: "TechHub",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://techhub.example.com"),
  openGraph: {
    title: "TechHub - ช้อปปิ้งอุปกรณ์ไอที คุณภาพสูง",
    description: "ร้านค้าอุปกรณ์ไอทีที่เชื่อถือได้ สินค้าแท้ 100% จัดส่งทั่วไทย",
    url: "https://techhub.example.com",
    siteName: "TechHub",
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TechHub - ร้านค้าอุปกรณ์ไอที",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechHub - ช้อปปิ้งอุปกรณ์ไอที คุณภาพสูง",
    description: "ร้านค้าอุปกรณ์ไอทีที่เชื่อถือได้ สินค้าแท้ 100%",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${ibm.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

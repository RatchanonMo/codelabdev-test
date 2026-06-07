import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Prompt } from "next/font/google";
import "../styles/globals.css";

const ibm = IBM_Plex_Sans_Thai({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Klomm - ร้านค้าไอทีครบวงจร | Notebook PC Monitor Accessories",
  description: "Klomm ร้านค้าไอทีครบวงจร ขาย Notebook PC Monitor Keyboard Mouse เกมมิ่ง เครื่องพิมพ์ อุปกรณ์เสริมคอมพิวเตอร์ ประกันศูนย์ไทย จัดส่งทั่วไทย",
  keywords: "Notebook, PC, Monitor, Keyboard, Mouse, Gaming, Computer, คอมพิวเตอร์, โน๊ตบุ๊ค, จอภาพ, เกมมิ่ง",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Klomm - ร้านค้าไอทีครบวงจร",
    description: "ร้านค้าไอทีที่คุณไว้วางใจ สินค้าพร้อมประกันศูนย์ไทย จัดส่งทั่วประเทศ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${ibm.className}  antialiased`}>
        {children}
      </body>
    </html>
  );
}

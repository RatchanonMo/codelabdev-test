"use client";
import Link from "next/link";
import { Separator } from "@heroui/react";
import { motion } from "framer-motion";
import {
  Headphones,
  Package,
  ArrowLeftRight,
  ShieldCheck,
  CreditCard,
  Truck,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      logo: "https://api.iconify.design/simple-icons:facebook.svg",
      href: "#",
    },
    {
      name: "LINE",
      logo: "https://api.iconify.design/simple-icons:line.svg",
      href: "#",
    },
    {
      name: "Instagram",
      logo: "https://api.iconify.design/simple-icons:instagram.svg",
      href: "#",
    },
    {
      name: "TikTok",
      logo: "https://api.iconify.design/simple-icons:tiktok.svg",
      href: "#",
    },
  ];

  const customerService = [
    { name: "ศูนย์ช่วยเหลือ", icon: Headphones, href: "/help" },
    { name: "ติดตามสินค้า", icon: Package, href: "/track-order" },
    { name: "การคืนสินค้า", icon: ArrowLeftRight, href: "/return" },
    { name: "การรับประกัน", icon: ShieldCheck, href: "/warranty" },
  ];

  const about = [
    { name: "เกี่ยวกับ Klomm", href: "/about" },
    { name: "ร่วมงานกับเรา", href: "/careers" },
    { name: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
    { name: "เงื่อนไขการใช้งาน", href: "/terms" },
  ];

  return (
    <footer className="bg-white">
      <div className="lg:max-w-9/12 mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 md:col-span-1 lg:col-span-1"
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo.png"
                alt="Klomm Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold">klomm.</span>
            </Link>
            <p className="text-sm text-gray-600 mb-4">
              ร้านค้าไอทีครบวงจรที่คุณไว้วางใจ
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.div
                  key={social.name}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    href={social.href}
                    className="h-9 w-9 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                  >
                    <img
                      src={social.logo}
                      alt={social.name}
                      className="size-4"
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Headphones className="h-4 w-4" />
              บริการลูกค้า
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {customerService.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground transition-colors flex items-center gap-2 hover:translate-x-1"
                  >
                    {item.icon && <item.icon className="h-3 w-3" />}
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-semibold mb-4">เกี่ยวกับเรา</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {about.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Payment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              ชำระเงิน
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {["Visa", "Master", "JCB", "Prompt", "True", "K"].map((method, i) => (
                <motion.div
                  key={method}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="h-8 bg-white rounded border border-border flex items-center justify-center text-xs font-medium text-gray-600 cursor-pointer"
                >
                  {method}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Shipping */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Truck className="h-4 w-4" />
              จัดส่งโดย
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {["Kerry", "Flash", "J&T", "EMS"].map((shipper, i) => (
                <motion.div
                  key={shipper}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="h-8 bg-white rounded border border-border flex items-center justify-center text-xs font-medium text-gray-600 cursor-pointer"
                >
                  {shipper}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <Separator className="my-8" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600"
        >
          <p>© 2024 Klomm. All rights reserved.</p>
          <p>ติดต่อ: 02-XXX-XXXX | Line: @Klomm | Email: support@klomm.co.th</p>
        </motion.div>
      </div>
    </footer>
  );
}

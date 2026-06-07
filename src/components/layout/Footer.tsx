"use client"
import Link from "next/link";
import { Separator } from "@heroui/react";
import { motion } from "framer-motion";

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: "f", href: "#" },
    { name: "Twitter", icon: "𝕏", href: "#" },
    { name: "LinkedIn", icon: "in", href: "#" },
    { name: "YouTube", icon: "yt", href: "#" },
  ];

  return (
    <footer className="bg-white">
      <div className="max-w-9/12 mx-auto px-4 py-12">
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
            <p className="text-sm text-default-600 mb-4">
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
                    className="h-9 w-9 flex items-center justify-center rounded-full bg-default-200 hover:bg-default-300 transition-colors"
                  >
                    <span className="text-sm">{social.icon}</span>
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
            <h3 className="font-semibold mb-4">บริการลูกค้า</h3>
            <ul className="space-y-2 text-sm text-default-600">
              <li>
                <Link
                  href="/help"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  ศูนย์ช่วยเหลือ
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  ติดตามสินค้า
                </Link>
              </li>
              <li>
                <Link
                  href="/return"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  การคืนสินค้า
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  การรับประกัน
                </Link>
              </li>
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
            <ul className="space-y-2 text-sm text-default-600">
              <li>
                <Link
                  href="/about"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  เกี่ยวกับ Klomm
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  ร่วมงานกับเรา
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  นโยบายความเป็นส่วนตัว
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-foreground transition-colors inline-block hover:translate-x-1"
                >
                  เงื่อนไขการใช้งาน
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Payment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold mb-4">ชำระเงิน</h3>
            <div className="grid grid-cols-3 gap-2">
              {["Visa", "Master", "JCB", "Prompt", "True", "K"].map((method, i) => (
                <motion.div
                  key={method}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="h-8 bg-white rounded border border-border flex items-center justify-center text-xs font-medium text-default-600 cursor-pointer"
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
            <h3 className="font-semibold mb-4">จัดส่งโดย</h3>
            <div className="grid grid-cols-2 gap-2">
              {["Kerry", "Flash", "J&T", "EMS"].map((shipper, i) => (
                <motion.div
                  key={shipper}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="h-8 bg-white rounded border border-border flex items-center justify-center text-xs font-medium text-default-600 cursor-pointer"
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
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-default-600"
        >
          <p>© 2024 Klomm. All rights reserved.</p>
          <p>ติดต่อ: 02-XXX-XXXX | Line: @Klomm | Email: support@klomm.co.th</p>
        </motion.div>
      </div>
    </footer>
  );
}

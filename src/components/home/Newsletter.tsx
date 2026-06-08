"use client";

import { Button, Input, Label, TextField } from "@heroui/react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  return (
    <section id="newsletter" aria-label="สมัครรับจดหมายข่าว" className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="lg:max-w-9/12 px-5 text-center bg-black rounded-4xl mx-auto py-16 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-6"
          >
            <Mail className="size-7 text-white" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            รับข่าวสารและโปรโมชั่นพิเศษ
          </h2>
          <p className="text-white/80 mb-8">
            สมัครรับจดหมายข่าวเพื่อรับส่วนลดพิเศษ และข่าวสารสินค้าใหม่ก่อนใคร
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex-1"
            >
              <TextField isRequired className="w-full">
                <Label className="hidden">Email</Label>
                <Input
                  type="email"
                  placeholder="อีเมลของคุณ"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 text-white placeholder:text-white/50 focus:bg-white/20"
                />
              </TextField>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                type="submit"
                size="lg"
                variant="tertiary"
                className="bg-white text-foreground hover:bg-white/90"
              >
                <Send className="h-4 w-4 mr-1" />
                สมัคร
              </Button>
            </motion.div>
          </form>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-white/60 text-xs mt-4"
          >
            * รับส่วนลด 10% ครั้งแรกเมื่อสมัครสมาชิก
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

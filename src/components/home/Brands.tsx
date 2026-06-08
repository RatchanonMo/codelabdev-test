"use client";

import { brands } from "@/lib/mock-data";
import { motion } from "framer-motion";

export default function Brands() {
  // Duplicate brands array for seamless infinite scroll
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section id="brands" aria-label="แบรนด์ที่เรานำเสนอ" className="py-12 overflow-hidden">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">แบรนด์ที่เรานำเสนอ</h2>
        <p className="text-default-600 text-base md:text-lg">ค้นพบสินค้าจากแบรนด์ชั้นนำระดับโลก</p>
      </div>

      <div className="relative">
        {/* Marquee Container */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-8 md:gap-16"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 20,
                ease: "linear",
              },
            }}
          >
            {duplicatedBrands.map((brand, index) => (
              <motion.div
                key={`${brand.id}-${index}`}
                className="shrink-0 bg-gray-100 h-24 md:w-32 md:h-32 rounded-4xl flex items-center justify-center p-6"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Fade overlays on sides */}
        <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent pointer-events-none" />
      </div>
    </section>
  );
}

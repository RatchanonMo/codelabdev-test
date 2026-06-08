"use client";
import { categories } from "@/lib/mock-data";
import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Categories() {
  // Grid layout: [span, order]
  const layout = [
    { id: 0, span: 2 }, // Notebook
    { id: 1, span: 1 }, // PC
    { id: 2, span: 1 }, // Monitor
    { id: 3, span: 1 }, // Keyboard
    { id: 4, span: 2 }, // Gaming
    { id: 5, span: 1 }, // Mouse
    { id: 6, span: 2 }, // Headset
    { id: 7, span: 2 }, // Accessories
  ];

  return (
    <section id="categories" aria-label="หมวดหมู่สินค้า" className="py-20">
      <div className="lg:max-w-9/12 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-4xl font-bold">หมวดหมู่สินค้า</h2>
          <Link
            href="/blog"
            className="text-sm font-medium text-primary hover:text-primary-600 transition-colors flex items-center gap-1 group"
          >
            ดูทั้งหมด
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {layout.map(({ id, span }, index) => {
            const category = categories[id];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  href={`/category/${category.slug}`}
                  className={span === 2 ? "col-span-2" : ""}
                >
                  <Card className="group p-0 rounded-3xl flex bg-gray-100 h-full flex-col shadow-none gap-2 transition-all duration-300 hover:-translate-y-2 min-h-60">
                    <Card.Title className="absolute top-5 lg:top-10 left-5 lg:left-10 z-10 group-hover:scale-110 transition-transform duration-300">
                      <p className="text-lg lg:text-2xl font-semibold text-foreground ">
                        {category.name}
                      </p>
                      <Chip className="bg-foreground text-white">
                        {category.amount} สินค้า
                      </Chip>
                    </Card.Title>

                    <img
                      alt={category.name}
                      aria-hidden="true"
                      className="h-full w-full object-cover rounded-3xl group-hover:scale-105 transition-transform duration-500"
                      src={category.image}
                    />
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

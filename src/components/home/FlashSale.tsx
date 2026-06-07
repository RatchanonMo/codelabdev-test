"use client";

import { products } from "@/lib/mock-data";
import { Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 23,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds === 0) {
          if (minutes === 0) {
            if (hours === 0) {
              return prev;
            }
            hours--;
            minutes = 59;
          } else {
            minutes--;
          }
          seconds = 59;
        } else {
          seconds--;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashSaleProducts = products
    .filter((p) => p.badge === "sale")
    .slice(0, 3);

  const formatTime = (value: number) => value.toString().padStart(2, "0");

  return (
    <section className="max-w-11/12 mx-auto rounded-4xl py-10 px-20 bg-neutral-900">
      <div className="">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
          <div className="space-y-2">
            <h2 className="text-5xl font-black text-white tracking-tight">
              ⚡ แฟลชเซล
            </h2>
            <p className="text-lg text-white/80">
              ลดราคาพิเศษเพียงชั่วคราว • สินค้ามีจำนวนจำกัด
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Countdown */}
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-3 border-2 border-white/30 shadow-xl">
              <Clock className="h-6 w-6 text-white" strokeWidth={2.5} />
              <div className="flex gap-2">
                {[
                  { value: timeLeft.hours, label: "ชม." },
                  { value: timeLeft.minutes, label: "น." },
                  { value: timeLeft.seconds, label: "วิ." },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="bg-white/30 backdrop-blur-sm rounded-lg min-w-[60px] py-2 px-3 text-center">
                      <span className="text-3xl font-black text-white font-mono">
                        {formatTime(item.value)}
                      </span>
                    </div>
                    <span className="text-[10px] text-white/70 mt-1 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/flash-sale"
              className="group relative inline-flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-all hover:scale-105 shadow-lg"
            >
              ดูทั้งหมด
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

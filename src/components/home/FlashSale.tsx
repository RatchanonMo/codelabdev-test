"use client";

import { products } from "@/lib/mock-data";
import { Clock, Bolt } from "lucide-react";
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
    <section className="max-w-11/12 mx-auto rounded-4xl p-20 bg-neutral-900">
      <div>
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
              <Bolt className="h-6 w-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-white">
                แฟลชเซล
              </h2>
              <p className="text-sm text-white/60">
                ลดราคาพิเศษเพียงชั่วคราว • สินค้ามีจำนวนจำกัด
              </p>
            </div>
          </div>

          {/* Minimal Timer */}
          <div className="flex items-center gap-2 text-white">
            <Clock className="h-4 w-4" />
            <span className="font-mono text-sm">
              {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
            </span>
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

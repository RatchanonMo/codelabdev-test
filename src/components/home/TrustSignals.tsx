"use client";

import { Shield, Truck, CreditCard, RotateCw } from "lucide-react";

const trustSignals = [
  {
    id: "1",
    title: "ของแท้ 100%",
    description: "รับประกันสินค้าแท้",
    icon: Shield,
  },
  {
    id: "2",
    title: "ส่งภายใน 24 ชม.",
    description: "จัดส่งรวดเร็วทั่วไทย",
    icon: Truck,
  },
  {
    id: "3",
    title: "ผ่อน 0%",
    description: "ผ่อนชำระสบายๆ",
    icon: CreditCard,
  },
  {
    id: "4",
    title: "คืนสินค้าได้ 7 วัน",
    description: "ไม่พอใจคืนได้",
    icon: RotateCw,
  },
];

export function TrustSignals() {
  return (
    <section className="bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {trustSignals.map((signal) => (
            <div
              key={signal.id}
              className="flex items-center gap-3 md:gap-4"
            >
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full shrink-0">
                <signal.icon className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm md:text-base text-foreground">
                  {signal.title}
                </p>
                <p className="text-xs text-default-600 hidden md:block">
                  {signal.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Truck, CreditCard, RotateCw, ShieldCheck } from "lucide-react";

const trustSignals = [
  {
    id: "1",
    title: "ของแท้ 100%",
    description: "รับประกันสินค้าแท้",
    icon: ShieldCheck,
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
    <section id="trust" aria-label="ความน่าเชื่อถือ" className="py-12 bg-white border-y border-gray-200">
      <div className="lg:max-w-9/12 mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustSignals.map((signal) => (
            <div key={signal.id} className="flex flex-col items-center text-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <signal.icon className="size-7 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-base text-foreground">
                  {signal.title}
                </p>
                <p className="text-sm text-default-500 mt-1">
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

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, Button, Badge, ProgressBar } from "@heroui/react";
import { Clock, ShoppingCart, Eye } from "lucide-react";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 23, seconds: 45 });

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

  const flashSaleProducts = products.filter(p => p.badge === "sale").slice(0, 4);

  const formatTime = (value: number) => value.toString().padStart(2, "0");

  return (
    <section className="py-12 bg-foreground">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold text-white">⚡ Flash Sale</h2>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Clock className="h-5 w-5 text-white" />
              <div className="flex gap-2 text-white font-mono font-bold">
                <span className="bg-white/30 px-2 py-1 rounded">{formatTime(timeLeft.hours)}</span>
                <span>:</span>
                <span className="bg-white/30 px-2 py-1 rounded">{formatTime(timeLeft.minutes)}</span>
                <span>:</span>
                <span className="bg-white/30 px-2 py-1 rounded">{formatTime(timeLeft.seconds)}</span>
              </div>
            </div>
          </div>
          <Link href="/flash-sale" className="text-white hover:text-white/80 transition-colors">
            ดูทั้งหมด →
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {flashSaleProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="block">
              <Card className="border-0 overflow-hidden group">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge
                    color="danger"
                    className="absolute top-2 left-2 text-sm font-bold"
                  >
                    -{product.discount}%
                  </Badge>
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/60 to-transparent p-3">
                    <div className="flex items-center gap-2 text-white text-xs">
                      <Eye className="h-3 w-3" />
                      <span>{Math.floor(Math.random() * 100) + 50} กำลังดู</span>
                    </div>
                  </div>
                </div>
                <Card.Content className="p-4 bg-white">
                  <Card.Title className="font-medium text-sm line-clamp-2 mb-2 min-h-10">
                    {product.name}
                  </Card.Title>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-danger-600">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-sm text-default-400 line-through">
                      {formatPrice(product.originalPrice!)}
                    </span>
                  </div>
                  <ProgressBar
                    value={(product.stock / 50) * 100}
                    color="warning"
                    size="sm"
                    className="mb-2"
                  >
                    <ProgressBar.Track>
                      <ProgressBar.Fill />
                    </ProgressBar.Track>
                  </ProgressBar>
                  <p className="text-xs text-default-500">
                    เหลือเพียง {product.stock} ชิ้น
                  </p>
                  <Button
                    size="sm"
                    variant="danger"
                    className="w-full mt-3 font-medium"
                    onPress={() => {
                      console.log("Add to cart:", product.id);
                    }}
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    หยิบใส่ตะกร้า
                  </Button>
                </Card.Content>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

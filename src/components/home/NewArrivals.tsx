import { products } from "@/lib/mock-data";
import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { ArrowRight } from "lucide-react";

export function NewArrivals() {
  const newArrivals = products.filter((p) => p.badge === "new");

  return (
    <section className="py-20">
      <div className="max-w-9/12 mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold">✨ สินค้ามาใหม่</h2>
            <p className="text-base text-default-500 mt-1">
              สินค้าใหม่ล่าสุดที่นี่ก่อนใคร
            </p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-primary hover:text-primary-600 transition-colors flex items-center gap-1 group"
          >
            ดูทั้งหมด
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

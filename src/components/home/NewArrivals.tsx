import Link from "next/link";
import { products } from "@/lib/mock-data";
import { ProductCard } from "./ProductCard";

export function NewArrivals() {
  const newArrivals = products.filter(p => p.badge === "new");

  return (
    <section className="py-12">
      <div className="max-w-9/12 mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold">✨ สินค้ามาใหม่</h2>
            <p className="text-base text-default-500 mt-1">สินค้าใหม่ล่าสุดที่นี่ก่อนใคร</p>
          </div>
          <Link
            href="/new-arrivals"
            className="text-sm font-medium text-primary hover:text-primary-600 transition-colors"
          >
            ดูทั้งหมด →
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

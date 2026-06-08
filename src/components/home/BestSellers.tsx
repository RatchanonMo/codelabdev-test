import { products } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "./ProductCard";

export function BestSellers() {
  const bestSellers = products.filter((p) => p.badge === "best-seller");

  return (
    <section className="py-20 bg-default-50">
      <div className="max-w-9/12 mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold">🔥 สินค้าขายดี</h2>
            <p className="text-base text-default-500 mt-1">
              สินค้าที่ได้รับความนิยมสูงสุด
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

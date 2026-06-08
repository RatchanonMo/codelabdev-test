import { products } from "@/lib/mock-data";
import { ArrowRight, Flame } from "lucide-react";
import { ProductCard } from "./ProductCard";

export function BestSellers() {
  const bestSellers = products.filter((p) => p.badge === "best-seller");

  return (
    <section id="bestsellers" aria-label="สินค้าขายดี" className="py-12 bg-default-50">
      <div className="lg:max-w-9/12 mx-auto px-4">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <Flame className="size-7 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold">สินค้าขายดี</h2>
              <p className="text-base text-default-500 mt-1">
                สินค้าที่ได้รับความนิยมสูงสุด
              </p>
            </div>
          </div>
          <div className="text-sm font-medium text-primary flex items-center gap-1 group cursor-not-allowed opacity-50">
            ดูทั้งหมด
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

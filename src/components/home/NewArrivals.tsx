import { products } from "@/lib/mock-data";
import { ProductCard } from "./ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

export function NewArrivals() {
  const newArrivals = products.filter((p) => p.badge === "new");

  return (
    <section id="new-arrivals" aria-label="สินค้ามาใหม่" className="py-12">
      <div className="lg:max-w-9/12 mx-auto px-4">
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <Sparkles className="size-7 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold">สินค้ามาใหม่</h2>
              <p className="text-base text-default-500 mt-1">
                สินค้าใหม่ล่าสุดที่นี่ก่อนใคร
              </p>
            </div>
          </div>
          <div className="text-sm font-medium text-primary flex items-center gap-1 group cursor-not-allowed opacity-50">
            ดูทั้งหมด
            <ArrowRight className="h-4 w-4" />
          </div>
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

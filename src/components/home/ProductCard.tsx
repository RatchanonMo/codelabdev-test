"use client";
import { Product } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Button, Card, Chip } from "@heroui/react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Link href={`/product/${product.id}`} className="space-y-3 block">
        <Card className="bg-neutral-100 shadow-none overflow-hidden group transition-all duration-300 hover:-translate-y-2 ">
          <div className="relative overflow-hidden bg-default-100 ">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {product.badge === "new" && (
                <Chip className="text-xs font-semibold bg-yellow-500 text-white">
                  มาใหม่
                </Chip>
              )}
              {product.badge === "best-seller" && (
                <Chip className="text-xs font-semibold bg-blue-500 text-white">
                  ขายดี
                </Chip>
              )}
              {product.discount && (
                <Chip className="text-xs font-semibold bg-rose-500 text-white">
                  -{product.discount}%
                </Chip>
              )}
            </div>

            {/* Wishlist Button */}
            <motion.button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsWishlisted(!isWishlisted);
                console.log("Add to wishlist:", product.id);
              }}
              className="absolute top-3 right-3 size-10 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md z-10"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
            >
              <Heart
                className={`h-5 w-5 transition-colors duration-300 ${
                  isWishlisted ? "fill-danger-500 text-danger-500" : "text-default-600"
                }`}
              />
            </motion.button>

          </div>
        </Card>

        <div className="flex justify-between items-start gap-3">
          <div className="flex-1">
            <p className="text-base font-medium text-foreground line-clamp-2">
              {product.name}
            </p>
            {/* Price */}
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-lg font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-default-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button isIconOnly size="lg" className="bg-foreground text-white rounded-full size-12">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}

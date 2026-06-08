"use client";
import { Product } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Button, Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";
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
      <div className="space-y-3">
        <Card className="bg-gray-100 shadow-none overflow-hidden group transition-all duration-300 hover:-translate-y-2">
          <div className="relative overflow-hidden bg-default-100">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />

            {/* Badges */}
            <div className="absolute top-1 left-1 lg:top-3 lg:left-3 flex gap-2">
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
              onClick={() => {
                setIsWishlisted(!isWishlisted);
                console.log("Add to wishlist:", product.id);
              }}
              className="absolute top-1 right-1 lg:top-3 lg:right-3 size-10 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md z-10"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
            >
              <Heart
                className={`h-5 w-5 transition-colors duration-300 ${
                  isWishlisted
                    ? "fill-rose-500 text-rose-500"
                    : "text-foreground"
                }`}
              />
            </motion.button>
          </div>
        </Card>

        <div className="flex justify-between items-start gap-3">
          <div className="flex-1">
            <p className="text-base font-medium  line-clamp-2">
              {product.name}
            </p>
            {/* Price */}
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-lg font-bold ">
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
            <Button
              isIconOnly
              size="lg"
              className="bg-foreground text-white rounded-full size-9 md:size-12"
            >
              <ShoppingCart className="size-3 lg:size-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

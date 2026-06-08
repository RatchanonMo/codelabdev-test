"use client";

import { reviews } from "@/lib/mock-data";
import { Avatar, Card } from "@heroui/react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function CustomerReviews() {
  return (
    <section id="reviews" aria-label="รีวิวลูกค้า" className="py-20 md:py-24 bg-white">
      <div className="lg:max-w-9/12 mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            รีวิวจากลูกค้าจริง
          </h2>
          <p className="text-base md:text-lg text-default-600">
            เสียงจากลูกค้าที่ไว้วางใจเรา
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="p-6 md:p-8 bg-gray-50 hover:bg-gray-100 transition-colors duration-150 rounded-3xl shadow-none h-full flex flex-col cursor-default">
                {/* Review Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <Avatar.Fallback className="bg-primary-100 text-primary-600 font-semibold">
                        {review.user.charAt(0)}
                      </Avatar.Fallback>
                    </Avatar>
                    <div>
                      <Card.Title className="text-base font-semibold">
                        {review.user}
                      </Card.Title>
                      <Card.Description className="text-xs text-default-500">
                        {review.date}
                      </Card.Description>
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <Card.Content className="text-base md:text-base text-default-700 mb-6 flex-1">
                  {review.content}
                </Card.Content>

                {/* Reviewed Product */}
                <motion.div
                  className="flex items-center gap-3 pt-4 border-t border-default-200"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src={review.image}
                    alt={review.product}
                    className="w-16 h-16 object-cover rounded-xl"
                  />
                  <Card.Description className="text-sm text-default-600 line-clamp-2">
                    {review.product}
                  </Card.Description>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

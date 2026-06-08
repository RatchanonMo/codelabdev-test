"use client";

import { blogPosts } from "@/lib/mock-data";
import { Card, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";

export function BlogSection() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured).slice(0, 3);

  return (
    <section id="blog" aria-label="บทความแนะนำ" className="py-20 bg-default-50">
      <div className="lg:max-w-9/12 mx-auto px-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
              <BookOpen className="size-7 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold">บทความ</h2>
              <p className="text-base text-default-500 mt-1">
                บทความและไกด์สำหรับคุณ
              </p>
            </div>
          </div>
          <div className="text-sm font-medium text-primary flex items-center gap-1 group cursor-not-allowed opacity-50">
            ดูทั้งหมด
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Post - Spans 2 columns */}
          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-2 lg:col-span-2"
            >
              <div className="block h-full">
                <Card className="h-full shadow-none bg-gray-50">
                  <div className="md:flex h-full">
                    {/* Image */}
                    <div className="md:w-2/3 relative aspect-4/3 md:aspect-video overflow-hidden">
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover rounded-3xl"
                      />
                      <div className="absolute top-4 left-4 z-10">
                        <Chip className="bg-foreground text-white" size="lg">
                          แนะนำ
                        </Chip>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="md:w-1/2 p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-3 text-xs text-default-500 mb-3">
                        <Chip variant="soft">{featuredPost.category}</Chip>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {featuredPost.date}
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-2 line-clamp-2">
                        {featuredPost.title}
                      </h3>

                      <p className="text-sm text-default-600 mb-4 line-clamp-2">
                        {featuredPost.excerpt}
                      </p>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs text-default-500">
                          {featuredPost.author}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-default-500">
                          <Clock className="h-3 w-3" />
                          {featuredPost.readTime}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {/* Regular Posts */}
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="block h-full">
                <Card className="h-full shadow-none bg-gray-50">
                  {/* Image */}
                  <div className="relative aspect-4/3 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover rounded-3xl"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <Chip className="bg-foreground text-white" size="lg">
                        {post.category}
                      </Chip>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-default-500 mb-2">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-default-600 mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-1 text-xs text-default-500">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

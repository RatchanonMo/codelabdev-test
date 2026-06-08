"use client";

import { Badge, Button, Dropdown, Input, TextField } from "@heroui/react";
import { motion } from "framer-motion";
import { Heart, Menu, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);
  const [wishlistCount] = useState(5);

  const navItems = [
    { name: "Notebook", href: "/notebooks" },
    { name: "PC", href: "/pcs" },
    { name: "Monitor", href: "/monitors" },
    { name: "Keyboard", href: "/keyboards" },
    { name: "Mouse", href: "/mice" },
    { name: "Gaming", href: "/gaming" },
    { name: "Accessories", href: "/accessories" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="sticky w-3/4 md:w-1/2 mx-auto top-5 rounded-3xl z-50 bg-white shadow-md"
    >
      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/images/logo.png"
                alt="Klomm Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold text-foreground">klomm.</span>
            </Link>
          </motion.div>

          {/* Search Bar */}
          <div className="hidden flex-1 max-w-2xl md:block">
            <TextField className="w-full">
              <Input
                placeholder="ค้นหาสินค้า เช่น MacBook, Gaming Mouse..."
                variant="secondary"
                className="bg-gray-100"
              />
            </TextField>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              isIconOnly
              variant="ghost"
              size="lg"
              className="md:hidden"
              onPress={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>

            <Badge.Anchor className="hidden md:block">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button isIconOnly variant="ghost" size="lg">
                  <Heart className="h-5 w-5" />
                </Button>
              </motion.div>
              <Badge color="danger" size="sm">
                {wishlistCount}
              </Badge>
            </Badge.Anchor>

            <Badge.Anchor>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="hidden md:block" isIconOnly variant="ghost" size="lg">
                  <ShoppingCart className="h-5 w-5" />
                </Button>
              </motion.div>
              <Badge color="danger" size="sm">
                {cartCount}
              </Badge>
            </Badge.Anchor>

            <Dropdown >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="hidden md:block" isIconOnly variant="ghost" size="lg">
                  <User className="h-5 w-5" />
                </Button>
              </motion.div>
            </Dropdown>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="pb-4 md:hidden">
          <TextField className="w-full">
            <Input
              placeholder="ค้นหาสินค้า..."
              variant="secondary"
              className="bg-gray-100 "
            />
          </TextField>
        </div>
      </div>
    </motion.header>
  );
}

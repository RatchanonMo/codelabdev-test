// Mock Data for TechHub E-Commerce Homepage

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  sold: number;
  badge?: "new" | "best-seller" | "sale";
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  image: string;
  slug: string;
}

export const categories: Category[] = [
  { id: "1", name: "โน๊ตบุ๊ค", nameEn: "Notebook", icon: "💻", image: "/images/categories/test.png", slug: "notebooks" },
  { id: "2", name: "คอมพิวเตอร์", nameEn: "PC", icon: "🖥️", image: "/images/categories/pc.png", slug: "pcs" },
  { id: "3", name: "จอภาพ", nameEn: "Monitor", icon: "📺", image: "/images/categories/monitor.png", slug: "monitors" },
  { id: "4", name: "เมาส์", nameEn: "Mouse", icon: "🖱️", image: "/images/categories/mouse.png", slug: "mice" },
  { id: "5", name: "คีย์บอร์ด", nameEn: "Keyboard", icon: "⌨️", image: "/images/categories/keyboard.png", slug: "keyboards" },
  { id: "6", name: "หูฟัง", nameEn: "Headset", icon: "🎧", image: "/images/categories/headset.png", slug: "headsets" },
  { id: "7", name: "เกมมิ่ง", nameEn: "Gaming", icon: "🎮", image: "/images/categories/gaming.png", slug: "gaming" },
  { id: "8", name: "อื่นๆ", nameEn: "Accessories", icon: "🔌", image: "/images/categories/speaker.png", slug: "accessories" },
];

export const products: Product[] = [
  // Flash Sale Products
  {
    id: "fs1",
    name: "MacBook Air M3 13\" 8GB/256GB",
    brand: "Apple",
    price: 36900,
    originalPrice: 42900,
    discount: 14,
    image: "/images/categories/macbook.png",
    category: "notebooks",
    rating: 4.9,
    reviews: 256,
    sold: 1234,
    badge: "sale",
    stock: 8,
  },
  {
    id: "fs2",
    name: "ASUS ROG Strix G16 (2024)",
    brand: "ASUS",
    price: 42900,
    originalPrice: 54900,
    discount: 22,
    image: "/images/categories/macbook.png",
    category: "notebooks",
    rating: 4.8,
    reviews: 189,
    sold: 856,
    badge: "sale",
    stock: 5,
  },
  {
    id: "fs3",
    name: "Samsung Odyssey OLED G9",
    brand: "Samsung",
    price: 39900,
    originalPrice: 49900,
    discount: 20,
    image: "/images/categories/macbook.png",
    category: "monitors",
    rating: 4.9,
    reviews: 145,
    sold: 423,
    badge: "sale",
    stock: 12,
  },
  {
    id: "fs4",
    name: "Logitech MX Master 3S",
    brand: "Logitech",
    price: 3290,
    originalPrice: 3990,
    discount: 18,
    image: "/images/categories/macbook.png",
    category: "mice",
    rating: 4.9,
    reviews: 1247,
    sold: 3421,
    badge: "sale",
    stock: 45,
  },
  // Best Sellers
  {
    id: "bs1",
    name: "MacBook Pro 14\" M3 Pro",
    brand: "Apple",
    price: 59900,
    image: "/images/categories/macbook.png",
    category: "notebooks",
    rating: 5.0,
    reviews: 892,
    sold: 5672,
    badge: "best-seller",
    stock: 23,
  },
  {
    id: "bs2",
    name: "LG UltraGear 27\" 165Hz Gaming Monitor",
    brand: "LG",
    price: 8900,
    image: "/images/products/lg-monitor.png",
    category: "monitors",
    rating: 4.8,
    reviews: 1456,
    sold: 8923,
    badge: "best-seller",
    stock: 67,
  },
  {
    id: "bs3",
    name: "Keychron K2 Pro Wireless Keyboard",
    brand: "Keychron",
    price: 4590,
    image: "/images/products/keychron.png",
    category: "keyboards",
    rating: 4.7,
    reviews: 678,
    sold: 3456,
    badge: "best-seller",
    stock: 89,
  },
  {
    id: "bs4",
    name: "Sony WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    price: 12900,
    image: "/images/products/sony.png",
    category: "headsets",
    rating: 4.9,
    reviews: 2341,
    sold: 6789,
    badge: "best-seller",
    stock: 34,
  },
  // New Arrivals
  {
    id: "na1",
    name: "MacBook Pro 16\" M4 Max",
    brand: "Apple",
    price: 129000,
    image: "/images/products/macbook-m4.png",
    category: "notebooks",
    rating: 5.0,
    reviews: 45,
    sold: 123,
    badge: "new",
    stock: 8,
  },
  {
    id: "na2",
    name: "Dell Alienware m18 R2",
    brand: "Dell",
    price: 89900,
    image: "/images/products/alienware.png",
    category: "notebooks",
    rating: 4.9,
    reviews: 67,
    sold: 189,
    badge: "new",
    stock: 12,
  },
  {
    id: "na3",
    name: "Qwertykeys QK65 Mk3",
    brand: "Qwertykeys",
    price: 7990,
    image: "/images/products/qk65.png",
    category: "keyboards",
    rating: 4.8,
    reviews: 89,
    sold: 234,
    badge: "new",
    stock: 45,
  },
  {
    id: "na4",
    name: "Logitech G PRO X SUPERLIGHT 2",
    brand: "Logitech",
    price: 4290,
    image: "/images/products/logitech-superlight.png",
    category: "mice",
    rating: 4.9,
    reviews: 234,
    sold: 567,
    badge: "new",
    stock: 67,
  },
];

export const brands = [
  { id: "1", name: "Apple", logo: "/images/brands/apple.png" },
  { id: "2", name: "ASUS", logo: "/images/brands/asus.png" },
  { id: "3", name: "Dell", logo: "/images/brands/dell.png" },
  { id: "4", name: "Samsung", logo: "/images/brands/samsung.png" },
  { id: "5", name: "LG", logo: "/images/brands/lg.png" },
  { id: "6", name: "Logitech", logo: "/images/brands/logitech.png" },
  { id: "7", name: "Razer", logo: "/images/brands/razer.png" },
  { id: "8", name: "Corsair", logo: "/images/brands/corsair.png" },
];

export const trustSignals = [
  {
    id: "1",
    title: "ประกันศูนย์ไทย",
    description: "สินค้าพร้อมประกันศูนย์ไทยทุกชิ้น",
    icon: "🛡️",
  },
  {
    id: "2",
    title: "จัดส่งทั่วไทย",
    description: "ฟรีค่าจัดส่ง เมื่อซื้อครบ 3,000 บาท",
    icon: "🚚",
  },
  {
    id: "3",
    title: "รับประกันราคา",
    description: "รับประกันราคาดีที่สุด 30 วัน",
    icon: "💰",
  },
  {
    id: "4",
    title: "รีวิวจริง",
    description: "รีวิวจากลูกค้าจริงทุกรายการ",
    icon: "⭐",
  },
];

export const heroBanners = [
  {
    id: "1",
    title: "MacBook M4 Series",
    subtitle: "ประสิทธิภาพระดับตำนาน",
    description: "เปิดตัวครั้งแรกในไทย พร้อมโปรโมชั่นพิเศษ",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200",
    cta: "ดูรายละเอียด",
    link: "/promotions/macbook-m4",
  },
  {
    id: "2",
    title: "Gaming Setup Complete",
    subtitle: "จัดเซ็ตเกมมิ่งครบเซ็ต",
    description: "เริ่มต้นเพียง 25,000 บาท พร้อมจัดส่งฟรี",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200",
    cta: "เริ่มเลย",
    link: "/promotions/gaming-setup",
  },
  {
    id: "3",
    title: "Work from Home",
    subtitle: "อุปกรณ์ WFH ครบวงจร",
    description: "เลือกซื้ออุปกรณ์ทำงานที่บ้าน ราคาพิเศษ",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200",
    cta: "ช้อปเลย",
    link: "/promotions/wfh",
  },
];

export const reviews = [
  {
    id: "1",
    user: "สมชาย วิริยะ",
    product: "MacBook Pro 14\" M3 Pro",
    rating: 5,
    content: "ส่งไวมาก สินค้าใหม่ ประกันศูนย์ไทย ราคาดีมากครับ",
    image: "/images/products/macbook-m4.png",
    date: "2 วันที่แล้ว",
  },
  {
    id: "2",
    user: "วิภาดา จงใจ",
    product: "Samsung Odyssey OLED G9",
    rating: 5,
    content: "จอสวยมาก ใช้เล่นเกมลื่นไหล แนะนำเลยค่ะ",
    image: "/images/products/lg-monitor.png",
    date: "5 วันที่แล้ว",
  },
  {
    id: "3",
    user: "นิติ กิจการ",
    product: "ASUS ROG Strix G16",
    rating: 4,
    content: "เครื่องแรง ใช้งานลื่นไหล แต่ราคานิดหน่อย",
    image: "/images/products/alienware.png",
    date: "1 สัปดาห์ที่แล้ว",
  },
];

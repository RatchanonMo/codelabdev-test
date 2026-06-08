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
  amount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "โน๊ตบุ๊ค",
    nameEn: "Notebook",
    icon: "💻",
    image: "/images/categories/test.png",
    slug: "notebooks",
    amount: 129,
  },
  {
    id: "2",
    name: "คอมพิวเตอร์",
    nameEn: "PC",
    icon: "🖥️",
    image: "/images/categories/pc.png",
    slug: "pcs",
    amount: 89,
  },
  {
    id: "3",
    name: "จอภาพ",
    nameEn: "Monitor",
    icon: "📺",
    image: "/images/categories/monitor.png",
    slug: "monitors",
    amount: 156,
  },
  {
    id: "4",
    name: "เมาส์",
    nameEn: "Mouse",
    icon: "🖱️",
    image: "/images/categories/mouse.png",
    slug: "mice",
    amount: 200,
  },
  {
    id: "5",
    name: "คีย์บอร์ด",
    nameEn: "Keyboard",
    icon: "⌨️",
    image: "/images/categories/keyboard.png",
    slug: "keyboards",
    amount: 150,
  },
  {
    id: "6",
    name: "หูฟัง",
    nameEn: "Headset",
    icon: "🎧",
    image: "/images/categories/headset.png",
    slug: "headsets",
    amount: 180,
  },
  {
    id: "7",
    name: "เกมมิ่ง",
    nameEn: "Gaming",
    icon: "🎮",
    image: "/images/categories/gaming.png",
    slug: "gaming",
    amount: 95,
  },
  {
    id: "8",
    name: "อื่นๆ",
    nameEn: "Accessories",
    icon: "🔌",
    image: "/images/categories/speaker.png",
    slug: "accessories",
    amount: 120,
  },
];

export const products: Product[] = [
  // Flash Sale Products
  {
    id: "fs1",
    name: 'MacBook Air M3 13" 8GB/256GB',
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
    image: "/images/products/alienware.png",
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
    image: "/images/products/lg-monitor.png",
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
    name: 'MacBook Pro 14" M3 Pro',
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
    name: 'LG UltraGear 27" 165Hz Gaming Monitor',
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
    name: 'MacBook Pro 16" M4 Max',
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
  {
    id: "1",
    name: "Apple",
    logo: "https://api.iconify.design/simple-icons:apple.svg",
  },
  {
    id: "2",
    name: "ASUS",
    logo: "https://api.iconify.design/simple-icons:asus.svg",
  },
  {
    id: "3",
    name: "Dell",
    logo: "https://api.iconify.design/simple-icons:dell.svg",
  },
  {
    id: "4",
    name: "Samsung",
    logo: "https://api.iconify.design/simple-icons:samsung.svg",
  },
  {
    id: "5",
    name: "LG",
    logo: "https://api.iconify.design/simple-icons:lg.svg",
  },
  {
    id: "6",
    name: "Logitech",
    logo: "https://api.iconify.design/simple-icons:logitech.svg",
  },
  {
    id: "7",
    name: "Razer",
    logo: "https://api.iconify.design/simple-icons:razer.svg",
  },
  {
    id: "8",
    name: "Corsair",
    logo: "https://api.iconify.design/simple-icons:corsair.svg",
  },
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
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200",
    cta: "ดูรายละเอียด",
    link: "/promotions/macbook-m4",
  },
  {
    id: "2",
    title: "Gaming Setup Complete",
    subtitle: "จัดเซ็ตเกมมิ่งครบเซ็ต",
    description: "เริ่มต้นเพียง 25,000 บาท พร้อมจัดส่งฟรี",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200",
    cta: "เริ่มเลย",
    link: "/promotions/gaming-setup",
  },
  {
    id: "3",
    title: "Work from Home",
    subtitle: "อุปกรณ์ WFH ครบวงจร",
    description: "เลือกซื้ออุปกรณ์ทำงานที่บ้าน ราคาพิเศษ",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1200",
    cta: "ช้อปเลย",
    link: "/promotions/wfh",
  },
];

export const reviews = [
  {
    id: "1",
    user: "สมชาย วิริยะ",
    product: 'MacBook Pro 14" M3 Pro',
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

export interface BlogPost {
  id: string;
  title: string;
  titleEn: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "MacBook M4 Max รุ่นใหม่ ประสิทธิภาพระดับตำนาน",
    titleEn: "New MacBook M4 Max: Legendary Performance",
    excerpt:
      "ทบทวนประสิทธิภาพของ MacBook M4 Max รุ่นล่าสุดที่มาพร้อมชิพประมวลผลรุ่นใหม่...",
    content: "",
    author: "ทีมงาน TechHub",
    date: "15 ม.ค. 2026",
    readTime: "8 นาที",
    category: "รีวิว",
    image:
      "https://www.macthai.com/wp-content/uploads/2025/10/A18-Pro-MacBook-Thumb.jpg",
    featured: true,
  },
  {
    id: "2",
    title: "จัดเซ็ตเกมมิ่ง 2026 เริ่มต้นเท่าไหร่ดี?",
    titleEn: "Gaming Setup 2026: How to Start?",
    excerpt:
      "แนะนำการจัดเซ็ตเกมมิ่งสำหรับมือใหม่ ด้วยงบที่เหมาะสมเพื่อประสิทธิภาพสูงสุด...",
    content: "",
    author: "ทีมงาน TechHub",
    date: "10 ม.ค. 2026",
    readTime: "6 นาที",
    category: "ไกด์",
    image: "https://i.ytimg.com/vi/DuU7cXUuDxY/maxresdefault.jpg",
    featured: false,
  },
  {
    id: "3",
    title: "เปรียบเทียบจอ Gaming 60Hz vs 144Hz",
    titleEn: "60Hz vs 144Hz Gaming Monitor Comparison",
    excerpt:
      "ควรเลือกจอภาพ 60Hz หรือ 144Hz? มาดูความแตกต่างและประโยชน์ในแต่ละสถานการณ์...",
    content: "",
    author: "ทีมงาน TechHub",
    date: "5 ม.ค. 2026",
    readTime: "5 นาที",
    category: "เปรียบเทียบ",
    image:
      "https://scontent.fbkk28-1.fna.fbcdn.net/v/t39.30808-6/480310755_4082255508654624_521465280078956127_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF_n6PLGydVtDsBvcNyZEr30yOU16W9LIzTI5TXpb0sjAWSfnwgF8kp0x_SsfrqhDntbhfY85siFYpuiaGBGs84&_nc_ohc=ng0_0DxYyioQ7kNvwH2O5Gt&_nc_oc=Adq9QEY8Q3XhoZrXIE0fGzIzz-ljh2OgH9UC8J02TVzzSxcJhoYHZED9hvTZWWFC_a4&_nc_zt=23&_nc_ht=scontent.fbkk28-1.fna&_nc_gid=p4hKCIhHJ-8gFiBLAcwWrg&_nc_ss=7b2a8&oh=00_Af-4bD3AEkhmuYUXnGglG2mrghu3b3ne1C3YWaoRGtRD0g&oe=6A2B0219",
    featured: false,
  },
  {
    id: "4",
    title: "5 คีย์บอร์ดเกมมิ่งยอดนิยมปี 2026",
    titleEn: "Top 5 Popular Gaming Keyboards 2026",
    excerpt:
      "รวบรวมคีย์บอร์ดเกมมิ่งที่ได้รับความนิยมสูงสุดในปี 2026 พร้อมจุดเด่นและราคา...",
    content: "",
    author: "ทีมงาน TechHub",
    date: "1 ม.ค. 2026",
    readTime: "7 นาที",
    category: "Top 5",
    image:
      "https://i.ytimg.com/vi/rkfogaoIFpU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDqau6h0tQTlQH73mYqRpSNZY-yFw",
    featured: false,
  },
];

export const heroImages = [
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/C3-775x375_1.jpg?auto=webp&format=pjpg&quality=85",
    alt: "อุปกรณ์เกมมิ่งครบเซ็ต สำหรับ gamers",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-B4-775x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "สินค้าไอทีรุ่นใหม่ล่าสุด ราคาพิเศษ",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-A2-775x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "จอภาพ Gaming ขนาดใหญ่ ความคมชัดสูง",
  },
];

export const heroSquareBanners = [
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-C1-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "โปรโมชั่นพิเศษ 1",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-B2-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "โปรโมชั่นพิเศษ 2",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/10-Banner-Web-Dotlife-Mar-B3-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "โปรโมชั่นพิเศษ 3",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-B1-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "โปรโมชั่นพิเศษ 4",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/A1-375x375_1.jpg?auto=webp&format=pjpg&quality=85",
    alt: "โปรโมชั่นพิเศษ 5",
  },
];

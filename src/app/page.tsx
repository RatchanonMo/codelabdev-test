import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { Categories } from "@/components/home/Categories";
import { FlashSale } from "@/components/home/FlashSale";
import { BestSellers } from "@/components/home/BestSellers";
import { NewArrivals } from "@/components/home/NewArrivals";
import { TrustSignals } from "@/components/home/TrustSignals";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { Newsletter } from "@/components/home/Newsletter";
import { BlogSection } from "@/components/home/BlogSection";
import Brands from "@/components/home/Brands";
import { StructuredData } from "@/components/seo/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />

      <main>
        <article>
          <section id="hero">
            <HeroSection />
          </section>

          <section id="trust" aria-label="ความน่าเชื่อถือ">
            <TrustSignals />
          </section>

          <section id="categories" aria-label="หมวดหมู่สินค้า">
            <Categories />
          </section>

          <section id="flash-sale" aria-label="แฟลชเซล">
            {/* <FlashSale /> */}
          </section>

          <section id="bestsellers" aria-label="สินค้าขายดี">
            <BestSellers />
          </section>

          <section id="new-arrivals" aria-label="สินค้ามาใหม่">
            <NewArrivals />
          </section>

          <section id="brands" aria-label="แบรนด์ที่เรานำเสนอ">
            <Brands />
          </section>

          <section id="reviews" aria-label="รีวิวลูกค้า">
            <CustomerReviews />
          </section>

          <section id="blog" aria-label="บทความแนะนำ">
            <BlogSection />
          </section>

          <section id="newsletter" aria-label="สมัครรับจดหมายข่าว">
            <Newsletter />
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}

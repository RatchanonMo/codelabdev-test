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

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <Categories />
        {/* <FlashSale /> */}
        <BestSellers />
        <NewArrivals />
        <TrustSignals />
        <CustomerReviews />
        <BlogSection/>
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

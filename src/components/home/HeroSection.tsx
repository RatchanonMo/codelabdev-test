"use client";

import { heroImages, heroSquareBanners } from "@/lib/mock-data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

function AnimatedTextLoop() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const texts = [
    "คุณภาพสูงในราคาที่ดีที่สุด",
    "สินค้ามาตรฐาน รับประกันแท้",
    "บริการดีเยี่ยม จัดส่งรวดเร็ว",
    "อุปกรณ์ไอที สินค้าไลฟ์สไตล์",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        setIsTransitioning(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={`inline-block transition-all duration-300 ${
        isTransitioning
          ? "opacity-0 -translate-y-2"
          : "opacity-100 translate-y-0"
      }`}
    >
      {texts[currentTextIndex]}
    </span>
  );
}

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length,
    );
    setTimeout(() => setIsTransitioning(false), 500);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 10000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section
      id="hero"
      aria-label="hero section"
      className="min-h-[50dvh] lg:min-h-[70dvh] relative flex flex-col justify-center items-center gap-10 px-4 py-16"
    >
      {/* Logo */}
      <div className="hidden lg:flex items-center gap-2">
        <img
          src="/images/logo.png"
          alt="Klomm Logo"
          className="h-10 w-10 object-contain"
        />
        <span className="text-xl font-bold text-foreground">klomm.</span>
      </div>

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-bold text-center max-w-3xl">
        ช้อปปิ้งอุปกรณ์อิเล็กทรอนิกส์คุณภาพสูงใน
        <span className="text-blue-500">ราคาที่ดีที่สุด</span>
      </h1>

      {/* Carousel */}
      <div className="relative space-y-5 w-full lg:max-w-10/12 mx-auto">
        <div className="relative aspect-21/9 rounded-4xl overflow-hidden bg-gray-100">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {heroImages.map((image, index) => (
              <div
                key={index}
                className="w-full h-full shrink-0 flex items-center justify-center"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            disabled={isTransitioning}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            <ChevronLeft className="h-6 w-6 text-gray-800" />
          </button>
          <button
            onClick={nextSlide}
            disabled={isTransitioning}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed z-10"
          >
            <ChevronRight className="h-6 w-6 text-gray-800" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isTransitioning) {
                    setCurrentIndex(index);
                    setIsTransitioning(true);
                    setTimeout(() => setIsTransitioning(false), 500);
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          {heroSquareBanners.map((banner, index) => (
            <img
              key={index}
              src={banner.src}
              alt={banner.alt}
              className="rounded-4xl w-full h-auto object-cover"
            />
          ))}
        </div>
      </div>

      {/* <img
        src="/images/hero/marshall.png"
        className="w-1/5 absolute top-30 left-10 rotate-15"
      /> */}
      {/* <img
        src="/images/hero/switch.png"
        className="hidden lg:block w-1/6 absolute top-40 right-30 rotate-30 drop-shadow-accent-soft"
      /> */}
    </section>
  );
}

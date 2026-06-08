"use client";

const heroImages = [
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/A1-375x375_1.jpg?auto=webp&format=pjpg&quality=85",
    alt: "สินค้าไอทีรุ่นใหม่ล่าสุด ราคาพิเศษ",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-B2-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "อุปกรณ์เกมมิ่งครบเซ็ต สำหรับ gamers",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-C1-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "จอภาพ Gaming ขนาดใหญ่ ความคมชัดสูง",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/C3-775x375_1.jpg?auto=webp&format=pjpg&quality=85",
    alt: "เซ็ตอุปกรณ์คอมพิวเตอร์ ครบชุด",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/C2-375x375_1.jpg?auto=webp&format=pjpg&quality=85",
    alt: "คีย์บอร์ดและเมาส์เกมมิ่ง สำหรับคนรักเกม",
  },
  {
    src: "https://mediam.dotlife.store/media/wysiwyg/Banner-A3-375x375.jpg?auto=webp&format=pjpg&quality=85",
    alt: "หูฟังไร้สาย คุณภาพเสียงระดับโปร",
  },
];

export function HeroSection() {
  return (
    <section className="min-h-[70dvh] relative flex flex-col justify-center items-center gap-10 px-7 py-16">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src="/images/logo.png"
          alt="Klomm Logo 1"
          className="h-10 w-10 object-contain"
        />
        <span className="text-xl font-bold text-foreground">klomm.</span>
      </div>

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-bold text-center">
        ช้อปปิ้งอุปกรณ์อิเล็กทรอนิกส์
        <br />
        คุณภาพสูงในราคาที่ดีที่สุด
      </h1>

      {/* Image Grid */}
      <div className="flex gap-3 w-full max-w-10/12">
        {heroImages.map((image, index) => (
          <div key={index} className=" rounded-4xl overflow-hidden bg-gray-100">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* <img
        src="/images/hero/marshall.png"
        className="w-1/5 absolute top-10 right-10 rotate-15"
      />
       <img
        src="/images/hero/switch.png"
        className="w-1/6 absolute top-40 left-40 rotate-30"
      /> */}
    </section>
  );
}

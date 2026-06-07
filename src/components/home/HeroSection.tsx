"use client";

export function HeroSection() {
  return (
    <section className="h-[70dvh] flex flex-col justify-center items-center rounded-4xl px-7">
      {/* <h1 className="text-6xl font-bold text-center">
        ค้นพบเทคโนโลยี
        <br />
        ที่คุณต้องการ
      </h1>
      <p className="text-xl text-center mt-4 text-gray-600">
        ช้อปปิ้งอุปกรณ์อิเล็กทรอนิกส์คุณภาพสูงในราคาที่ดีที่สุด
      </p> */}
      <img
        src="https://cdn.mercular.com/images/homepage/sections/8/spaces/11/1778126925903_ARD-GP-69-05-008-Banner%20B%20Mercular%20HUAWEI,%20Marshall,%20HyperX,%20Logitech-02_0.jpg"
        className="w-full h-full object-cover rounded-4xl"
        alt=""
      />
    </section>
  );
}

"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const images = [
  "/images/slider/1.jpeg",
  "/images/slider/2.jpeg",
  "/images/slider/4.jpeg",
];

export default function HeroSlider() {
  return (
    <section className="relative h-screen">

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        loop
        pagination={{ clickable: true }}
        className="h-full"
      >
        {images.map((img) => (
          <SwiperSlide key={img}>
            <div className="relative h-screen">
              <Image
                src={img}
                alt="Temple"
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-0 bg-black/50" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">

                  <h1 className="text-6xl font-bold">
                    Sree Samundeswari
                  </h1>

                  <p className="mt-5 text-2xl">
                    Elavuvilai • Kanyakumari District
                  </p>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}
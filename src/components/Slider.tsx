"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination as SwiperPagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import Image from "next/image";

interface Slide {
  image: string;
}

export default function Slider({ slides }: { slides: Slide[] }) {
  return (
    <Swiper
      modules={[Autoplay, SwiperPagination]}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      loop={true}
      className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[600px]"
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          <div className="relative w-full h-full">
            <Image
              src={slide.image}
              alt={`Slide ${idx + 1}`}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-purple bg-opacity-50" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
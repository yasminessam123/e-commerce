"use client";
import img1 from "../../../assets/images/19b048dcec278f9d9c89514b670e0d9f8909f6dc.png"



import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { IconType } from "react-icons";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  FaCarrot,
  FaAppleAlt,
  FaLeaf,
  FaLemon,
  FaEgg,
  FaBreadSlice,
  FaCheese,
  FaFish,
  FaSeedling,
  FaPepperHot,
} from "react-icons/fa";

import "swiper/css";

interface Slide {
  title: string;
  text: string;
  icons: IconType[]; 
  image?: string; 
}

const defaultSlides: Slide[] = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    icons: [FaCarrot, FaAppleAlt, FaLeaf, FaLemon],
    image: img1.src,
  },
  {
    title: "Quality Groceries at Great Prices",
    text: "Free shipping on orders over 500 EGP",
    icons: [FaBreadSlice, FaEgg, FaCheese, FaFish],
    image: img1.src,
  },
  {
    title: "New Arrivals Every Day",
    text: "Discover the latest products and brands",
    icons: [FaSeedling, FaPepperHot, FaAppleAlt, FaLeaf],
    image: img1.src,
  },
];

// أماكن وأحجام أيقونات الزينة
const iconSpots = [
  "right-[6%] top-6 h-28 w-28 rotate-12",
  "right-[24%] bottom-4 h-20 w-20 -rotate-12",
  "right-[40%] top-5 h-14 w-14 rotate-45",
  "right-[14%] bottom-6 h-16 w-16 -rotate-45",
];

export default function Slider({
  spaceBetween = 0,
  slidesPerView = 1,
  slides = defaultSlides,
}: {
  spaceBetween?: number;
  slidesPerView?: number;
  slides?: Slide[];
}) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section className="relative h-64 w-full overflow-hidden lg:h-72">
      <Swiper
        className="h-full"
        modules={[Autoplay]}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.realIndex)}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-full w-full overflow-hidden bg-linear-to-br from-green-600 via-green-500 to-green-400">
              {/* صورة اختيارية */}
              {slide.image && (
                <>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-green-600/80 via-green-500/70 to-green-400/60" />
                </>
              )}

              {/* دواير الزينة */}
              <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
              <div className="absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-white/10" />
              <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-white/10" />

              {/* أيقونات الزينة */}
              {slide.icons.map((Icon, i) => (
                <Icon
                  key={i}
                  className={`absolute text-white/20 ${iconSpots[i]}`}
                />
              ))}

              {/* المحتوى */}
              <div className="relative mx-auto flex h-full max-w-7xl items-center px-4">
                <div className="max-w-sm">
                  <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                    {slide.title}
                  </h2>
                  <p className="mt-3 text-sm text-white">{slide.text}</p>

                  <div className="mt-5 flex items-center gap-3">
                    <Link
                      href="/shop"
                      className="rounded-md bg-white px-5 py-2 text-sm font-medium text-green-600 hover:bg-green-50"
                    >
                      Shop Now
                    </Link>
                    <Link
                      href="/deals"
                      className="rounded-md border border-white/70 px-5 py-2 text-sm font-medium text-white hover:bg-white/10"
                    >
                      View Deals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={() => swiper?.slidePrev()}
        className="absolute left-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-md hover:bg-green-50"
      >
        <FiChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => swiper?.slideNext()}
        className="absolute right-3 top-1/2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-600 shadow-md hover:bg-green-50"
      >
        <FiChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => swiper?.slideToLoop(i)}
            className={`h-2 rounded-full transition-all ${
              i === active ? "w-6 bg-white" : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
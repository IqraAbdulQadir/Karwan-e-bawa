// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "../ui/button";

// const slides = [
//   {
//     id: 1,
//     img: "/images/slide12.jpg",
//     title: "Discover the World With Us",
//     subtitle: "International Tours & Luxury Travel",
//   },
//   {
//     id: 2,
//     img: "/images/slide22.jpg",
//     title: "Blessed Journey Awaits",
//     subtitle: "Exclusive Umrah Packages",
//   },
//   {
//     id: 3,
//     img: "/images/slide3.jpg",
//     title: "Comfort for Every Journey",
//     subtitle: "Choose from 1-star to 5-star hotels worldwide, tailored to your needs",
//   },
//     {
//     id: 4,
//     img: "/images/visa1.jpg",
//     title: "Fast & Reliable Visa Assistance",
//     subtitle: "Hassle-free visa processing with expert guidance every step of the way.",
//   },
//     {
//     id: 5,
//     img: "/images/blog.jpg",
//     title: "Umrah & Travel Insights ",
//     subtitle: "Your guide to umrah education and smart travel",
//   },
// ];

// export default function HeroCarousel() {
//   const [activeIndex, setActiveIndex] = useState(0);

//   // Auto slide every 4 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       nextSlide();
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   const nextSlide = () => {
//     setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
//   };

//   return (
//     <div className="relative w-full h-[85vh] md:h-screen overflow-hidden">

//       {/* Slides */}
//       {slides.map((slide, index) => (
//         <div
//           key={slide.id}
//           className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
//             index === activeIndex ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <Image
//             src={slide.img}
//             alt="Hero Slide"
//             fill
//             priority
//             className="object-cover"
//           />

//           {/* Gradient overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

//           {/* Center text */}
//           <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
//             <h1 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
//               {slide.title}
//             </h1>
//             <p className="text-white/90 mt-3 text-lg md:text-xl drop-shadow-lg">
//               {slide.subtitle}
//             </p>
//           </div>
//         </div>
//       ))}

//       {/* Left Arrow */}
//       <Button
//         onClick={prevSlide}
//         className="absolute left-4 top-1/2 -translate-y-1/2 
//         bg-black/40 hover:bg-black/60 text-white p-2 rounded-full 
//         transition z-20"
//       >
//         <ChevronLeft size={28} />
//       </Button>

//       {/* Right Arrow */}
//       <Button
//         onClick={nextSlide}
//         className="absolute right-4 top-1/2 -translate-y-1/2 
//         bg-black/40 hover:bg-black/60 text-white p-2 rounded-full 
//         transition z-20"
//       >
//         <ChevronRight size={28} />
//       </Button>

//       {/* Dots */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
//         {slides.map((_, idx) => (
//           <Button
//             key={idx}
//             onClick={() => setActiveIndex(idx)}
//             className={`transition rounded-full ${
//               idx === activeIndex
//                 ? "w-3 h-3 bg-white"
//                 : "w-2 h-2 bg-white/40"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/slide22.jpg",
    eyebrow: "A SPIRITUAL JOURNEY OF A LIFETIME",
    title: "Experience Umrah",
    highlight: "With Peace & Comfort",
    description:
      "We take care of every detail so you can focus on your ibadah.",
    primaryText: "Explore Umrah Packages",
    primaryLink: "/Umrah",
    secondaryText: "Learn More",
    secondaryLink: "/About",
  },

  {
    id: 2,
    image: "/images/travel4.jpg",
    eyebrow: "DISCOVER THE WORLD WITH US",
    title: "Travel Beyond",
    highlight: "Your Expectations",
    description:
      "Discover unforgettable destinations with carefully planned international tours.",
    primaryText: "Explore Tours",
    primaryLink: "/Tours",
    secondaryText: "Learn More",
    secondaryLink: "/About",
  },

  {
    id: 3,
    image: "/images/slidee3.jpg",
    eyebrow: "COMFORT FOR EVERY JOURNEY",
    title: "Hotels That Feel",
    highlight: "Like Home",
    description:
      "Choose from carefully selected hotels tailored to your budget and comfort.",
    primaryText: "View Hotels",
    primaryLink: "/Tours",
    secondaryText: "Contact Us",
    secondaryLink: "/Contact",
  },

  {
    id: 4,
    image: "/images/visa1.jpg",
    eyebrow: "SIMPLE • FAST • RELIABLE",
    title: "Visa Assistance",
    highlight: "Without the Hassle",
    description:
      "Expert guidance and reliable visa processing from start to finish.",
    primaryText: "Visa Services",
    primaryLink: "/Visa",
    secondaryText: "Contact Us",
    secondaryLink: "/Contact",
  },

  {
    id: 5,
    image: "/images/blog.jpg",
    eyebrow: "TRAVEL SMART • TRAVEL PREPARED",
    title: "Umrah & Travel",
    highlight: "Insights",
    description:
      "Helpful guidance, travel information and everything you need before your journey.",
    primaryText: "Explore Gallery",
    primaryLink: "/Gallery",
    secondaryText: "Learn More",
    secondaryLink: "/About",
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[650px] md:h-[calc(100vh-104px)] min-h-[580px] max-h-[820px] overflow-hidden bg-black">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === activeIndex
              ? "opacity-100 z-10"
              : "opacity-0 z-0"
          }`}
        >

          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={index === 0}
            className="object-cover object-center scale-[1.01]"
          />

          {/* Dark overlays */}
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

          {/* Content */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-center">

            <div className="max-w-2xl text-white">

              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[#d4a63c]" />

                <p className="text-[#e2b84f] text-xs md:text-sm tracking-[0.22em] font-semibold">
                  {slide.eyebrow}
                </p>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[76px] leading-[0.95] font-medium">

                {slide.title}

                <br />

                <span className="text-[#d4a63c]">
                  {slide.highlight}
                </span>

              </h1>

              <p className="mt-7 max-w-xl text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
                {slide.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  href={slide.primaryLink}
                  className="group inline-flex items-center gap-3
                    bg-[#c99a2e] hover:bg-[#b78a26]
                    px-6 py-3.5 rounded-md
                    font-semibold text-sm
                    transition-all duration-300
                    hover:shadow-xl hover:shadow-[#c99a2e]/20"
                >
                  {slide.primaryText}

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href={slide.secondaryLink}
                  className="inline-flex items-center
                    border border-white/60 hover:border-[#d4a63c]
                    hover:bg-white/10
                    px-6 py-3.5 rounded-md
                    font-semibold text-sm
                    transition-all duration-300"
                >
                  {slide.secondaryText}
                </Link>

              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Previous */}
      <button
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute z-30 left-5 md:left-8 top-1/2
          -translate-y-1/2
          w-10 h-10 md:w-12 md:h-12
          rounded-full border border-white/50
          bg-black/20 backdrop-blur-sm
          hover:bg-[#c99a2e] hover:border-[#c99a2e]
          flex items-center justify-center
          text-white transition-all duration-300"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute z-30 right-5 md:right-8 top-1/2
          -translate-y-1/2
          w-10 h-10 md:w-12 md:h-12
          rounded-full border border-white/50
          bg-black/20 backdrop-blur-sm
          hover:bg-[#c99a2e] hover:border-[#c99a2e]
          flex items-center justify-center
          text-white transition-all duration-300"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div className="absolute z-30 bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2.5">

        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "w-8 h-2 bg-[#d4a63c]"
                : "w-2 h-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}

      </div>

    </section>
  );
}
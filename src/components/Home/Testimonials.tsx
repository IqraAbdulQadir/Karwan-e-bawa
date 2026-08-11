"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Khan",
    text:
      "Alhamdulillah, everything was so well organized. From visa to hotels, everything was perfect. Highly recommended!",
  },
  {
    name: "Muhammad Ahmed",
    text:
      "The entire Umrah journey was handled professionally. The team was responsive, helpful and very cooperative throughout.",
  },
  {
    name: "Fatima Raza",
    text:
      "A wonderful experience from start to finish. The arrangements were comfortable and the team made everything very easy.",
  },
  {
    name: "Usman Ali",
    text:
      "Excellent service and communication. Everything was arranged exactly as promised. Would definitely travel with them again.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => {
    setActive((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  const previous = () => {
    setActive((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);

    return () => clearInterval(timer);
  }, []);

  const testimonial = testimonials[active];

  return (
    <section className="relative py-20 md:py-24 bg-[#111111] overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/blog.jpg')",
        }}
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">

        <Quote
          size={48}
          className="mx-auto text-[#c99a2e] mb-5"
          fill="currentColor"
        />

        <span className="text-[#d4a63c] text-sm font-semibold tracking-[0.2em]">
          WHAT OUR CLIENTS SAY
        </span>

        <h2 className="font-serif text-3xl md:text-4xl mt-2">
          Trusted by Our Travelers
        </h2>

        <div className="mt-8 min-h-[145px] flex flex-col justify-center">

          <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto italic">
            “{testimonial.text}”
          </p>

          <p className="mt-6 text-[#d4a63c] font-semibold">
            — {testimonial.name}
          </p>

        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-6">

          <button
            onClick={previous}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full bg-[#c99a2e]
              hover:bg-[#b48825]
              flex items-center justify-center transition"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">

            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                aria-label={`Testimonial ${index + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-7 h-2 bg-[#d4a63c]"
                    : "w-2 h-2 bg-white/40"
                }`}
              />
            ))}

          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-[#c99a2e]
              hover:bg-[#b48825]
              flex items-center justify-center transition"
          >
            <ChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}
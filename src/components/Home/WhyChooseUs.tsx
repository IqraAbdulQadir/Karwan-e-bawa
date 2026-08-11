import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const benefits = [
  "Experienced & Professional Team",
  "Best Price Guarantee",
  "Handpicked Hotels & Transport",
  "Complete Guidance & Support",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 md:py-24">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Content */}
          <div>

            <span className="text-[#c99a2e] text-sm font-semibold tracking-[0.2em]">
              WHY CHOOSE US
            </span>

            <h2 className="mt-3 font-serif text-4xl md:text-5xl leading-tight text-[#161616]">
              We Make Your Journey
              <br />

              <span className="text-[#c99a2e]">
                Meaningful & Comfortable
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed max-w-xl">
              With years of experience, we ensure a seamless and spiritually
              uplifting travel experience with complete transparency and care.
            </p>

            {/* Benefits */}
            <div className="mt-7 space-y-3">

              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <CheckCircle2
                    size={19}
                    className="text-[#c99a2e] flex-shrink-0"
                  />

                  <span>{benefit}</span>
                </div>
              ))}

            </div>

            <Link
              href="/About"
              className="inline-flex items-center gap-3 mt-8
                bg-[#111111] hover:bg-[#c99a2e]
                text-white px-6 py-3.5 rounded-md
                font-semibold text-sm
                transition-all duration-300 group"
            >
              Discover More About Us

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Image Collage */}
          <div className="grid grid-cols-2 gap-4 h-[520px]">

            {/* Large image */}
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/madina.jpg"
                alt="Madinah"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Right images */}
            <div className="grid grid-rows-2 gap-4">

              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src="/images/slide12.jpg"
                  alt="International travel"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="relative rounded-xl overflow-hidden">
                <Image
                  src="/images/black-makkah.jpg"
                  alt="Kaaba"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-black/10" />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
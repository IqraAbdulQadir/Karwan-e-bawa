import Link from "next/link";
import {
  Headphones,
  ArrowRight,
} from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative bg-[#c99a2e] overflow-hidden">

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.08]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 20%, white 1px, transparent 1px),
              radial-gradient(circle at 80% 70%, white 1px, transparent 1px)
            `,
            backgroundSize: "35px 35px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-10">

        <div className="flex flex-col md:flex-row
          items-center justify-between gap-7">

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 rounded-full bg-[#111111]
              flex items-center justify-center flex-shrink-0">

              <Headphones
                size={29}
                className="text-[#d4a63c]"
              />

            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white">
                Ready to Begin Your Journey?
              </h2>

              <p className="mt-1 text-white/80">
                Let us help you plan a journey filled with barakah and comfort.
              </p>
            </div>

          </div>

          <Link
            href="/Contact"
            className="group inline-flex items-center gap-3
              bg-[#111111] hover:bg-black
              text-white px-7 py-4 rounded-md
              font-semibold whitespace-nowrap
              transition-all duration-300"
          >
            Contact Us Today

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}
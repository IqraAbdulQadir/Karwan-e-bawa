import Link from "next/link";
import {
  Star,
  Plane,
  FileCheck2,
  Building2,
  Headphones,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Star,
    title: "Umrah Packages",
    description:
      "Comfortable and affordable Umrah packages tailored for you.",
    link: "Explore Packages",
    href: "/Umrah",
  },
  {
    icon: Plane,
    title: "International Tours",
    description:
      "Discover the world with our customizable tour packages.",
    link: "Explore Tours",
    href: "/Tours",
  },
  {
    icon: FileCheck2,
    title: "Visa Assistance",
    description:
      "Fast, reliable and hassle-free visa processing with expert guidance.",
    link: "Learn More",
    href: "/Visa",
  },
  {
    icon: Building2,
    title: "Hotel Booking",
    description:
      "From 1-star to 5-star hotels worldwide, we've got you covered.",
    link: "View Hotels",
    href: "/Tours",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "We are here for you at every step of your journey.",
    link: "Contact Us",
    href: "/Contact",
  },
];

export default function ServicesSection() {
  return (
    <section className="relative bg-white py-20 md:py-24">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-14">

          <span className="text-[#c99a2e] text-sm font-semibold tracking-[0.2em]">
            OUR SERVICES
          </span>

          <h2 className="mt-2 font-serif text-4xl md:text-5xl text-[#151515]">
            Your Journey, Our Responsibility
          </h2>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-[#c99a2e]" />
            <span className="w-2 h-2 rotate-45 bg-[#c99a2e]" />
            <span className="h-px w-12 bg-[#c99a2e]" />
          </div>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group bg-white border border-gray-200
                  rounded-lg p-7 text-center
                  shadow-sm hover:shadow-xl
                  hover:-translate-y-1.5
                  transition-all duration-300"
              >

                {/* Icon */}
                <div className="mx-auto w-14 h-14 rounded-full
                  bg-[#111111] flex items-center justify-center
                  group-hover:bg-[#c99a2e]
                  transition-all duration-300"
                >
                  <Icon
                    size={26}
                    strokeWidth={1.7}
                    className="text-[#d4a63c] group-hover:text-white transition"
                  />
                </div>

                <h3 className="font-serif text-xl mt-5 text-[#171717]">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed mt-3 min-h-[66px]">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5
                    mt-5 text-sm font-semibold text-[#bd8e26]
                    hover:text-[#8f6919] transition"
                >
                  {service.link}

                  <ArrowRight size={15} />
                </Link>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
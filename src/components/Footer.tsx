import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Umrah", href: "/Umrah" },
  { name: "International Tours", href: "/Tours" },
  { name: "Visa", href: "/Visa" },
  { name: "Gallery", href: "/Gallery" },
  { name: "About Us", href: "/About" },
  { name: "Contact", href: "/Contact" },
];

const serviceLinks = [
  { name: "Umrah Packages", href: "/Umrah" },
  { name: "International Tours", href: "/Tours" },
  { name: "Visa Assistance", href: "/Visa" },
  { name: "Hotel Booking", href: "/Tours" },
  { name: "Travel Guide", href: "/Gallery" },
  { name: "24/7 Support", href: "/Contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#101010] text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">

        <Image
          src="/images/hhh.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-10"
        />

        <div className="absolute inset-0 bg-[#101010]/95" />

      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">

          {/* Brand */}
          <div>

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/images/logo.png"
                alt="Karwan-e-Bawa Logo"
                width={55}
                height={55}
                className="object-contain"
              />

              <div className="flex flex-col leading-none">

                <span className="font-serif text-lg text-[#d4a63c]">
                  KARWAN-E-BAWA
                </span>

                <span className="text-[10px] tracking-[0.18em] text-gray-400 mt-1">
                  PVT (LTD)
                </span>

              </div>
            </Link>

            <p className="text-gray-400 leading-relaxed mt-6 max-w-sm">
              Providing the best Umrah and travel services with care,
              trust, and professionalism. Experience a spiritual journey
              like never before.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/20
                  flex items-center justify-center
                  hover:bg-[#c99a2e] hover:border-[#c99a2e]
                  transition"
              >
                <Facebook size={17} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20
                  flex items-center justify-center
                  hover:bg-[#c99a2e] hover:border-[#c99a2e]
                  transition"
              >
                <Instagram size={17} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="font-serif text-xl text-[#d4a63c] mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className="group flex items-center gap-2
                      text-gray-400 hover:text-[#d4a63c]
                      transition"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-[#c99a2e]
                        opacity-0 group-hover:opacity-100
                        transition"
                    />

                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="font-serif text-xl text-[#d4a63c] mb-6">
              Our Services
            </h3>

            <ul className="space-y-3">

              {serviceLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className="group flex items-center gap-2
                      text-gray-400 hover:text-[#d4a63c]
                      transition"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-[#c99a2e]
                        opacity-0 group-hover:opacity-100
                        transition"
                    />

                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="font-serif text-xl text-[#d4a63c] mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">

              <a
                href="mailto:karwanebawapvt@gmail.com"
                className="flex items-start gap-3
                  text-gray-400 hover:text-white transition"
              >
                <Mail
                  size={18}
                  className="text-[#c99a2e] mt-0.5 flex-shrink-0"
                />

                <span className="break-all">
                  karwanebawapvt@gmail.com
                </span>
              </a>

              <a
                href="tel:+923368494525"
                className="flex items-center gap-3
                  text-gray-400 hover:text-white transition"
              >
                <Phone
                  size={18}
                  className="text-[#c99a2e]"
                />

                <span>+92 336 8494525</span>
              </a>

              <div className="flex items-center gap-3 text-gray-400">
                <MapPin
                  size={18}
                  className="text-[#c99a2e] flex-shrink-0"
                />

                <span>Karachi, Pakistan</span>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <Clock
                  size={18}
                  className="text-[#c99a2e] flex-shrink-0"
                />

                <span>Mon - Sun: 9:00 AM - 9:00 PM</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-5
          flex flex-col md:flex-row
          items-center justify-between gap-3
          text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} Karwan-e-Bawa Pvt (Ltd).
            All rights reserved.
          </p>

          <p>
            Designed with{" "}
            <span className="text-[#c99a2e]">♥</span>{" "}
            for your journey
          </p>

        </div>

      </div>

    </footer>
  );
}
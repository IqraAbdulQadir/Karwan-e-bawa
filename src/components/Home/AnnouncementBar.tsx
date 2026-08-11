import {
  Headphones,
  Plane,
  Sparkles,
} from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-[#c99a2e] text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="min-h-[32px] flex items-center justify-center gap-3 sm:gap-5 overflow-hidden">

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <Sparkles size={13} />
            <span>Serving with Trust & Excellence Since Day One</span>
          </div>

          <span className="hidden sm:block h-4 w-px bg-white/40" />

          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
            <span>Hajj & Umrah Packages</span>
          </div>

          <span className="hidden md:block h-4 w-px bg-white/40" />

          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
            <Plane size={13} />
            <span>International Tours</span>
          </div>

          <span className="hidden lg:block h-4 w-px bg-white/40" />

          <div className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
            <span>Visa Assistance</span>
          </div>

          <span className="hidden lg:block h-4 w-px bg-white/40" />

          <div className="hidden xl:flex items-center gap-1.5 whitespace-nowrap">
            <Headphones size={13} />
            <span>24/7 Support</span>
          </div>

        </div>
      </div>
    </div>
  );
}
import {
  UsersRound,
  Globe2,
  BriefcaseBusiness,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    icon: UsersRound,
    number: "5000+",
    label: "Happy Pilgrims",
  },
  {
    icon: Globe2,
    number: "25+",
    label: "Countries Covered",
  },
  {
    icon: BriefcaseBusiness,
    number: "100+",
    label: "Tour Packages",
  },
  {
    icon: ShieldCheck,
    number: "100%",
    label: "Trusted Services",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-[#111111] text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-2 lg:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className={`flex items-center justify-center gap-4
                  py-8 md:py-9
                  ${
                    index !== stats.length - 1
                      ? "lg:border-r border-white/20"
                      : ""
                  }
                `}
              >

                <Icon
                  size={42}
                  strokeWidth={1.5}
                  className="text-[#d4a63c] hidden sm:block"
                />

                <div>
                  <div className="font-serif text-3xl md:text-4xl text-[#d4a63c]">
                    {stat.number}
                  </div>

                  <div className="text-xs md:text-sm text-gray-300 mt-1">
                    {stat.label}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
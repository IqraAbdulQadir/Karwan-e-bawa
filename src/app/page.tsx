// import Image from "next/image";
// import Link from 'next/link'
// import HeroCarousel from "@/components/hero";

// export default function Home() {
//   return (

//     <>
//       <HeroCarousel />
//     </>
    
   
//   );
// }
import AnnouncementBar from "@/components/Home/AnnouncementBar";
import HeroCarousel from "@/components/Home/hero";
import ServicesSection from "@/components/Home/ServiceSection";
// import StatsSection from "@/components/Home/StatsSection";
import StatsSection from "@/components/Home/StatsSection";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import CTASection from "@/components/Home/CTASection";

import Testimonials from "@/components/Home/Testimonials";

export default async function Home() {
  return (
    <main className="min-h-screen bg-white">
      <AnnouncementBar />

      

      <HeroCarousel />

      <ServicesSection />


      <StatsSection />

      <WhyChooseUs />

      <Testimonials />

      <CTASection />

      
    </main>
  );
}
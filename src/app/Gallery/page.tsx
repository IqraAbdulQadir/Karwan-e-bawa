
"use client";

import { useState } from "react";
import GalleryHero from "@/components/Gallery/GalleryHero";
import MasonryGallery from "@/components/Gallery/MasonryGallery";
import Lightbox from "@/components/Gallery/Lightbox";
import TestimonialsSection from "@/components/Gallery/Testimonials";
import CTAButton from "@/components/Gallery/CTAButton";

const images: { type: "image"; src: string; alt: string }[] = [
  {
    type: "image",
    src: "/images/gallery1.jpg",
    alt: "Founder meeting with officials",
  },
  {
    type: "image",
    src: "/images/gallery2.jpg",
    alt: "Pilgrims in Haram",
  },
  {
    type: "image",
    src: "/images/gallery5.jpg",
    alt: "Airplane group",
  },
  {
    type: "image",
    src: "/images/gallery4.jpg",
    alt: "Pilgrims at airport",
  },
  {
    type: "image",
    src: "/images/gallery6.jpg",
    alt: "Pilgrims descending plane",
  },
];

const testimonials = [
  {
    name: "Ahmad Khan",
    text: "The journey was life-changing, everything organized beautifully.",
    rating: 5,
    photo: "/images/avatar1.png",
  },
  {
    name: "Sara Ali",
    text: "Amazing experience, staff were very helpful and caring.",
    rating: 5,
    photo: "/images/avatar2.png",
  },
  {
    name: "Bilal Hussain",
    text: "I felt spiritually refreshed and everything went smoothly.",
    rating: 4,
    photo: "/images/avatar3.png",
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <GalleryHero
        title="Karwan e Bawa — Gallery"
        subtitle="Capturing the sacred journey of our blessed pilgrims"
        image="/images/slide12.jpg"
      />

      {/* Masonry Gallery */}
      <MasonryGallery
        images={images}
        onImageClick={(index) => setSelectedImage(index)}
      />

      {/* Lightbox */}
      {selectedImage !== null && (
        <Lightbox
          images={images}
          index={selectedImage}
          onClose={() => setSelectedImage(null)}
          onIndexChange={(newIndex) => setSelectedImage(newIndex)}
        />
      )}

      {/* Testimonials Section */}
      <TestimonialsSection testimonials={testimonials} photos={[]} />

      {/* CTA */}
      <CTAButton />
    </div>
  );
}

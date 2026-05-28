"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

const galleryImages = [
  { src: "/images/saya/saya-4.jpg",  alt: "The SAYA bar — marble counter and warm pendant lights",    aspect: "aspect-[4/5]" },
  { src: "/images/saya/saya-2.png",  alt: "Signature Strawberry Matcha — made with Uji matcha",       aspect: "aspect-square" },
  { src: "/images/saya/saya-0.jpg",  alt: "The SAYA dining room — arched niches and warm lighting",   aspect: "aspect-square" },
  { src: "/images/saya/saya-3.jpg",  alt: "Bird's-eye view — the SAYA marble counter and front",      aspect: "aspect-[4/5]" },
  { src: "/images/saya/saya-1.jpg",  alt: "The SAYA entrance — bold signage and glass façade",        aspect: "aspect-[4/3]" },
  { src: "/images/menu/acai-bowl.jpg", alt: "Pure Brazilian açaí — the SAYA bowl",                   aspect: "aspect-square" },
  { src: "/images/saya/saya-5.jpg",  alt: "SAYA from the street — Abelemkpe, Accra",                 aspect: "aspect-[4/3]" },
  { src: "/images/cafeclair-dessert-1.jpg", alt: "NYC-style luxury cookies, baked fresh daily",       aspect: "aspect-square" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-spacing section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-14">
            <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-4 block">
              Gallery
            </span>
            <h2 className="heading-lg mb-4">A Glimpse of SAYA</h2>
            <p className="body-md max-w-2xl mx-auto">
              Serene mornings, vibrant bowls and thoughtfully crafted drinks — moments from our luxury in Abelemkpe, Accra.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {galleryImages.map((img, i) => (
            <RevealOnScroll key={img.src + i} delay={i * 0.06}>
              <motion.div
                className={`relative overflow-hidden group cursor-pointer ${img.aspect}`}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/45 transition-all duration-500" />
                <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="font-body text-sm text-cream-light tracking-wide leading-relaxed">{img.alt}</p>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

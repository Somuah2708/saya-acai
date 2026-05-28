"use client";

import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

const posts = [
  { src: "/images/saya/saya-2.png",           alt: "Strawberry Matcha — our most-loved drink",    likes: 447 },
  { src: "/images/menu/acai-bowl.jpg",         alt: "Pure Brazilian açaí — the SAYA bowl",         likes: 412 },
  { src: "/images/saya/saya-0.jpg",            alt: "Inside SAYA — Abelemkpe, Accra",             likes: 298 },
  { src: "/images/saya/saya-4.jpg",            alt: "The marble bar — crafted with care",          likes: 386 },
  { src: "/images/cafeclair-dessert-1.jpg",    alt: "NYC luxury cookie, fresh from oven",          likes: 523 },
  { src: "/images/saya/saya-1.jpg",            alt: "The SAYA entrance — our home in Accra",       likes: 319 },
];

export default function InstagramFeed() {
  return (
    <section className="section-spacing section-padding bg-sand-light">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-14">
            <a
              href="https://www.instagram.com/sayaacai_"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-4 block hover:text-charcoal transition-colors duration-300"
            >
              @sayaacai_
            </a>
            <h2 className="heading-lg mb-4">Follow Along</h2>
            <p className="body-md max-w-2xl mx-auto">
              Ceremonial matcha, vibrant açaí and quiet moments from our Abelemkpe home — join us on Instagram.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {posts.map((post, i) => (
            <RevealOnScroll key={post.src + i} delay={i * 0.06}>
              <a
                href="https://www.instagram.com/sayaacai_"
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square overflow-hidden group block"
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-400 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center gap-1.5">
                    <svg className="w-6 h-6 text-cream-light" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    <span className="font-body text-xs text-cream-light font-medium tracking-wider">{post.likes} likes</span>
                  </div>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.2}>
          <div className="text-center mt-10">
            <a
              href="https://www.instagram.com/sayaacai_"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Follow @sayaacai_
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

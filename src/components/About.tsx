"use client";

import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function About() {
  return (
    <section id="about" className="section-spacing bg-charcoal text-cream-light overflow-hidden">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text */}
          <RevealOnScroll>
            <div>
              <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-5 block">
                Our Story
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-cream-light mb-6">
                About SAYA
              </h2>
              <p className="font-body text-lg text-cream-light/70 leading-relaxed mb-6">
                SAYA was born from a simple belief: that Accra deserves the world&apos;s finest café ingredients, served in a space that feels as good as the food tastes.
              </p>
              <p className="font-body text-base text-cream-light/55 leading-relaxed mb-5">
                We import ceremonial-grade matcha directly from small-batch tea farms in Uji, Kyoto — the same grade used in traditional Japanese tea ceremonies for centuries. Our açaí comes from the Amazon Basin in Brazil, pure and unsweetened, as nature intended.
              </p>
              <p className="font-body text-base text-cream-light/55 leading-relaxed mb-10">
                Our space in Abelemkpe is designed to be a sanctuary — quiet, considered and beautifully put together. Whether you&apos;re here for a focused work session, a slow morning, or something sweet with a friend, SAYA is yours.
              </p>

              <div className="pt-8 border-t border-cream-light/10">
                <p className="font-display text-xl italic text-cream-light/75 leading-relaxed">
                  &ldquo;Quality, authenticity and intentional design — in every single thing we do.&rdquo;
                </p>
                <p className="font-body text-xs text-cream-light/35 mt-3 tracking-[0.25em] uppercase">
                  — SAYA
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Image */}
          <RevealOnScroll delay={0.2}>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/saya/saya-0.jpg"
                  alt="Inside SAYA — the serene, elevated dining room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative border offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-matcha/30 -z-10" />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

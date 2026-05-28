"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Real SAYA interior — marble counter with warm pendant lights */}
      <Image
        src="/images/saya/saya-4.jpg"
        alt="Inside SAYA — the marble bar and warm-lit interior"
        fill
        priority
        className="object-cover z-0"
        sizes="100vw"
      />

      {/* Gradient overlay — deep from top and bottom, open in centre */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-charcoal/85 via-charcoal/30 to-charcoal/80" />

      {/* Content — centred editorial layout */}
      <div className="relative z-[2] h-full flex flex-col items-center justify-center text-center section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col items-center"
        >
          {/* Category chip */}
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-body text-[10px] md:text-xs text-cream-light/60 tracking-[0.4em] uppercase mb-8 block"
          >
            Luxury Specialty Café · Accra, Ghana
          </motion.span>

          {/* Brand wordmark */}
          <h1 className="font-display text-[5.5rem] sm:text-[7.5rem] md:text-[10rem] lg:text-[12rem] font-bold text-cream-light tracking-[0.15em] leading-none">
            SAYA
          </h1>

          {/* Thin divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="w-20 h-[1px] bg-cream-light/30 my-8 origin-center"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="font-body text-sm md:text-base text-cream-light/65 tracking-[0.2em] uppercase font-light"
          >
            Ceremonial Matcha · Brazilian Açaí · Artisan Treats
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-4"
          >
            <button
              onClick={() => scrollTo("#menu")}
              className="px-10 py-4 bg-cream-light text-charcoal font-body text-xs font-semibold tracking-[0.25em] uppercase
              transition-all duration-300 hover:bg-sand hover:shadow-xl hover:-translate-y-0.5 min-w-[180px]"
            >
              Explore Menu
            </button>
            <button
              onClick={() => scrollTo("#visit")}
              className="px-10 py-4 border border-cream-light/40 text-cream-light font-body text-xs font-semibold tracking-[0.25em] uppercase
              transition-all duration-300 hover:bg-cream-light/10 hover:border-cream-light hover:-translate-y-0.5 min-w-[180px]"
            >
              Find Us
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-14 bg-gradient-to-b from-cream-light/0 via-cream-light/50 to-cream-light/0"
          />
        </motion.div>
      </div>
    </section>
  );
}

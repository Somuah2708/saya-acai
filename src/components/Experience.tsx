"use client";

import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

const pillars = [
  { label: "Sourced from", value: "Uji, Kyoto" },
  { label: "Açaí origin", value: "Brazil" },
  { label: "Our home", value: "Accra, GH" },
];

export default function Experience() {
  return (
    <section className="section-spacing section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <RevealOnScroll>
            <div className="relative">
              <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/saya/saya-2.png"
                  alt="SAYA signature Strawberry Matcha drink"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Accent card */}
              <div className="absolute -bottom-6 -right-6 bg-charcoal text-cream-light p-6 w-48 hidden md:block">
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-cream-light/50 mb-1">Matcha sourced from</p>
                <p className="font-display text-lg font-bold">Uji, Kyoto</p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Text */}
          <RevealOnScroll delay={0.2}>
            <div className="lg:pl-4">
              <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-5 block">
                The SAYA Experience
              </span>
              <h2 className="heading-lg mb-6">
                Rare Craft.
                <br />
                <span className="italic font-normal">Intentional Design.</span>
              </h2>
              <p className="body-lg mb-6">
                Every cup at SAYA begins with the finest ceremonial-grade matcha, stone-ground from shade-grown tencha leaves in Uji, Kyoto — the birthplace of Japanese tea ceremony.
              </p>
              <p className="body-md mb-10">
                Paired with authentic Brazilian açaí — pure, unsweetened, sourced straight from the Amazon — we bring Accra a café experience that is truly global in its ingredients and unmistakably at home in Ghana.
              </p>

              {/* Pillars */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-charcoal/10">
                {pillars.map((p) => (
                  <div key={p.label}>
                    <p className="font-display text-xl md:text-2xl font-bold text-charcoal">{p.value}</p>
                    <p className="font-body text-xs text-dark/45 mt-1 tracking-wide">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

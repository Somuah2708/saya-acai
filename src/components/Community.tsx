"use client";

import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

const features = [
  {
    title: "Ceremonial-Grade, Always",
    description: "We never compromise on our matcha. Every cup uses the same ceremonial grade reserved for traditional Japanese tea ceremony — nothing less.",
    icon: "✦",
  },
  {
    title: "A Space to Breathe",
    description: "SAYA is intentionally designed to be a respite. Clean marble, warm light and quiet that lets you think, work, or simply exist for a while.",
    icon: "◈",
  },
  {
    title: "Global Ingredients, Local Heart",
    description: "From Uji to the Amazon to Accra — we source the world's best because the people of Ghana deserve nothing less than the finest.",
    icon: "◉",
  },
  {
    title: "Quality Without Shortcuts",
    description: "Our cookies are hand-portioned, our bagels hand-rolled, our açaí always pure. Every detail is a deliberate choice, made with care.",
    icon: "◇",
  },
];

export default function Community() {
  return (
    <section className="section-spacing section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <RevealOnScroll delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden order-2 lg:order-1">
              <Image
                src="/images/saya/saya-3.jpg"
                alt="The SAYA counter from above — marble and precision"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </RevealOnScroll>

          {/* Content */}
          <RevealOnScroll className="order-1 lg:order-2">
            <div>
              <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-5 block">
                The SAYA Way
              </span>
              <h2 className="heading-lg mb-6">
                More Than
                <br />
                <span className="italic font-normal">a Café</span>
              </h2>
              <p className="body-lg mb-10">
                SAYA is a standard — a quiet statement that luxury and authenticity belong in Accra, and that every visit should leave you feeling better than when you arrived.
              </p>

              <div className="space-y-8">
                {features.map((f, i) => (
                  <RevealOnScroll key={f.title} delay={0.2 + i * 0.1}>
                    <div className="flex gap-5 items-start group">
                      <span className="text-lg mt-0.5 text-charcoal-muted group-hover:text-charcoal transition-colors duration-300 flex-shrink-0 font-body">
                        {f.icon}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-charcoal mb-1.5">
                          {f.title}
                        </h3>
                        <p className="font-body text-sm text-dark/55 leading-relaxed">
                          {f.description}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

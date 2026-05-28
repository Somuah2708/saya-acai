"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

const reviews = [
  {
    name: "Ama A.",
    quote: "The ceremonial matcha is unlike anything I've had in Accra — or anywhere. The colour alone is enough to stop you. SAYA is something else entirely.",
    stars: 5,
  },
  {
    name: "Kweku B.",
    quote: "I came for the açaí and stayed for everything else. The luxury cookie is worth the trip alone. This place sets a new standard for what a café in Ghana can be.",
    stars: 5,
  },
  {
    name: "Abena S.",
    quote: "The space is so thoughtfully designed — calm, clean and beautiful. It's become my favourite place to work in the mornings. The hojicha latte is pure comfort.",
    stars: 5,
  },
  {
    name: "Nana K.",
    quote: "Finally a café that takes ingredients seriously. You can taste the difference in the matcha immediately. The SAYA bowl is everything — I order it every single time.",
    stars: 5,
  },
  {
    name: "Efua M.",
    quote: "The Avocado Garden Bagel and a cold matcha — my weekly ritual. The quality is extraordinary. It feels like a little piece of Tokyo and New York in Accra.",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < count ? "text-amber-400" : "text-dark/10"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="bg-cream p-8 border border-charcoal/5 hover:border-charcoal/12 hover:shadow-lg hover:shadow-charcoal/5 transition-all duration-300"
    >
      <StarRating count={review.stars} />
      <p className="font-body text-base text-dark/65 leading-relaxed mt-4 mb-6 italic">
        &ldquo;{review.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-charcoal/5">
        <div className="w-9 h-9 rounded-full bg-charcoal/8 flex items-center justify-center">
          <span className="font-display text-sm font-bold text-charcoal">
            {review.name.charAt(0)}
          </span>
        </div>
        <p className="font-body text-sm font-medium text-charcoal">
          {review.name}
        </p>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  return (
    <section className="section-spacing section-padding bg-sand-light">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-14">
            <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-4 block">
              Reviews
            </span>
            <h2 className="heading-lg mb-4">What People Say</h2>
            <p className="body-md max-w-2xl mx-auto">
              From regulars to first-timers — words from the people who make SAYA what it is.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import RevealOnScroll from "./RevealOnScroll";

const categories = ["Matcha & Teas", "Açaí", "Cold Drinks", "Cookies", "Bagels & Bites", "Desserts"];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

const menuData: Record<string, MenuItem[]> = {
  "Matcha & Teas": [
    { name: "Uji Matcha", description: "Stone-ground ceremonial-grade matcha from Uji, Kyoto — whisked to a smooth, vibrant froth. Pure and unforgettable.", price: "GHS 45", image: "/images/saya/saya-2.png", tag: "Signature" },
    { name: "Matcha Latte", description: "Ceremonial-grade matcha with silky steamed oat or whole milk", price: "GHS 50", image: "/images/saya/saya-2.png" },
    { name: "Hojicha Latte", description: "Roasted Japanese hojicha with warm, toasty notes — sweet and comforting", price: "GHS 48", image: "/images/saya/saya-2.png", tag: "Popular" },
    { name: "Strawberry Matcha", description: "Iced ceremonial matcha layered with house strawberry compote — sweet, tart and beautiful", price: "GHS 52", image: "/images/saya/saya-2.png", tag: "New" },
    { name: "Yuzu Honey Matcha", description: "Our ceremonial matcha brightened with yuzu citrus and a touch of raw honey", price: "GHS 55", image: "/images/saya/saya-2.png" },
    { name: "Jasmine Green Tea", description: "Delicate loose-leaf jasmine blossoms, steeped gently for a floral finish", price: "GHS 35", image: "/images/saya/saya-2.png" },
  ],
  "Açaí": [
    { name: "The SAYA Bowl", description: "Our signature — pure Brazilian açaí, house granola, fresh seasonal fruit and coconut flakes", price: "GHS 80", image: "/images/menu/acai-bowl.jpg", tag: "Signature" },
    { name: "Classic Açaí", description: "Blended Brazilian açaí with banana, topped with granola and honey drizzle", price: "GHS 70", image: "/images/menu/acai-bowl.jpg" },
    { name: "Tropical Açaí", description: "Açaí blended with mango and pineapple, crowned with fresh tropical fruit", price: "GHS 75", image: "/images/menu/acai-bowl.jpg", tag: "Popular" },
    { name: "Protein Açaí", description: "Pure açaí base with almond butter, hemp seeds, chia and house granola", price: "GHS 85", image: "/images/menu/acai-bowl.jpg" },
  ],
  "Cold Drinks": [
    { name: "Cold-Brew Oat", description: "Smooth cold-brew matcha steeped overnight, shaken with creamy oat milk over ice", price: "GHS 35", image: "/images/saya/saya-2.png", tag: "Popular" },
    { name: "Iced Hojicha", description: "Cold-brewed roasted hojicha over ice — smooth, toasty and deeply satisfying", price: "GHS 48", image: "/images/saya/saya-2.png" },
    { name: "Berry Hibiscus Cooler", description: "Mixed berry and hibiscus shrub with sparkling water and a squeeze of lime", price: "GHS 42", image: "/images/menu/iced-latte.jpg" },
    { name: "Mango Coconut Smoothie", description: "Pure Ghanaian mango blended with coconut yoghurt and a hint of ginger", price: "GHS 50", image: "/images/menu/iced-latte.jpg" },
    { name: "Iced Matcha Latte", description: "Ceremonial matcha shaken over ice, rich and vibrantly green", price: "GHS 52", image: "/images/saya/saya-2.png" },
  ],
  "Cookies": [
    { name: "Luxury Cookie", description: "Thick, crispy-edged, gooey-centred NYC-style — hand-portioned with couverture chocolate", price: "GHS 30", image: "/images/cafeclair-dessert-1.jpg", tag: "Signature" },
    { name: "Brown Butter Sea Salt", description: "Rich brown-butter cookie finished with flakes of Maldon sea salt", price: "GHS 30", image: "/images/cafeclair-dessert-2.jpg" },
    { name: "Tahini Walnut", description: "Nutty tahini dough, toasted walnuts and a dark chocolate drizzle", price: "GHS 32", image: "/images/cafeclair-dessert-3.jpg" },
    { name: "Double Chocolate", description: "Intensely fudgy with two kinds of chocolate — for the true believer", price: "GHS 32", image: "/images/cafeclair-dessert-4.jpg", tag: "Popular" },
    { name: "Matcha White Choc", description: "Ceremonial matcha dough studded with creamy white chocolate chips", price: "GHS 35", image: "/images/cafeclair-dessert-5.jpg", tag: "New" },
  ],
  "Bagels & Bites": [
    { name: "Plain with Cream Cheese", description: "Hand-rolled Montreal-style bagel, toasted and spread with whipped cream cheese", price: "GHS 45", image: "/images/menu/croissant.jpg" },
    { name: "Avocado Garden Bagel", description: "Our bagel with smashed avocado, everything-bagel seasoning and a soft-poached egg", price: "GHS 60", image: "/images/menu/avocado-toast.jpg", tag: "Popular" },
    { name: "Smoked Salmon Bagel", description: "Montreal bagel with cream cheese, Atlantic smoked salmon, capers and dill", price: "GHS 75", image: "/images/menu/croissant.jpg" },
    { name: "Egg & Cheese", description: "Scrambled free-range egg and aged cheddar on a warm toasted bagel", price: "GHS 50", image: "/images/menu/croissant.jpg" },
  ],
  "Desserts": [
    { name: "Banana Pudding", description: "Creamy vanilla custard layered with ripe banana and crisp wafer crumbles", price: "GHS 40", image: "/images/menu/cheesecake.jpg", tag: "Signature" },
    { name: "NY Cheesecake", description: "Dense, velvety New York-style cheesecake with a graham cracker base", price: "GHS 48", image: "/images/menu/cheesecake.jpg" },
    { name: "Matcha Tiramisu", description: "Our twist — ceremonial matcha soaked ladyfingers with mascarpone cream", price: "GHS 52", image: "/images/menu/tiramisu.jpg", tag: "New" },
    { name: "Fruit Tart", description: "Buttery shell, vanilla bean cream and a jewel crown of seasonal fresh fruit", price: "GHS 42", image: "/images/menu/cheesecake.jpg" },
  ],
};

export default function Menu() {
  const [active, setActive] = useState("Matcha & Teas");

  return (
    <section id="menu" className="section-spacing bg-sand-light">
      <div className="max-w-7xl mx-auto section-padding">
        <RevealOnScroll>
          <div className="text-center mb-14">
            <span className="font-body text-xs tracking-[0.35em] uppercase text-matcha mb-4 block">
              Our Menu
            </span>
            <h2 className="heading-lg mb-4">Crafted for You</h2>
            <p className="body-md max-w-2xl mx-auto">
              Every item is made with intention — from ceremonial matcha sourced from Uji, Japan, to Brazilian açaí flown in fresh. Nothing here is ordinary.
            </p>
          </div>
        </RevealOnScroll>

        {/* Category Tabs */}
        <RevealOnScroll delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 font-body text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
                  active === cat
                    ? "bg-charcoal text-cream-light shadow-md shadow-charcoal/15"
                    : "bg-transparent text-dark/40 hover:text-charcoal hover:bg-charcoal/5 border border-transparent hover:border-charcoal/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {menuData[active]?.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="group flex gap-5 p-5 bg-cream-light border border-charcoal/5 hover:border-charcoal/12 hover:shadow-lg hover:shadow-charcoal/5 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="96px"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-lg font-semibold text-charcoal group-hover:text-charcoal-light transition-colors">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="font-body text-[9px] tracking-[0.2em] uppercase bg-matcha text-cream-light px-2 py-0.5">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="font-body text-sm font-semibold text-charcoal whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-body text-sm text-dark/50 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "About", href: "#about" },
  { name: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-cream-light/96 backdrop-blur-md shadow-sm shadow-charcoal/5" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between section-padding py-5 md:py-6">
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => handleClick(e, "#home")}
            className={`font-display text-xl md:text-2xl font-bold tracking-[0.2em] transition-colors duration-300 ${
              scrolled ? "text-charcoal" : "text-cream-light"
            }`}
          >
            SAYA
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`relative font-body text-xs font-medium tracking-[0.25em] uppercase transition-colors duration-300 group ${
                  scrolled ? "text-dark/60 hover:text-charcoal" : "text-cream-light/80 hover:text-cream-light"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ${
                    scrolled ? "bg-charcoal" : "bg-cream-light"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  mobileOpen
                    ? i === 0 ? { rotate: 45, y: 9, backgroundColor: "#1A1614" }
                    : i === 1 ? { opacity: 0 }
                    : { rotate: -45, y: -9, backgroundColor: "#1A1614" }
                    : {
                        rotate: 0,
                        y: 0,
                        opacity: 1,
                        backgroundColor: scrolled ? "#1A1614" : "#FEFCFA",
                      }
                }
                className="block w-6 h-[1.5px] origin-center"
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.4 }}
                  className="font-display text-4xl font-bold text-charcoal hover:text-charcoal-light transition-colors duration-300 tracking-wide"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-12 font-body text-xs tracking-[0.3em] uppercase text-dark/30"
            >
              @sayaacai_
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

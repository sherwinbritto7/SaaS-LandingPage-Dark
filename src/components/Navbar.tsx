"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@/assets/images/logosaas.png";
import MenuIcon from "@/assets/icons/menu.svg";
import Image from "next/image";
import clsx from "clsx";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#" },
    { name: "Features", href: "#" },
    { name: "Updates", href: "#" },
    { name: "Help", href: "#" },
    { name: "Customers", href: "#" },
  ];

  return (
    /* This wrapper now handles the background and blur for BOTH */
    <header
      className={clsx(
        "sticky top-0 z-[60] transition-all duration-300",
        scrolled
          ? "bg-black/60 backdrop-blur-md border-b border-white/10"
          : "bg-black border-b border-transparent",
      )}
    >
      <div className="container px-4">
        <div className="py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="relative">
            <div className="absolute w-full top-2 bottom-0 bg-[linear-gradient(to_right,#F87BFF,#FB92CF,#FFDD9B,#C2F0B1,#2FD8FE)] blur-md"></div>
            <Image src={logoImage} alt="Logo" className="h-12 w-12 relative" />
          </div>

          {/* Toggle Button */}
          <div
            className="border border-white/30 h-10 w-10 inline-flex justify-center items-center rounded-lg sm:hidden cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <MenuIcon className="text-white" />
            )}
          </div>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex gap-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/60 hover:text-white transition"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-white text-black py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition">
              Get for free
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Menu Dropdown - Remove backdrop-blur here to avoid double-blurring */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden sm:hidden"
          >
            <nav className="flex flex-col items-center gap-8 py-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-xl opacity-60 hover:opacity-100 transition"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-white text-black py-3 px-8 rounded-lg font-bold w-[80%] max-w-[300px]">
                Get for free
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

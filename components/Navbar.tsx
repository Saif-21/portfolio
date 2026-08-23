"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Experience", href: "/experience" },
    { name: "Projects", href: "/projects" },
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50 rounded-full transition-all duration-500">
      <div
        className={`flex items-center justify-between w-full py-3.5 px-6 sm:px-8 rounded-full transition-all duration-300 ${scrolled
          ? "bg-white/85 backdrop-blur-md border border-black/8 shadow-[0_10px_30px_rgba(0,0,0,0.08)] py-3"
          : "bg-white/60 backdrop-blur-sm border border-black/5"
          }`}
      >
        {/* Logo Monogram */}
        <Link
          href="/"
          className="font-serif-elegant text-2xl italic font-bold tracking-tight text-foreground select-none hover:opacity-85 transition-opacity flex items-center"
        >
          Muhammad Saif<span className="text-amber-600 font-sans not-italic font-bold text-2xl">.</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-sans text-[13px] tracking-wide font-semibold text-slate-600 hover:text-black transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Contact CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            onClick={(e) => {
              if (onOpenContact) {
                onOpenContact();
              }
            }}
            className="flex items-center gap-1 px-5 py-2 rounded-full bg-black text-white hover:bg-amber-600 hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300 hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.1)] cursor-pointer"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-700 hover:text-black transition-colors p-1"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 w-full rounded-2xl bg-white border border-black/10 shadow-xl p-6 flex flex-col space-y-4 font-sans"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-700 hover:text-black py-1 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="flex items-center justify-center gap-1 w-full py-2.5 rounded-full bg-black text-white text-xs font-bold tracking-wide"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

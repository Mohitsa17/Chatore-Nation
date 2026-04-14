"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [show, setShow] = useState(true);

  // Handle scroll event for sticky navbar styling & smart hide
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);
      
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShow(false); // Scrolling down
      } else {
        setShow(true); // Scrolling up
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Menu Plans", href: "#plans" },
    { name: "Food Quality", href: "#quality" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        show ? "top-0" : "-top-32"
      } ${
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍛</span>
              <span className="font-poppins font-bold text-2xl tracking-tight text-zinc-900">
                Chatore<span className="text-[#F97316]">Nation</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-medium text-zinc-700 hover:text-[#F97316] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full font-semibold text-white bg-[#F97316] hover:bg-orange-600 transition-all shadow-[0_0_15px_rgba(249,115,22,0.4)] hover:shadow-[0_0_20px_rgba(249,115,22,0.6)]"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-700 hover:text-[#F97316] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#F97316] rounded-md p-2"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden absolute w-full bg-white shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-3 py-2 rounded-md font-medium text-zinc-700 hover:text-white hover:bg-[#F97316] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#contact"
            className="block text-center mt-4 px-6 py-3 rounded-full font-semibold text-white bg-[#F97316] shadow-md"
            onClick={() => setIsOpen(false)}
          >
            Enquire Now
          </a>
        </div>
      </div>
    </nav>
  );
}

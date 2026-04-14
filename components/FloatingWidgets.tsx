"use client";

import { useState, useEffect } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";

export default function FloatingWidgets() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        className={`w-12 h-12 bg-white border border-gray-200 text-zinc-700 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 focus:outline-none transition-all duration-300 ${
          showTopBtn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Back to Top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>

      {/* WhatsApp Button */}
      <div className="relative group">
        <a
          href="https://wa.me/919111168464?text=Hi%20ChatoreNation!%20I%20want%20to%20enquire%20about%20your%20meal%20plans."
          target="_blank"
          rel="noreferrer"
          className="relative w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.6)] flex items-center justify-center hover:scale-110 transition-transform duration-300"
          aria-label="Chat on WhatsApp"
        >
          {/* Pulsing ring animation */}
          <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
          <MessageCircle className="w-8 h-8 fill-current" />
        </a>
        
        {/* Tooltip */}
        <div className="absolute right-full top-1/2 -translate-y-1/2 mr-4 px-4 py-2 bg-zinc-900 text-white text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap shadow-xl">
          Chat with us on WhatsApp
          {/* Right arrow tooltip tail */}
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-zinc-900 rotate-45"></div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide after 1.5s
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-[#FFFBF5] flex flex-col items-center justify-center"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="text-7xl lg:text-8xl"
            >
              🍛
            </motion.div>
            <h1 className="font-poppins font-bold text-3xl md:text-5xl text-zinc-900 tracking-tight flex items-center">
              Chatore<span className="text-[#F97316]">Nation</span>
            </h1>
            <div className="mt-8 flex gap-2">
              <span className="w-3 h-3 bg-[#15803D] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="w-3 h-3 bg-[#F97316] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="w-3 h-3 bg-[#FBBF24] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

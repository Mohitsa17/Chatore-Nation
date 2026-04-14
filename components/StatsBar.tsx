"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

function StatItem({ 
  endValue, 
  suffix, 
  label, 
  duration = 2000, 
  decimals = 0 
}: { 
  endValue: number; 
  suffix: string; 
  label: string; 
  duration?: number; 
  decimals?: number; 
}) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // Simple easeOut cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setValue(easeOut * endValue);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, endValue, duration]);

  // format output
  const displayValue = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center space-y-2 p-6 transition-transform transform hover:-translate-y-2 duration-300">
      <div className="flex items-baseline gap-1 text-[#FBBF24]">
        <span className="font-poppins text-4xl md:text-5xl font-extrabold drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">{displayValue}</span>
        <span className="font-poppins text-3xl md:text-4xl font-extrabold text-[#F97316] drop-shadow-[0_0_10px_rgba(249,115,22,0.3)]">{suffix}</span>
      </div>
      <span className="text-zinc-400 font-medium text-base md:text-lg text-center uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-zinc-950 py-16 lg:py-20 border-t border-zinc-900 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800">
          <StatItem endValue={500} suffix="+" label="Happy Members" />
          <StatItem endValue={3} suffix="+" label="Years of Service" />
          <StatItem endValue={5} suffix="" label="Meal Plans" />
          <StatItem endValue={4.8} suffix="★" label="Average Rating" decimals={1} />
        </div>
      </div>
    </section>
  );
}

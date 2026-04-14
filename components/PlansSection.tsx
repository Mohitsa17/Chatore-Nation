"use client";

import { Check, Info } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const plans = [
  {
    id: 1,
    name: "Student Thali",
    price: "₹1,500",
    icon: "🎒",
    badge: "Most Popular",
    isPopular: true,
    features: [
      "Lunch only",
      "Dal + Sabzi + 4 Phulka + Rice + Salad + Chaas",
      "Freshly prepared daily",
    ],
    bestFor: "College students & hostel residents",
  },
  {
    id: 2,
    name: "Working Professional",
    price: "₹2,500",
    icon: "💼",
    badge: "",
    isPopular: false,
    features: [
      "Lunch + Dinner",
      "Full meal both times",
      "Friday special dessert",
    ],
    bestFor: "Office-goers & working people",
  },
  {
    id: 3,
    name: "Premium Bhojan",
    price: "₹3,500",
    icon: "👑",
    badge: "Best Value",
    isPopular: false,
    features: [
      "Breakfast + Lunch + Dinner + Evening snack",
      "Paneer dish on Wednesdays & Saturdays",
      "Premium quality packaging",
    ],
    bestFor: "Full-time PG/hostel residents",
  },
  {
    id: 4,
    name: "Weekend Special",
    price: "₹800",
    icon: "🎉",
    badge: "",
    isPopular: false,
    features: [
      "Saturday + Sunday full special thali",
      "Extra items: Chole/Rajma/Kadhi",
      "Kheer or Halwa included",
    ],
    bestFor: "Students who go home on weekdays",
  },
  {
    id: 5,
    name: "Monthly Feast",
    price: "₹4,500",
    icon: "👨‍👩‍👧‍👦",
    badge: "All Inclusive",
    isPopular: false,
    features: [
      "All 3 meals daily",
      "Sunday biryani or pulao",
      "Seasonal sweets",
      "Unlimited roti",
    ],
    bestFor: "Families, working couples, long-stay guests",
  },
];

export default function PlansSection() {
  return (
    <section id="plans" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">
            Choose Your <span className="relative inline-block">
              Thali Plan
              <div className="absolute -bottom-2 left-0 w-full h-1.5 bg-[#15803D] rounded-full"></div>
            </span>
          </h2>
          <p className="text-lg text-zinc-600 mt-6 leading-relaxed">
            Simple, affordable monthly mess plans with pure home-cooked Indian food &mdash; no junk, no compromise.
          </p>
        </motion.div>

        {/* Plans Grid (Mobile horizontal scroll, Desktop grid) */}
        <div className="flex flex-nowrap md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 overflow-x-auto pb-8 snap-x md:snap-none md:overflow-x-visible hide-scrollbar items-start">
          {plans.map((plan, idx) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-3xl bg-white p-8 transition-transform duration-300 md:hover:-translate-y-2 flex flex-col h-full min-w-[280px] w-[80vw] md:w-auto snap-center flex-shrink-0
                ${
                  plan.isPopular 
                  ? "border-2 border-[#15803D] shadow-[0_20px_50px_-12px_rgba(21,128,61,0.25)] lg:scale-105 z-10" 
                  : "border border-zinc-200 outline outline-1 outline-transparent md:hover:outline-[#F97316] shadow-lg md:hover:shadow-xl"
                }
              `}
            >
              {/* Badge */}
              {plan.badge && (
                <div 
                  className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-md
                    ${plan.isPopular ? "bg-[#F97316]" : "bg-zinc-800"}
                  `}
                >
                  {plan.badge}
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{plan.icon}</span>
                <h3 className="font-poppins text-xl font-bold text-zinc-900">{plan.name}</h3>
              </div>

              <div className="mb-6 flex items-baseline gap-1 text-zinc-900">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-zinc-500 font-medium">/month</span>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.isPopular ? "text-[#15803D]" : "text-[#F97316]"}`} />
                    <span className="text-zinc-600">{feature}</span>
                  </div>
                ))}
                
                <div className="pt-4 border-t border-zinc-100 flex items-start gap-2 text-sm">
                  <Info className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-500"><strong className="text-zinc-700 font-semibold">Best for:</strong> {plan.bestFor}</span>
                </div>
              </div>

              <Link 
                href="#contact"
                className={`w-full py-3.5 rounded-full font-bold text-center transition-all inline-block
                  ${
                    plan.isPopular 
                    ? "bg-[#15803D] text-white hover:bg-green-800 shadow-[0_10px_20px_-10px_rgba(21,128,61,0.5)]" 
                    : "bg-[#FFFBF5] text-[#F97316] border-2 border-[#F97316] hover:bg-[#F97316] hover:text-white"
                  }
                `}
              >
                Enquire Now
              </Link>

            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

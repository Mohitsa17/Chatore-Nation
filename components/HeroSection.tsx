import { Check } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-[#F97316] to-[#FBBF24]"
    >
      {/* Background Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Content */}
          <div className="w-full lg:w-[60%] flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium shadow-sm">
              <span className="text-lg">🍽️</span> Serving Fresh Since 2021
            </div>
            
            <h1 className="font-poppins text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-md">
              Ghar Jaisa Khana, <br className="hidden sm:block" /> Roz Ka Nasha
            </h1>
            
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl font-medium drop-shadow-sm">
              Pure vegetarian home-cooked Indian thali meals — fresh, 
              hygienic, and made with love. Trusted by 500+ students &amp; working 
              professionals in the city.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                href="#plans" 
                className="px-8 py-4 rounded-full bg-white text-[#F97316] font-bold text-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 inline-flex justify-center"
              >
                See Our Plans
              </Link>
              <Link 
                href="tel:+910000000000" 
                className="px-8 py-4 rounded-full bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all inline-flex justify-center items-center gap-2"
              >
                📞 Call Now
              </Link>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
              {[
                "Pure Veg",
                "FSSAI Certified",
                "No Preservatives"
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm font-medium border border-white/20">
                  <Check className="w-4 h-4 text-[#15803D] bg-white rounded-full p-0.5" />
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Decorative Menu Card */}
          <div className="w-full sm:w-3/4 md:w-2/3 lg:w-[40%] flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 max-w-sm w-full border border-orange-100 relative">
              
              {/* Decorative pin/tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-orange-200/60 backdrop-blur-sm shadow-sm rotate-[-4deg]"></div>

              <div className="text-center mb-6">
                <p className="text-orange-500 font-semibold tracking-wider text-sm uppercase">Hot &amp; Fresh</p>
                <h3 className="font-poppins text-2xl font-bold text-zinc-900 mt-1">Today&apos;s Menu</h3>
                <div className="flex justify-center mt-3">
                  <div className="h-1 w-16 bg-[#15803D] rounded-full"></div>
                </div>
              </div>

              <ul className="space-y-4">
                {[
                  { icon: "🥣", name: "Dal Tadka" },
                  { icon: "🥔", name: "Aloo Sabzi" },
                  { icon: "🥖", name: "Phulka Roti (4)" },
                  { icon: "🍚", name: "Steamed Rice" },
                  { icon: "🥗", name: "Fresh Salad" },
                  { icon: "🥛", name: "Masala Chaas" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                    <span className="text-xl bg-orange-50 p-2 rounded-lg">{item.icon}</span>
                    <span className="font-medium text-zinc-700 text-lg">{item.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-dashed border-gray-200 text-center">
                <p className="text-zinc-500 text-sm">Menu updates daily at 9:00 AM</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default function FoodQualitySection() {
  const features = [
    {
      icon: "🥬",
      title: "Farm Fresh Ingredients",
      desc: "Sourced locally every morning for peak flavor.",
    },
    {
      icon: "🚫",
      title: "No Preservatives",
      desc: "Cooked fresh, served same day, absolutely zero junk.",
    },
    {
      icon: "🧑‍🍳",
      title: "Experienced Home Cooks",
      desc: "Not commercial chefs — real 'ghar ka khana' makers.",
    },
    {
      icon: "🧼",
      title: "FSSAI Certified Kitchen",
      desc: "Hygienic and strictly government approved.",
    },
    {
      icon: "🕐",
      title: "Fixed Meal Timings",
      desc: "Lunch 12–2pm, Dinner 7:30–9pm for reliable routines.",
    },
    {
      icon: "🌱",
      title: "Pure Vegetarian",
      desc: "Strictly no eggs or non-veg ingredients used ever.",
    },
  ];

  const weeklyMenu = [
    { day: "Mon", items: ["Dal Makhani", "Mix Veg", "Raita"] },
    { day: "Tue", items: ["Palak Paneer", "Aloo Jeera", "Salad"] },
    { day: "Wed", items: ["Kadhi Pakora", "Bhindi Fry", "Chaas"] },
    { day: "Thu", items: ["Rajma Masala", "Aloo Gobi", "Papad"] },
    { day: "Fri", items: ["Dal Tadka", "Baingan Bharta", "Kheer"] },
    { day: "Sat", items: ["Chole Bhature", "Jeera Rice", "Gulab Jamun"] },
    { day: "Sun", items: ["Paneer Butter Masala", "Veg Pulao", "Boondi Raita"] },
  ];

  return (
    <section id="quality" className="py-24 bg-[#FFFBF5] relative overflow-hidden">
      
      {/* Subtle decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316] opacity-5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#15803D] opacity-5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Features */}
          <div className="w-full lg:w-[55%]">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">
              Why Our Food is <span className="text-[#F97316]">Different</span>
            </h2>
            <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
              We don&apos;t run a generic cloud kitchen. We run a home-style bhojanalaya 
              that prioritizes your health, hygiene, and that authentic nostalgic taste.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
              {features.map((feat, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-orange-100 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-orange-50 transition-all duration-300">
                    {feat.icon}
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-zinc-900 text-lg mb-1">{feat.title}</h4>
                    <p className="text-zinc-600 text-sm leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Menu Preview */}
          <div className="w-full lg:w-[45%]">
            <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-zinc-100 relative">
              {/* Badge */}
              <div className="absolute -top-5 right-8 bg-[#15803D] text-white px-5 py-2 rounded-full font-bold shadow-lg transform rotate-2">
                Sample Menu
              </div>

              <div className="text-center mb-8">
                <h3 className="font-poppins text-2xl font-bold text-zinc-900">A Week&apos;s Preview</h3>
                <p className="text-zinc-500 text-sm mt-1">Plus unlimited Phulka &amp; Steamed Rice everyday</p>
              </div>

              <div className="space-y-4">
                {weeklyMenu.map((day) => (
                  <div key={day.day} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#FFFBF5] transition-colors border border-transparent hover:border-orange-100">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 text-[#F97316] flex items-center justify-center font-bold text-sm">
                      {day.day}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-zinc-800 text-base">
                        {day.items.join(" • ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center pt-6 border-t border-dashed border-zinc-200">
                <span className="inline-block bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium">
                  Menu rotates every 2 weeks
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

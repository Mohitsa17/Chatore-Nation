export default function GallerySection() {
  const images = [
    {
      id: 1,
      title: "Dal Tadka Thali",
      emoji: "🍛",
      bgClass: "bg-gradient-to-br from-orange-400 to-orange-600",
      spanClass: "col-span-1 md:col-span-2 row-span-2 aspect-square md:aspect-auto md:h-96",
    },
    {
      id: 2,
      title: "Palak Paneer",
      emoji: "🥘",
      bgClass: "bg-gradient-to-br from-green-500 to-green-700",
      spanClass: "col-span-1 row-span-1 aspect-square",
    },
    {
      id: 3,
      title: "Steamed Rice & Roti",
      emoji: "🍚",
      bgClass: "bg-gradient-to-br from-yellow-300 to-yellow-500",
      spanClass: "col-span-1 row-span-1 aspect-square",
    },
    {
      id: 4,
      title: "Rajma Chawal",
      emoji: "🫕",
      bgClass: "bg-gradient-to-br from-red-400 to-red-600",
      spanClass: "col-span-1 row-span-2 aspect-[1/2] md:aspect-auto md:h-96",
    },
    {
      id: 5,
      title: "Fresh Salad",
      emoji: "🥗",
      bgClass: "bg-gradient-to-br from-emerald-400 to-emerald-600",
      spanClass: "col-span-1 md:col-span-2 row-span-1 aspect-video md:aspect-auto md:h-48",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-zinc-900 mb-4 tracking-tight">
            A Peek Into Our <span className="text-[#15803D]">Kitchen &amp; Thalis</span>
          </h2>
          <p className="text-lg text-zinc-600 mt-6 leading-relaxed">
            While we&apos;re busy cooking, here is a flavor of what comes out of our kitchen every single day.
          </p>
        </div>

        {/* Masonry-style CSS Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-fr">
          {images.map((img) => (
            <div 
              key={img.id} 
              className={`relative rounded-3xl overflow-hidden group shadow-lg ${img.spanClass} ${img.bgClass} flex items-center justify-center`}
            >
              {/* Overlay on hover for a subtle effect */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300 pointer-events-none"></div>
              
              <div className="text-7xl md:text-8xl lg:text-9xl transform group-hover:scale-110 transition-transform duration-500 drop-shadow-xl">
                {img.emoji}
              </div>

              {/* Title label at bottom */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <h4 className="text-white font-poppins font-bold text-lg md:text-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] font-medium text-sm sm:text-base shadow-sm">
            <span>📷</span> Real food photos coming soon — our thalis speak louder!
          </div>
        </div>

      </div>
    </section>
  );
}
